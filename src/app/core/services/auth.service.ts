import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface StoredAuthUser extends AuthUser {
  password: string;
}

const AUTH_USERS: StoredAuthUser[] = [
  { id: 1, name: 'Admin User', email: 'admin@demo.com', password: 'Admin@123', role: 'admin' },
  { id: 2, name: 'Support Agent', email: 'support@demo.com', password: 'Support@123', role: 'admin' },
  { id: 3, name: 'Regular User', email: 'user@demo.com', password: 'User@123', role: 'user' }
];

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'auth_token';
  private readonly userKey = 'auth_user';
  private readonly currentUser$ = new BehaviorSubject<AuthUser | null>(null);

  constructor(private readonly localStorage: LocalStorageService) {
    const token = this.localStorage.getItem(this.tokenKey);
    const storedUser = this.localStorage.getItem(this.userKey);

    if (token && storedUser) {
      this.currentUser$.next(JSON.parse(storedUser) as AuthUser);
    }
  }

  login(email: string, password: string): Observable<AuthUser> {
    const normalizedEmail = email.trim().toLowerCase();
    const matchedUser = AUTH_USERS.find(
      (user) => user.email === normalizedEmail && user.password === password
    );

    if (!matchedUser) {
      return throwError(() => new Error('Invalid email or password.'));
    }

    const authUser: AuthUser = {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role
    };

    return of(authUser).pipe(
      delay(600),
      tap((user) => this.setSession(user))
    );
  }

  register(name: string, email: string, password: string): Observable<AuthUser> {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = AUTH_USERS.find((user) => user.email === normalizedEmail);

    if (existingUser) {
      return throwError(() => new Error('A user already exists with this email.'));
    }

    const newUser: StoredAuthUser = {
      id: AUTH_USERS.length + 1,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'user'
    };

    AUTH_USERS.push(newUser);
    const authUser: AuthUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    };

    return of(authUser).pipe(
      delay(700),
      tap((user) => this.setSession(user))
    );
  }

  forgotPassword(email: string): Observable<boolean> {
    if (!email.trim()) {
      return throwError(() => new Error('Please enter a valid email address.'));
    }
    return of(true).pipe(delay(600));
  }

  resetPassword(token: string | null, password: string): Observable<boolean> {
    if (!token) {
      return throwError(() => new Error('Invalid reset token.'));
    }
    return of(true).pipe(delay(700));
  }

  logout(): void {
    this.clearSession();
  }

  isAuthenticated(): boolean {
    return !!this.localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return this.localStorage.getItem(this.tokenKey);
  }

  currentUser(): Observable<AuthUser | null> {
    return this.currentUser$.asObservable();
  }

  private setSession(user: AuthUser): void {
    const token = `${btoa(user.email)}.${Date.now()}`;
    this.localStorage.setItem(this.tokenKey, token);
    this.localStorage.setItem(this.userKey, JSON.stringify(user));
    this.currentUser$.next(user);
  }

  private clearSession(): void {
    this.localStorage.removeItem(this.tokenKey);
    this.localStorage.removeItem(this.userKey);
    this.currentUser$.next(null);
  }
}

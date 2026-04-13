import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, delay, tap } from 'rxjs/operators';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private readonly users$ = new BehaviorSubject<User[]>([]);
  private loaded = false;

  constructor(private readonly http: HttpClient) {}

  private loadUsers() {
    if (this.loaded) {
      return;
    }
    this.http.get<User[]>('/assets/users.json').pipe(
      delay(500),
      catchError((error) => {
        console.error('Unable to load user data', error);
        return of([] as User[]);
      }),
      tap((users) => {
        this.users$.next(users);
        this.loaded = true;
      })
    ).subscribe();
  }

  getUsers(): Observable<User[]> {
    this.loadUsers();
    return this.users$.asObservable();
  }

  toggleUserStatus(id: number): Observable<User | undefined> {
    const nextUsers: User[] = this.users$.value.map((user) => {
      if (user.id !== id) {
        return user;
      }
      return {
        ...user,
        status: user.status === 'active' ? 'inactive' : 'active'
      } as User;
    });
    const updatedUser = nextUsers.find((user) => user.id === id);
    this.users$.next(nextUsers);
    return of(updatedUser as User).pipe(delay(300));
  }
}

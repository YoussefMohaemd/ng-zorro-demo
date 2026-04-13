import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  private get storage(): Storage | null {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
      ? window.localStorage
      : null;
  }

  setItem(key: string, value: string): void {
    this.storage?.setItem(key, value);
  }

  getItem(key: string): string | null {
    return this.storage?.getItem(key) ?? null;
  }

  removeItem(key: string): void {
    this.storage?.removeItem(key);
  }
}


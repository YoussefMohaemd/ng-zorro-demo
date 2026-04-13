import { Injectable } from '@angular/core';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private readonly notification: NzNotificationService) {}

  success(title: string, message: string): void {
    this.notification.success(title, message, { nzDuration: 3500 });
  }

  error(title: string, message: string): void {
    this.notification.error(title, message, { nzDuration: 3500 });
  }

  info(title: string, message: string): void {
    this.notification.info(title, message, { nzDuration: 3500 });
  }
}

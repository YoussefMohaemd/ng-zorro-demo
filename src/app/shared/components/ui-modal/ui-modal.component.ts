import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-ui-modal',
  standalone: true,
  imports: [CommonModule, NzModalModule, NzButtonModule],
  template: `
    <nz-modal
      [nzVisible]="visible"
      [nzTitle]="title"
      [nzOkText]="okText"
      [nzCancelText]="cancelText"
      [nzOkDanger]="danger"
      (nzOnOk)="ok.emit()"
      (nzOnCancel)="close.emit()"
    >
      <ng-content></ng-content>
    </nz-modal>
  `
})
export class UiModalComponent {
  @Input() visible = false;
  @Input() title = '';
  @Input() okText = 'Confirm';
  @Input() cancelText = 'Cancel';
  @Input() danger = false;
  @Output() close = new EventEmitter<void>();
  @Output() ok = new EventEmitter<void>();
}

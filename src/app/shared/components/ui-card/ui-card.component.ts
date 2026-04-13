import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';

@Component({
  selector: 'app-ui-card',
  standalone: true,
  imports: [CommonModule, NzCardModule],
  template: `
    <nz-card [nzBordered]="bordered" [ngClass]="containerClass">
      <ng-content></ng-content>
    </nz-card>
  `
})
export class UiCardComponent {
  @Input() bordered = false;
  @Input() containerClass = 'shadow-sm rounded-3xl';
}

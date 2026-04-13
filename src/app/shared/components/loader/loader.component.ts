import { Component } from '@angular/core';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, NzSpinModule],
  template: `
    <div class="flex justify-center py-10">
      <nz-spin nzSize="large"></nz-spin>
    </div>
  `
})
export class LoaderComponent {}

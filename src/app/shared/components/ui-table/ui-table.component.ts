import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';

export interface TableColumn<T> {
  key: keyof T;
  title: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
}

@Component({
  selector: 'app-ui-table',
  standalone: true,
  imports: [CommonModule, NzTableModule],
  template: `
    <nz-table 
      [nzData]="tableData()"
      [nzLoading]="loading()"
      [nzShowPagination]="showPagination"
      [nzPageIndex]="pageIndex()"
      [nzPageSize]="pageSize()"
      [nzTotal]="data().length"
      (nzPageIndexChange)="onPageChange($event)"
      (nzPageSizeChange)="onPageSizeChange($event)"
      nzTableLayout="fixed"
      nzBorderless
      class="table-glass"
      [nzFrontPagination]="false"
    >
      <!-- HEADER -->
      <thead>
        <tr>
          <th *ngFor="let col of columns"
              [nzWidth]="col.width || null"
              [nzAlign]="col.align || 'left'"
              class="font-semibold text-slate-700 dark:text-slate-300">
            {{ col.title }}
          </th>
        </tr>
      </thead>

      <!-- BODY -->
      <tbody>
        <tr *ngFor="let item of tableData(); trackBy: trackByFn"
            class="group hover:bg-white/30 dark:hover:bg-slate-900/50 transition-all">
          
          <td *ngFor="let col of columns"
              class="py-3 px-4">
            {{ item[col.key] }}
          </td>

        </tr>
      </tbody>
    </nz-table>
  `,
  styles: [`

    :host {
      display: block;
      width: 100%;
    }

    ::ng-deep .table-glass .ant-table-thead > tr > th {
      background: rgba(255,255,255,0.3);
      position: sticky;
      top: 0;
      z-index: 10;
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(226,232,240,0.5);
      font-weight: 700;
      color: rgba(51,65,85,1);
      text-transform: uppercase;
      font-size: 0.75rem;
    }

    ::ng-deep .table-glass .ant-table-tbody > tr {
      border-bottom: 1px solid rgba(248,250,252,0.5);
      transition: all 0.2s;
    }

    ::ng-deep .table-glass .ant-table-tbody > tr:nth-child(even) {
      background: rgba(248,250,252,0.3);
    }

    ::ng-deep .table-glass .ant-table-pagination {
      margin-top: 1.5rem;
      border-radius: 1rem;
      padding: 0.75rem;
      backdrop-filter: blur(20px);
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
      background: rgba(255,255,255,0.3);
      border: 1px solid rgba(226,232,240,0.5);
    }
  `]
})
export class UiTableComponent<T extends Record<string, any>> {

  // Signals Inputs
  @Input() data = signal<T[]>([]);
  @Input() loading = signal(false);
  @Input() pageSize = signal(10);
  @Input() pageIndex = signal(1);

  // Normal Inputs
  @Input() columns: TableColumn<T>[] = [];
  @Input() showPagination = true;

  // Outputs
  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();

  // Pagination Logic
  tableData(): T[] {
    const start = (this.pageIndex() - 1) * this.pageSize();
    return this.data().slice(start, start + this.pageSize());
  }

  // Events
  onPageChange(page: number) {
    this.pageIndex.set(page);
    this.pageChange.emit(page);
  }

  onPageSizeChange(size: number) {
    this.pageSize.set(size);
    this.pageSizeChange.emit(size);
  }

  // TrackBy
  trackByFn = (index: number, item: T) => item?.['id'] ?? index;
}
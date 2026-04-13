import { Component, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzTooltipModule } from 'ng-zorro-antd/tooltip';

import { UsersService } from '../../../core/services/users.service';
import { User } from '../../../core/interfaces/user';

import * as XLSX from 'xlsx';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NzTableModule,
    NzSwitchModule,
    NzBadgeModule,
    NzButtonModule,
    NzCardModule,
    NzIconModule,
    NzAvatarModule,
    NzTagModule,
    NzTooltipModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzModalModule,
  ],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent {
  users = signal<User[]>([]);
  isLoading = signal(false);
  searchTerm = signal('');
  pendingInvites = signal(3);

  // ✅ FIXED NAME (IMPORTANT)
  isInviteModalVisible = signal(false);

  inviteForm!: FormGroup;

  constructor(
    private readonly usersService: UsersService,
    private readonly message: NzMessageService,
    private readonly fb: FormBuilder,
  ) {
    this.inviteForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      role: ['member', [Validators.required]],
    });

    this.loadUsers();
  }

  private loadUsers(): void {
    this.isLoading.set(true);

    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: () => {
        this.message.error('Failed to load users');
        this.isLoading.set(false);
      },
    });
  }

  filteredUsers = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    return this.users().filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.role.toLowerCase().includes(term),
    );
  });

  totalUsers = computed(() => this.users().length);

  adminCount = computed(() => this.users().filter((u) => u.role === 'admin').length);

  activeCount = computed(() => this.users().filter((u) => u.status === 'active').length);

  trackByFn = (_: number, user: User) => user.id.toString();

  toggleStatus(user: User, checked: boolean): void {
    const newStatus: 'active' | 'inactive' = checked ? 'active' : 'inactive';

    this.users.set(this.users().map((u) => (u.id === user.id ? { ...u, status: newStatus } : u)));

    this.message.success(`User ${newStatus}`);
  }

  // ✅ MODAL FIXED
 openInviteModal(): void {
  this.isInviteModalVisible.set(true);
  this.inviteForm.reset({ role: 'member' });
}

closeInviteModal(): void {
  this.isInviteModalVisible.set(false);
}

  sendInvite(): void {
    if (this.inviteForm.invalid) {
      this.inviteForm.markAllAsTouched();
      return;
    }

    this.pendingInvites.update((v) => v + 1);

    this.message.success(`Invitation sent to ${this.inviteForm.value.email}`);

    this.closeInviteModal();
  }

  exportUsers(): void {
    const data = this.filteredUsers().map((u) => ({
      Name: u.name,
      Email: u.email,
      Role: u.role,
      Status: u.status,
      LastActive: u.lastActive,
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(wb, ws, 'Users');

    XLSX.writeFile(wb, `users-${new Date().toISOString().split('T')[0]}.xlsx`);

    this.message.success('Users exported successfully');
  }

  importUsers(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const text = reader.result as string;

      const rows = text.split('\n').map((r) => r.split(','));

      const importedUsers: User[] = rows
        .slice(1)
        .filter((r) => r.length >= 3)
        .map((r) => ({
          id: Math.random(),
          name: r[0],
          email: r[1],
          role: r[2] as any,
          status: (r[3] as any) || 'active',
          createdDate: new Date().toISOString(),
          lastActive: new Date().toISOString(),
        }));

      this.users.update((u) => [...u, ...importedUsers]);

      this.message.success(`${importedUsers.length} users imported`);
    };

    reader.readAsText(file);
  }
}

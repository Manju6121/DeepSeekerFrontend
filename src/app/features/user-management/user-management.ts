import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

interface User {
  id: number;
  name: string;
  email: string;
  place: string;
  privilege: string;
  isActive: boolean;
}

interface UserCreateUpdate {
  name: string;
  email: string;
  password: string;
  place: string;
  privilege: string;
  isActive: boolean;
}

interface RoleSetting {
  id: number;
  persona: string;
  rule: string;
}

interface RoleSettingCreateUpdate {
  persona: string;
  rule: string;
}

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagementComponent implements OnInit {
  users: User[] = [];
  roleSettings: RoleSetting[] = [];

  privilegeFilter = '';
  searchText = '';
  activeTab: 'admin' | 'role' = 'admin';

  showUserModal = false;
  isEditMode = false;
  selectedUserId = 0;

  showRoleModal = false;
  isRoleEditMode = false;
  selectedRoleId = 0;

  form: UserCreateUpdate = {
    name: '',
    email: '',
    password: '',
    place: '',
    privilege: 'Report viewer',
    isActive: true
  };

  roleForm: RoleSettingCreateUpdate = {
    persona: '',
    rule: ''
  };

  private userApiUrl = 'https://localhost:44384/api/users';
  private roleApiUrl = 'https://localhost:44384/api/role-settings';

  constructor(private http: HttpClient, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadRoleSettings();
  }

  setTab(tab: 'admin' | 'role'): void {
    this.activeTab = tab;
  }

  loadUsers(): void {
    let params = new HttpParams();

    if (this.privilegeFilter) {
      params = params.set('privilege', this.privilegeFilter);
    }

    if (this.searchText) {
      params = params.set('search', this.searchText);
    }

    this.http.get<User[]>(this.userApiUrl, { params }).subscribe({
      next: (res) => {
        this.users = res;
      },
      error: () => {
        this.toastr.error('Failed to load users');
      }
    });
  }

  loadRoleSettings(): void {
    this.http.get<RoleSetting[]>(this.roleApiUrl).subscribe({
      next: (res) => {
        this.roleSettings = res;
      },
      error: () => {
        this.toastr.error('Failed to load role settings');
      }
    });
  }

  onSearch(): void {
    if (this.activeTab === 'admin') {
      this.loadUsers();
    }
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.selectedUserId = 0;
    this.form = {
      name: '',
      email: '',
      password: '',
      place: '',
      privilege: 'Report viewer',
      isActive: true
    };
    this.showUserModal = true;
  }

  openEditModal(user: User): void {
    this.isEditMode = true;
    this.selectedUserId = user.id;
    this.form = {
      name: user.name,
      email: user.email,
      password: '',
      place: user.place,
      privilege: user.privilege,
      isActive: true
    };
    this.showUserModal = true;
  }

  closeModal(): void {
    this.showUserModal = false;
  }

  saveUser(): void {
    if (!this.form.name || !this.form.email || !this.form.place || !this.form.privilege) {
      this.toastr.warning('Please fill all required fields');
      return;
    }

    if (this.isEditMode) {
      this.http.put(`${this.userApiUrl}/${this.selectedUserId}`, this.form).subscribe({
        next: () => {
          this.toastr.success('User updated successfully');
          this.closeModal();
          this.loadUsers();
        },
        error: () => {
          this.toastr.error('Failed to update user');
        }
      });
    } else {
      if (!this.form.password) {
        this.toastr.warning('Password is required');
        return;
      }

      this.http.post(this.userApiUrl, this.form).subscribe({
        next: () => {
          this.toastr.success('User created successfully');
          this.closeModal();
          this.loadUsers();
        },
        error: () => {
          this.toastr.error('Failed to create user');
        }
      });
    }
  }

  deleteUser(id: number): void {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.http.delete(`${this.userApiUrl}/${id}`).subscribe({
      next: () => {
        this.toastr.success('User deleted successfully');
        this.loadUsers();
      },
      error: () => {
        this.toastr.error('Failed to delete user');
      }
    });
  }

  openSetRuleModal(): void {
    this.isRoleEditMode = false;
    this.selectedRoleId = 0;
    this.roleForm = {
      persona: '',
      rule: ''
    };
    this.showRoleModal = true;
  }

  openEditRoleModal(item: RoleSetting): void {
    this.isRoleEditMode = true;
    this.selectedRoleId = item.id;
    this.roleForm = {
      persona: item.persona,
      rule: item.rule
    };
    this.showRoleModal = true;
  }

  closeRoleModal(): void {
    this.showRoleModal = false;
  }

  saveRoleSetting(): void {
    if (!this.roleForm.persona || !this.roleForm.rule) {
      this.toastr.warning('Please fill all required fields');
      return;
    }

    if (this.isRoleEditMode) {
      this.http.put(`${this.roleApiUrl}/${this.selectedRoleId}`, this.roleForm).subscribe({
        next: () => {
          this.toastr.success('Role setting updated successfully');
          this.closeRoleModal();
          this.loadRoleSettings();
        },
        error: () => {
          this.toastr.error('Failed to update role setting');
        }
      });
    } else {
      this.http.post(this.roleApiUrl, this.roleForm).subscribe({
        next: () => {
          this.toastr.success('Role setting created successfully');
          this.closeRoleModal();
          this.loadRoleSettings();
        },
        error: () => {
          this.toastr.error('Failed to create role setting');
        }
      });
    }
  }

  deleteRoleSetting(id: number): void {
    if (!confirm('Are you sure you want to delete this role setting?')) {
      return;
    }

    this.http.delete(`${this.roleApiUrl}/${id}`).subscribe({
      next: () => {
        this.toastr.success('Role setting deleted successfully');
        this.loadRoleSettings();
      },
      error: () => {
        this.toastr.error('Failed to delete role setting');
      }
    });
  }
}
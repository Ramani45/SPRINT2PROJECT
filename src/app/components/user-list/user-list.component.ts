import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { MallUser } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card effect-3d">
      <h3>User Database</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let u of users">
            <td>{{ u.name }}</td>
            <td>{{ u.email }}</td>
            <td><span class="role-badge">{{ u.role }}</span></td>
            <td>
              <button (click)="onEdit(u)" class="btn-edit">✏️ Edit</button>
              <button (click)="onDelete(u.id!)" class="btn-delete">🗑️ Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class UserListComponent implements OnInit {
  users: MallUser[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.userService.getUsers().subscribe({
      next: (data: MallUser[]) => {
        this.users = data;
      },
      error: (err: any) => console.error('Failed to load users', err)
    });
  }

  onEdit(user: MallUser): void {
    // Send user data to the service so UserFormComponent can see it
    this.userService.setEditUser(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUsers([id]).subscribe({
        next: () => {
          this.load(); // Refresh list without page reload
        },
        error: (err: any) => console.error(err)
      });
    }
  }
}
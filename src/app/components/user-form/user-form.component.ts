import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { MallUser } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card effect-3d">
      <h3>{{ isEditMode ? 'Update User' : 'Register New User' }}</h3>
      <div class="form-container">
        <input [(ngModel)]="user.name" placeholder="Full Name" type="text">
        <input [(ngModel)]="user.email" placeholder="Email Address" type="email">
        <input [(ngModel)]="user.password" placeholder="Password" type="password">
        
        <input [(ngModel)]="user.role" placeholder="Role (e.g., ADMIN, USER)" type="text">
        
        <div class="button-group">
          <button (click)="submitForm()" class="btn-submit">
            {{ isEditMode ? 'Update' : 'Register' }}
          </button>
          <button *ngIf="isEditMode" (click)="resetForm()" class="btn-cancel">Cancel</button>
        </div>
      </div>
    </div>
  `
})
export class UserFormComponent implements OnInit {
  user: MallUser = { name: '', email: '', password: '', role: '' };
  isEditMode = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Subscribes to the service to see if a user was clicked for editing
    this.userService.userToEdit$.subscribe((data: MallUser | null) => {
      if (data) {
        this.user = { ...data };
        this.isEditMode = true;
      }
    });
  }

  submitForm(): void {
    if (this.isEditMode && this.user.id) {
      this.userService.updateUser(this.user.id, this.user).subscribe({
        next: () => {
          alert('User updated!');
          this.resetForm();
          window.location.reload(); // Refreshes list automatically
        },
        error: (err: any) => console.error(err)
      });
    } else {
      this.userService.register(this.user).subscribe({
        next: () => {
          alert('User registered!');
          this.resetForm();
          window.location.reload(); // Refreshes list automatically
        },
        error: (err: any) => console.error(err)
      });
    }
  }

  resetForm(): void {
    this.isEditMode = false;
    this.user = { name: '', email: '', password: '', role: '' };
    this.userService.setEditUser(null);
  }
}

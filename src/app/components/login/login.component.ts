import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="card effect-3d">
        <h2>Mall System Login</h2>
        <input [(ngModel)]="email" placeholder="Email" type="email">
        <input [(ngModel)]="password" placeholder="Password" type="password">
        <button (click)="onLogin()" class="btn-submit">Sign In</button>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private userService: UserService, private router: Router) {}

  // Inside onLogin()
onLogin() {
  // Wrap the arguments in curly braces to make it one object
  this.userService.login({ email: this.email, password: this.password }).subscribe({
    next: () => {
      alert('Login Successful!');
      this.router.navigate(['/dashboard']);
    },
    error: () => alert('Invalid Credentials')
  });
}
}
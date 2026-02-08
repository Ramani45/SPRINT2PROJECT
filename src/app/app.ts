import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { UserService } from './services/user.service';
import { UserFormComponent } from './components/user-form/user-form.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { LoginComponent } from './components/login/login.component'; // 1. IMPORT THIS

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. ADD LoginComponent TO THIS ARRAY
  imports: [
    CommonModule, 
    RouterOutlet, 
    UserFormComponent, 
    UserListComponent, 
    LoginComponent 
  ],
  templateUrl: './app.html'
})
export class AppComponent {
  constructor(public userService: UserService) {}

  onLogout() {
    this.userService.logout();
  }
}
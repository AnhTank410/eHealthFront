import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginData = {
    email: '',
    password: ''
  };

  showPassword = false;
  isLoading = false;

  constructor(private router: Router) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginData.email && this.loginData.password) {
      this.isLoading = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Login data:', this.loginData);
        this.isLoading = false;
        
        // Simulate successful login
        alert('Login successful!');
        this.router.navigate(['/']);
      }, 1500);
    }
  }

  navigateToSignup() {
    this.router.navigate(['/signup']);
  }
}

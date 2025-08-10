import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  signupData = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    agreeToTerms: false
  };

  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;

  constructor(private router: Router) {}

  togglePasswordVisibility(field: 'password' | 'confirmPassword') {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  passwordsMatch(): boolean {
    return this.signupData.password === this.signupData.confirmPassword;
  }

  onSubmit() {
    if (this.isFormValid()) {
      this.isLoading = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Signup data:', this.signupData);
        this.isLoading = false;
        
        // Simulate successful signup
        alert('Account created successfully!');
        this.router.navigate(['/login']);
      }, 2000);
    }
  }

  isFormValid(): boolean {
    return !!(this.signupData.firstName && 
           this.signupData.lastName && 
           this.signupData.email && 
           this.signupData.password && 
           this.signupData.confirmPassword &&
           this.passwordsMatch() &&
           this.signupData.agreeToTerms);
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}

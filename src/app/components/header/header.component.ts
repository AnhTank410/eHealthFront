import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isLoggedIn = false;
  showProfileDropdown = false;
  
  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face'
  };

  constructor(private router: Router) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    // Close dropdown when clicking outside
    this.showProfileDropdown = false;
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToSignup() {
    this.router.navigate(['/signup']);
  }

  toggleLogin() {
    if (this.isLoggedIn) {
      this.logout();
    } else {
      this.login();
    }
  }

  signup() {
    // Simulate signup process
    console.log('Signup clicked');
    // After successful signup, auto login
    this.isLoggedIn = true;
    console.log('User signed up and logged in');
  }

  login() {
    // Simulate login process
    this.isLoggedIn = true;
    console.log('User logged in');
  }

  logout() {
    // Simulate logout process
    this.isLoggedIn = false;
    this.showProfileDropdown = false;
    console.log('User logged out');
  }

  toggleProfileDropdown() {
    this.showProfileDropdown = !this.showProfileDropdown;
  }

  closeDropdown() {
    this.showProfileDropdown = false;
  }

  viewProfile() {
    console.log('View profile clicked');
    this.closeDropdown();
  }

  viewMedicalRecords() {
    console.log('View medical records clicked');
    this.closeDropdown();
  }
}

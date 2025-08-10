import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-nav.component.html',
  styleUrl: './admin-nav.component.css'
})
export class AdminNavComponent {
  currentUser = {
    name: 'Admin User',
    email: 'admin@prescripto.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face'
  };

  navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/admin/dashboard',
      isActive: true
    },
    {
      id: 'doctors',
      label: 'Manage Doctors',
      icon: 'doctors',
      route: '/admin/doctors',
      isActive: false
    },
    {
      id: 'patients',
      label: 'Manage Patients',
      icon: 'patients',
      route: '/admin/patients',
      isActive: false
    },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: 'appointments',
      route: '/admin/appointments',
      isActive: false
    },
    {
      id: 'departments',
      label: 'Departments',
      icon: 'departments',
      route: '/admin/departments',
      isActive: false
    },
    {
      id: 'reports',
      label: 'Reports & Analytics',
      icon: 'reports',
      route: '/admin/reports',
      isActive: false
    },
    {
      id: 'billing',
      label: 'Billing & Payments',
      icon: 'billing',
      route: '/admin/billing',
      isActive: false
    },
    {
      id: 'inventory',
      label: 'Inventory',
      icon: 'inventory',
      route: '/admin/inventory',
      isActive: false
    },
    {
      id: 'staff',
      label: 'Staff Management',
      icon: 'staff',
      route: '/admin/staff',
      isActive: false
    },
    {
      id: 'settings',
      label: 'System Settings',
      icon: 'settings',
      route: '/admin/settings',
      isActive: false
    }
  ];

  quickStats = [
    { label: 'Total Doctors', value: '45', trend: '+5%', color: '#5f6fff' },
    { label: 'Total Patients', value: '1,234', trend: '+12%', color: '#00bcd4' },
    { label: 'Today Appointments', value: '89', trend: '+8%', color: '#4caf50' },
    { label: 'Revenue (Month)', value: '$12,580', trend: '+15%', color: '#ff9800' }
  ];

  notifications = [
    { 
      id: 1, 
      message: 'New doctor registration pending approval', 
      time: '5 minutes ago',
      type: 'warning',
      isRead: false 
    },
    { 
      id: 2, 
      message: '15 appointments scheduled for today', 
      time: '1 hour ago',
      type: 'info',
      isRead: false 
    },
    { 
      id: 3, 
      message: 'Monthly report is ready for download', 
      time: '2 hours ago',
      type: 'success',
      isRead: true 
    }
  ];

  showNotifications = false;
  showUserMenu = false;

  setActiveNavItem(itemId: string) {
    this.navigationItems.forEach(item => {
      item.isActive = item.id === itemId;
    });
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    this.showUserMenu = false;
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
    this.showNotifications = false;
  }

  markNotificationAsRead(notificationId: number) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
    }
  }

  getUnreadNotificationCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }

  logout() {
    // Implement logout logic
    console.log('Logging out...');
  }
}

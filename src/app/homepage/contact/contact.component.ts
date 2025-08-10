import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface ContactInfo {
  icon: string;
  title: string;
  details: string[];
  action?: {
    text: string;
    link: string;
  };
}

interface FAQ {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  contactForm: ContactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  submitSuccess = false;

  contactInfo: ContactInfo[] = [
    {
      icon: 'phone',
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 765-4321'],
      action: {
        text: 'Call Now',
        link: 'tel:+15551234567'
      }
    },
    {
      icon: 'email',
      title: 'Email Us',
      details: ['info@prescripto.com', 'support@prescripto.com'],
      action: {
        text: 'Send Email',
        link: 'mailto:info@prescripto.com'
      }
    },
    {
      icon: 'location',
      title: 'Visit Us',
      details: ['123 Healthcare Street', 'Medical District, MD 12345', 'United States'],
      action: {
        text: 'Get Directions',
        link: 'https://maps.google.com'
      }
    },
    {
      icon: 'clock',
      title: 'Working Hours',
      details: ['Monday - Friday: 8:00 AM - 8:00 PM', 'Saturday: 9:00 AM - 6:00 PM', 'Sunday: 10:00 AM - 4:00 PM']
    }
  ];

  faqs: FAQ[] = [
    {
      question: 'How do I book an appointment?',
      answer: 'You can book an appointment by browsing our doctors page, selecting your preferred doctor, and choosing an available time slot. You can also call us directly for assistance.',
      isOpen: false
    },
    {
      question: 'What insurance plans do you accept?',
      answer: 'We accept most major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealth, and many others. Please contact us to verify if your specific plan is accepted.',
      isOpen: false
    },
    {
      question: 'Can I cancel or reschedule my appointment?',
      answer: 'Yes, you can cancel or reschedule your appointment up to 24 hours before your scheduled time. You can do this through your patient portal or by calling our office.',
      isOpen: false
    },
    {
      question: 'Do you offer telemedicine consultations?',
      answer: 'Yes, we offer virtual consultations for many conditions. During booking, you can choose between in-person or virtual appointments based on your needs and the doctor\'s availability.',
      isOpen: false
    },
    {
      question: 'What should I bring to my appointment?',
      answer: 'Please bring a valid ID, your insurance card, a list of current medications, and any relevant medical records or test results. Arrive 15 minutes early for check-in.',
      isOpen: false
    },
    {
      question: 'How do I access my medical records?',
      answer: 'You can access your medical records through our secure patient portal. If you need assistance setting up your account, please contact our support team.',
      isOpen: false
    }
  ];

  constructor(private router: Router) {}

  onSubmit() {
    if (this.isFormValid()) {
      this.isSubmitting = true;
      
      // Simulate form submission
      setTimeout(() => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.resetForm();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }, 2000);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.contactForm.name &&
      this.contactForm.email &&
      this.contactForm.subject &&
      this.contactForm.message
    );
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }

  toggleFAQ(index: number) {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }

  navigateToAppointment() {
    this.router.navigate(['/alldoctor']);
  }

  getIconSVG(iconType: string): string {
    const icons: { [key: string]: string } = {
      phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      email: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
      location: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>'
    };
    return icons[iconType] || '';
  }
}

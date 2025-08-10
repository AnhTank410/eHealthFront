import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  description: string;
  specialization?: string;
}

interface Achievement {
  icon: string;
  number: string;
  label: string;
  description: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

  achievements: Achievement[] = [
    {
      icon: '👨‍⚕️',
      number: '100+',
      label: 'Expert Doctors',
      description: 'Verified and experienced medical professionals'
    },
    {
      icon: '😊',
      number: '50k+',
      label: 'Happy Patients',
      description: 'Satisfied patients trust our healthcare services'
    },
    {
      icon: '🏥',
      number: '25+',
      label: 'Medical Specialties',
      description: 'Comprehensive healthcare coverage'
    },
    {
      icon: '⭐',
      number: '4.9',
      label: 'Average Rating',
      description: 'Based on thousands of patient reviews'
    }
  ];

  teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Dr. Richard James',
      position: 'Chief Medical Officer',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
      description: 'Leading healthcare innovation with 15+ years of experience in medical technology.',
      specialization: 'Internal Medicine'
    },
    {
      id: '2',
      name: 'Dr. Emily Larson',
      position: 'Head of Cardiology',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
      description: 'Pioneering cardiac care with cutting-edge treatment methodologies.',
      specialization: 'Cardiology'
    },
    {
      id: '3',
      name: 'Dr. Michael Chen',
      position: 'Director of Technology',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
      description: 'Bridging technology and healthcare for better patient outcomes.',
      specialization: 'Health Technology'
    },
    {
      id: '4',
      name: 'Dr. Sarah Wilson',
      position: 'Head of Patient Care',
      image: 'https://images.unsplash.com/photo-1594824388853-562c8b67dd8d?w=400&h=400&fit=crop&crop=face',
      description: 'Ensuring exceptional patient experience and care quality.',
      specialization: 'Patient Relations'
    }
  ];

  constructor(private router: Router) {}

  navigateToAppointment() {
    this.router.navigate(['/alldoctor']);
  }

  navigateToContact() {
    this.router.navigate(['/contact']);
  }
}

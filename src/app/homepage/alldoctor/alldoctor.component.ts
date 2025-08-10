import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  image: string;
  available: boolean;
  fees: number;
  education: string;
  about: string;
}

@Component({
  selector: 'app-alldoctor',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './alldoctor.component.html',
  styleUrl: './alldoctor.component.css'
})
export class AlldoctorComponent implements OnInit {
  
  searchTerm: string = '';
  selectedSpecialty: string = '';
  
  specialties: string[] = [
    'All Specialties',
    'General Physician',
    'Gynecologist', 
    'Dermatologist',
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist',
    'Cardiologist',
    'Orthopedic',
    'Psychiatrist'
  ];

  allDoctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Richard James',
      specialty: 'General Physician',
      experience: '5 Years',
      rating: 4.9,
      reviews: 272,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 50,
      education: 'MBBS, MD',
      about: 'Dr. Richard has extensive experience in general medicine and patient care.'
    },
    {
      id: 2,
      name: 'Dr. Emily Larson',
      specialty: 'Gynecologist',
      experience: '8 Years',
      rating: 4.8,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 70,
      education: 'MBBS, MS Gynecology',
      about: 'Dr. Emily specializes in women\'s health and reproductive medicine.'
    },
    {
      id: 3,
      name: 'Dr. Sarah Patel',
      specialty: 'Dermatologist',
      experience: '6 Years',
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face',
      available: false,
      fees: 60,
      education: 'MBBS, MD Dermatology',
      about: 'Dr. Sarah is an expert in skin care and cosmetic dermatology.'
    },
    {
      id: 4,
      name: 'Dr. Christopher Lee',
      specialty: 'Pediatricians',
      experience: '10 Years',
      rating: 4.9,
      reviews: 298,
      image: 'https://images.unsplash.com/photo-1606997262139-24b8fc739309?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 55,
      education: 'MBBS, MD Pediatrics',
      about: 'Dr. Christopher has dedicated his career to children\'s health and development.'
    },
    {
      id: 5,
      name: 'Dr. Jennifer Garcia',
      specialty: 'Neurologist',
      experience: '12 Years',
      rating: 4.8,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1594824388853-562c8b67dd8d?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 80,
      education: 'MBBS, DM Neurology',
      about: 'Dr. Jennifer specializes in brain and nervous system disorders.'
    },
    {
      id: 6,
      name: 'Dr. Andrew Williams',
      specialty: 'Gastroenterologist',
      experience: '9 Years',
      rating: 4.6,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 75,
      education: 'MBBS, DM Gastroenterology',
      about: 'Dr. Andrew focuses on digestive system health and treatment.'
    },
    {
      id: 7,
      name: 'Dr. Maria Rodriguez',
      specialty: 'Cardiologist',
      experience: '15 Years',
      rating: 4.9,
      reviews: 412,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 90,
      education: 'MBBS, DM Cardiology',
      about: 'Dr. Maria is a renowned heart specialist with extensive surgical experience.'
    },
    {
      id: 8,
      name: 'Dr. David Chen',
      specialty: 'Orthopedic',
      experience: '11 Years',
      rating: 4.7,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face',
      available: false,
      fees: 85,
      education: 'MBBS, MS Orthopedics',
      about: 'Dr. David specializes in bone, joint, and muscle treatments.'
    },
    {
      id: 9,
      name: 'Dr. Lisa Thompson',
      specialty: 'Psychiatrist',
      experience: '7 Years',
      rating: 4.8,
      reviews: 145,
      image: 'https://images.unsplash.com/photo-1594824388853-562c8b67dd8d?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 65,
      education: 'MBBS, MD Psychiatry',
      about: 'Dr. Lisa provides comprehensive mental health care and therapy.'
    },
    {
      id: 10,
      name: 'Dr. Michael Brown',
      specialty: 'General Physician',
      experience: '4 Years',
      rating: 4.5,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
      available: true,
      fees: 45,
      education: 'MBBS',
      about: 'Dr. Michael provides primary care and preventive medicine services.'
    }
  ];

  filteredDoctors: Doctor[] = [];

  ngOnInit() {
    this.filteredDoctors = [...this.allDoctors];
  }

  filterDoctors() {
    this.filteredDoctors = this.allDoctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           doctor.specialty.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesSpecialty = this.selectedSpecialty === '' || 
                              this.selectedSpecialty === 'All Specialties' ||
                              doctor.specialty === this.selectedSpecialty;

      return matchesSearch && matchesSpecialty;
    });
  }

  onSearchChange() {
    this.filterDoctors();
  }

  onSpecialtyChange() {
    this.filterDoctors();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedSpecialty = '';
    this.filteredDoctors = [...this.allDoctors];
  }

  getStars(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }
    if (hasHalfStar) {
      stars.push('half');
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push('empty');
    }
    
    return stars;
  }

  getDoctorCountBySpecialty(specialty: string): number {
    return this.allDoctors.filter(doctor => doctor.specialty === specialty).length;
  }

  bookAppointment(doctorId: number) {
    // Navigate to appointment booking with doctor ID
    console.log('Booking appointment with doctor ID:', doctorId);
  }
}

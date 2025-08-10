import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface Doctor {
  id: string;
  name: string;
  speciality: string;
  image: string;
  rating: number;
  fee: number;
  available: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
  topDoctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Richard James',
      speciality: 'General Physician',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face',
      rating: 4.9,
      fee: 60,
      available: true
    },
    {
      id: '2',
      name: 'Dr. Emily Larson',
      speciality: 'Gynecologist',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
      rating: 4.8,
      fee: 80,
      available: true
    },
    {
      id: '3',
      name: 'Dr. Sarah Patel',
      speciality: 'Dermatologist',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face',
      rating: 4.7,
      fee: 70,
      available: false
    },
    {
      id: '4',
      name: 'Dr. Christopher Lee',
      speciality: 'Pediatricians',
      image: 'https://images.unsplash.com/photo-1606997262139-24b8fc739309?w=300&h=300&fit=crop&crop=face',
      rating: 4.9,
      fee: 65,
      available: true
    },
    {
      id: '5',
      name: 'Dr. Jennifer Garcia',
      speciality: 'Neurologist',
      image: 'https://images.unsplash.com/photo-1594824388853-562c8b67dd8d?w=300&h=300&fit=crop&crop=face',
      rating: 4.8,
      fee: 90,
      available: true
    },
    {
      id: '6',
      name: 'Dr. Andrew Williams',
      speciality: 'Gastroenterologist',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face',
      rating: 4.6,
      fee: 75,
      available: true
    }
  ];

  constructor(private router: Router) {}

  navigateToSpeciality(speciality: string) {
    this.router.navigate(['/alldoctor'], { queryParams: { specialty: speciality } });
  }

  viewDoctorProfile(doctorId: string) {
    this.router.navigate(['/doctor', doctorId]);
  }
}

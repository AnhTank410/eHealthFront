import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-doctor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-doctor.component.html',
  styleUrl: './add-doctor.component.css'
})
export class AddDoctorComponent {
  doctor = {
    name: '',
    email: '',
    password: '',
    experience: '',
    fees: '',
    about: '',
    speciality: '',
    degree: '',
    address1: '',
    address2: '',
    image: null as File | null
  };

  specialities = [
    'General physician',
    'Gynecologist', 
    'Dermatologist',
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist'
  ];

  selectedImageUrl: string | null = null;

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.doctor.image = file;
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        this.selectedImageUrl = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    console.log('Doctor data:', this.doctor);
    // Here you would typically send the data to your backend
    alert('Doctor added successfully!');
    this.resetForm();
  }

  resetForm() {
    this.doctor = {
      name: '',
      email: '',
      password: '',
      experience: '',
      fees: '',
      about: '',
      speciality: '',
      degree: '',
      address1: '',
      address2: '',
      image: null
    };
    this.selectedImageUrl = null;
  }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-appointment',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css'
})
export class AppointmentComponent {
  selectedDate: string = '2025-08-08';
  selectedTime: string = '';
  
  patientInfo = {
    name: '',
    email: '',
    phone: '',
    age: '',
    symptoms: ''
  };

  selectDate(date: string) {
    this.selectedDate = date;
  }

  selectTime(time: string) {
    this.selectedTime = time;
  }

  getFormattedDate(): string {
    if (!this.selectedDate) return 'Not selected';
    
    const date = new Date(this.selectedDate);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  isFormValid(): boolean {
    return !!(
      this.selectedDate &&
      this.selectedTime &&
      this.patientInfo.name &&
      this.patientInfo.email &&
      this.patientInfo.phone &&
      this.patientInfo.age
    );
  }

  bookAppointment() {
    if (this.isFormValid()) {
      const appointmentData = {
        doctor: 'Dr. Richard James',
        speciality: 'General Physician',
        date: this.selectedDate,
        time: this.selectedTime,
        patient: this.patientInfo,
        fee: 500
      };
      
      console.log('Booking appointment:', appointmentData);
      alert('Appointment booked successfully!');
      
      // Here you would typically send the data to your backend
      // this.appointmentService.bookAppointment(appointmentData).subscribe(...)
    }
  }
}

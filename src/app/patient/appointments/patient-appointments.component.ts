import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  avatar: string;
  hospital: string;
  rating: number;
}

interface Appointment {
  id: number;
  doctor: Doctor;
  date: string;
  time: string;
  type: 'upcoming' | 'completed' | 'cancelled';
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  reason: string;
  location: string;
  notes?: string;
  prescriptions?: Prescription[];
  totalCost?: number;
}

interface Prescription {
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
}

@Component({
  selector: 'app-patient-appointments',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './patient-appointments.component.html',
  styleUrl: './patient-appointments.component.css'
})
export class PatientAppointmentsComponent implements OnInit {

  appointments: Appointment[] = [
    {
      id: 1,
      doctor: {
        id: 1,
        name: 'Dr. Richard James',
        specialty: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
        hospital: 'Heart Care Center',
        rating: 4.9
      },
      date: '2025-08-10',
      time: '10:00 AM',
      type: 'upcoming',
      status: 'confirmed',
      reason: 'Regular heart checkup',
      location: 'Room 302, Heart Care Center',
      totalCost: 150
    },
    {
      id: 2,
      doctor: {
        id: 2,
        name: 'Dr. Emily Chen',
        specialty: 'Dermatology',
        avatar: 'https://images.unsplash.com/photo-1594824944313-dd8d83a0d4e2?w=150&h=150&fit=crop&crop=face',
        hospital: 'Skin Health Clinic',
        rating: 4.8
      },
      date: '2025-08-12',
      time: '2:30 PM',
      type: 'upcoming',
      status: 'pending',
      reason: 'Skin consultation',
      location: 'Room 105, Skin Health Clinic',
      totalCost: 120
    },
    {
      id: 3,
      doctor: {
        id: 3,
        name: 'Dr. Michael Brown',
        specialty: 'General Medicine',
        avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
        hospital: 'General Hospital',
        rating: 4.7
      },
      date: '2025-08-05',
      time: '11:15 AM',
      type: 'completed',
      status: 'completed',
      reason: 'Annual physical exam',
      location: 'Room 201, General Hospital',
      notes: 'Patient is in good health. Continue current medication.',
      prescriptions: [
        {
          medication: 'Vitamin D3',
          dosage: '1000 IU',
          frequency: 'Once daily',
          duration: '3 months'
        },
        {
          medication: 'Omega-3',
          dosage: '500mg',
          frequency: 'Twice daily',
          duration: '6 months'
        }
      ],
      totalCost: 100
    },
    {
      id: 4,
      doctor: {
        id: 4,
        name: 'Dr. Sarah Wilson',
        specialty: 'Orthopedics',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        hospital: 'Bone & Joint Center',
        rating: 4.9
      },
      date: '2025-07-28',
      time: '9:00 AM',
      type: 'cancelled',
      status: 'cancelled',
      reason: 'Knee pain evaluation',
      location: 'Room 401, Bone & Joint Center',
      notes: 'Appointment cancelled by patient due to schedule conflict.'
    },
    {
      id: 5,
      doctor: {
        id: 5,
        name: 'Dr. David Lee',
        specialty: 'Pediatrics',
        avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&h=150&fit=crop&crop=face',
        hospital: 'Children\'s Hospital',
        rating: 4.8
      },
      date: '2025-07-20',
      time: '3:45 PM',
      type: 'completed',
      status: 'completed',
      reason: 'Child vaccination',
      location: 'Room 102, Children\'s Hospital',
      notes: 'All vaccinations completed successfully. Next visit in 6 months.',
      prescriptions: [
        {
          medication: 'Children\'s Multivitamin',
          dosage: '1 tablet',
          frequency: 'Once daily',
          duration: '1 month'
        }
      ],
      totalCost: 80
    }
  ];

  filteredAppointments: Appointment[] = [];
  activeFilter: string = 'all';
  searchTerm: string = '';
  selectedAppointment: Appointment | null = null;
  showAppointmentModal: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.filteredAppointments = this.appointments;
  }

  filterAppointments(filter: string) {
    this.activeFilter = filter;
    
    switch (filter) {
      case 'upcoming':
        this.filteredAppointments = this.appointments.filter(app => app.type === 'upcoming');
        break;
      case 'completed':
        this.filteredAppointments = this.appointments.filter(app => app.type === 'completed');
        break;
      case 'cancelled':
        this.filteredAppointments = this.appointments.filter(app => app.type === 'cancelled');
        break;
      default:
        this.filteredAppointments = this.appointments;
    }
  }

  searchAppointments(event: any) {
    const term = event.target.value.toLowerCase();
    this.searchTerm = term;
    
    if (term) {
      this.filteredAppointments = this.appointments.filter(app =>
        app.doctor.name.toLowerCase().includes(term) ||
        app.doctor.specialty.toLowerCase().includes(term) ||
        app.reason.toLowerCase().includes(term)
      );
    } else {
      this.filterAppointments(this.activeFilter);
    }
  }

  viewAppointmentDetails(appointment: Appointment) {
    this.selectedAppointment = appointment;
    this.showAppointmentModal = true;
  }

  closeModal() {
    this.showAppointmentModal = false;
    this.selectedAppointment = null;
  }

  cancelAppointment(appointmentId: number) {
    const appointment = this.appointments.find(app => app.id === appointmentId);
    if (appointment && appointment.type === 'upcoming') {
      appointment.type = 'cancelled';
      appointment.status = 'cancelled';
      appointment.notes = 'Cancelled by patient';
      this.filterAppointments(this.activeFilter);
    }
  }

  rescheduleAppointment(appointmentId: number) {
    // Navigate to appointment booking with doctor info
    const appointment = this.appointments.find(app => app.id === appointmentId);
    if (appointment) {
      this.router.navigate(['/appointment'], { 
        queryParams: { doctorId: appointment.doctor.id, reschedule: appointmentId } 
      });
    }
  }

  bookNewAppointment() {
    this.router.navigate(['/alldoctor']);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'confirmed': return 'status-confirmed';
      case 'pending': return 'status-pending';
      case 'cancelled': return 'status-cancelled';
      case 'completed': return 'status-completed';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'confirmed': return 'Confirmed';
      case 'pending': return 'Pending';
      case 'cancelled': return 'Cancelled';
      case 'completed': return 'Completed';
      default: return status;
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  }

  isUpcoming(appointment: Appointment): boolean {
    return appointment.type === 'upcoming';
  }

  downloadPrescription(appointment: Appointment) {
    // Simulate prescription download
    console.log('Downloading prescription for appointment:', appointment.id);
    alert('Prescription downloaded successfully!');
  }

  getTotalAppointments(): number {
    return this.appointments.length;
  }

  getUpcomingAppointments(): number {
    return this.appointments.filter(app => app.type === 'upcoming').length;
  }

  getCompletedAppointments(): number {
    return this.appointments.filter(app => app.type === 'completed').length;
  }
}

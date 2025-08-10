import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface Patient {
  id: number;
  name: string;
  age: number;
  phone: string;
  avatar: string;
  medicalHistory?: string[];
}

interface Appointment {
  id: number;
  patient: Patient;
  date: string;
  time: string;
  duration: number; // in minutes
  type: 'consultation' | 'follow-up' | 'surgery' | 'emergency';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
  roomNumber?: string;
}

interface TimeSlot {
  time: string;
  appointment?: Appointment;
}

interface DaySchedule {
  date: Date;
  dayName: string;
  dayNumber: number;
  isToday: boolean;
  isWeekend: boolean;
  timeSlots: TimeSlot[];
}

@Component({
  selector: 'app-doctor-schedule',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './doctor-schedule.component.html',
  styleUrl: './doctor-schedule.component.css'
})
export class DoctorScheduleComponent implements OnInit {

  currentWeek: Date = new Date();
  weekDays: DaySchedule[] = [];
  timeSlots: string[] = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00'
  ];

  appointments: Appointment[] = [
    {
      id: 1,
      patient: {
        id: 1,
        name: 'Nguyễn Thị Lan',
        age: 45,
        phone: '0987654321',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
        medicalHistory: ['Hypertension', 'Diabetes']
      },
      date: '2025-08-07',
      time: '09:00',
      duration: 30,
      type: 'consultation',
      status: 'scheduled',
      reason: 'Khám định kỳ - Kiểm tra huyết áp',
      roomNumber: 'Room 201'
    },
    {
      id: 2,
      patient: {
        id: 2,
        name: 'Trần Văn Minh',
        age: 52,
        phone: '0912345678',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      date: '2025-08-07',
      time: '10:30',
      duration: 45,
      type: 'follow-up',
      status: 'in-progress',
      reason: 'Tái khám sau phẫu thuật tim',
      roomNumber: 'Room 201'
    },
    {
      id: 3,
      patient: {
        id: 3,
        name: 'Lê Thị Hoa',
        age: 38,
        phone: '0908765432',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      date: '2025-08-08',
      time: '08:30',
      duration: 30,
      type: 'consultation',
      status: 'scheduled',
      reason: 'Khám mới - Đau ngực',
      roomNumber: 'Room 201'
    },
    {
      id: 4,
      patient: {
        id: 4,
        name: 'Phạm Văn Đức',
        age: 60,
        phone: '0976543210',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      date: '2025-08-08',
      time: '14:00',
      duration: 60,
      type: 'surgery',
      status: 'scheduled',
      reason: 'Phẫu thuật bypass',
      roomNumber: 'Operating Room 1'
    },
    {
      id: 5,
      patient: {
        id: 5,
        name: 'Võ Thị Mai',
        age: 29,
        phone: '0965432109',
        avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face'
      },
      date: '2025-08-09',
      time: '11:00',
      duration: 30,
      type: 'consultation',
      status: 'scheduled',
      reason: 'Khám thai định kỳ',
      roomNumber: 'Room 203'
    },
    {
      id: 6,
      patient: {
        id: 6,
        name: 'Hoàng Văn Nam',
        age: 42,
        phone: '0954321098',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
      },
      date: '2025-08-10',
      time: '15:30',
      duration: 30,
      type: 'follow-up',
      status: 'scheduled',
      reason: 'Tái khám sau điều trị',
      roomNumber: 'Room 201'
    }
  ];

  selectedAppointment: Appointment | null = null;
  showAppointmentModal: boolean = false;
  selectedDate: Date | null = null;
  showAddAppointmentModal: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.generateWeekSchedule();
  }

  generateWeekSchedule() {
    const startOfWeek = this.getStartOfWeek(this.currentWeek);
    this.weekDays = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      
      const daySchedule: DaySchedule = {
        date: date,
        dayName: this.getDayName(date.getDay()),
        dayNumber: date.getDate(),
        isToday: this.isToday(date),
        isWeekend: date.getDay() === 0 || date.getDay() === 6,
        timeSlots: this.generateTimeSlots(date)
      };

      this.weekDays.push(daySchedule);
    }
  }

  generateTimeSlots(date: Date): TimeSlot[] {
    const dateString = this.formatDate(date);
    return this.timeSlots.map(time => {
      const appointment = this.appointments.find(app => 
        app.date === dateString && app.time === time
      );
      
      return {
        time: time,
        appointment: appointment
      };
    });
  }

  getStartOfWeek(date: Date): Date {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Monday as first day
    start.setDate(diff);
    start.setHours(0, 0, 0, 0);
    return start;
  }

  getDayName(dayIndex: number): string {
    const days = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    return days[dayIndex];
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  formatDateDisplay(date: Date): string {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('vi-VN', options);
  }

  previousWeek() {
    this.currentWeek.setDate(this.currentWeek.getDate() - 7);
    this.generateWeekSchedule();
  }

  nextWeek() {
    this.currentWeek.setDate(this.currentWeek.getDate() + 7);
    this.generateWeekSchedule();
  }

  goToToday() {
    this.currentWeek = new Date();
    this.generateWeekSchedule();
  }

  viewAppointmentDetails(appointment: Appointment) {
    this.selectedAppointment = appointment;
    this.showAppointmentModal = true;
  }

  closeModal() {
    this.showAppointmentModal = false;
    this.showAddAppointmentModal = false;
    this.selectedAppointment = null;
    this.selectedDate = null;
  }

  updateAppointmentStatus(appointmentId: number, newStatus: Appointment['status']) {
    const appointment = this.appointments.find(app => app.id === appointmentId);
    if (appointment) {
      appointment.status = newStatus;
      this.generateWeekSchedule(); // Refresh the view
    }
  }

  addTimeSlot(date: Date, time: string) {
    this.selectedDate = date;
    this.showAddAppointmentModal = true;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'scheduled': return 'status-scheduled';
      case 'in-progress': return 'status-in-progress';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      case 'no-show': return 'status-no-show';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'scheduled': return 'Đã đặt';
      case 'in-progress': return 'Đang khám';
      case 'completed': return 'Hoàn thành';
      case 'cancelled': return 'Đã hủy';
      case 'no-show': return 'Không đến';
      default: return status;
    }
  }

  getTypeClass(type: string): string {
    switch (type) {
      case 'consultation': return 'type-consultation';
      case 'follow-up': return 'type-follow-up';
      case 'surgery': return 'type-surgery';
      case 'emergency': return 'type-emergency';
      default: return '';
    }
  }

  getTypeText(type: string): string {
    switch (type) {
      case 'consultation': return 'Khám mới';
      case 'follow-up': return 'Tái khám';
      case 'surgery': return 'Phẫu thuật';
      case 'emergency': return 'Cấp cứu';
      default: return type;
    }
  }

  getTodayAppointments(): number {
    const today = this.formatDate(new Date());
    return this.appointments.filter(app => app.date === today).length;
  }

  getWeekAppointments(): number {
    const startOfWeek = this.getStartOfWeek(this.currentWeek);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    return this.appointments.filter(app => {
      const appDate = new Date(app.date);
      return appDate >= startOfWeek && appDate <= endOfWeek;
    }).length;
  }

  getMonthDisplay(): string {
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    return this.currentWeek.toLocaleDateString('vi-VN', options);
  }

  getWeekRange(): string {
    const startOfWeek = this.getStartOfWeek(this.currentWeek);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    const startDay = startOfWeek.getDate();
    const endDay = endOfWeek.getDate();
    const month = startOfWeek.toLocaleDateString('vi-VN', { month: 'long' });
    
    return `${startDay} - ${endDay} ${month}`;
  }
}

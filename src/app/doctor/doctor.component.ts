import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface Patient {
  id: number;
  name: string;
  reason: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  avatar?: string;
  phone?: string;
  notes?: string;
}

interface TimeSlot {
  time: string;
  patient?: Patient;
  available: boolean;
}

interface DaySchedule {
  date: Date;
  dayName: string;
  dayNumber: number;
  isToday: boolean;
  timeSlots: TimeSlot[];
}

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './doctor.component.html',
  styleUrl: './doctor.component.css'
})
export class DoctorComponent implements OnInit {
  
  currentWeek: DaySchedule[] = [];
  currentDate = new Date();
  selectedDate: Date | null = null;
  selectedDayAppointments: { patient: Patient; time: string }[] = [];
  selectedAppointment: { patient: Patient; time: string; date: Date } | null = null;
  showAppointmentModal = false;

  constructor(private router: Router) {}
  
  // Sample data - trong thực tế sẽ lấy từ API
  samplePatients: Patient[] = [
    {
      id: 1,
      name: 'Nguyễn Thị Hoa',
      reason: 'Khám định kỳ tim mạch',
      status: 'completed',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150&h=150&fit=crop&crop=face',
      phone: '0901234567',
      notes: 'Bệnh nhân có tiền sử bệnh tim'
    },
    {
      id: 2,
      name: 'Trần Văn Nam',
      reason: 'Tái khám huyết áp',
      status: 'in-progress',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      phone: '0901234568',
      notes: 'Theo dõi huyết áp 3 tháng'
    },
    {
      id: 3,
      name: 'Lê Thị Mai',
      reason: 'Khám sức khỏe tổng quát',
      status: 'pending',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      phone: '0901234569'
    },
    {
      id: 4,
      name: 'Phạm Văn Đức',
      reason: 'Đau ngực, khó thở',
      status: 'pending',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      phone: '0901234570',
      notes: 'Cần thực hiện ECG'
    },
    {
      id: 5,
      name: 'Hoàng Thị Lan',
      reason: 'Khám thai định kỳ',
      status: 'completed',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
      phone: '0901234571'
    },
    {
      id: 6,
      name: 'Vũ Văn Hùng',
      reason: 'Tư vấn dinh dưỡng',
      status: 'pending',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      phone: '0901234572'
    }
  ];

  timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ];

  ngOnInit() {
    this.generateWeekSchedule();
    // Mặc định chọn ngày hôm nay
    const today = this.currentWeek.find(day => day.isToday);
    if (today) {
      this.onDayClick(today);
    }
  }

  generateWeekSchedule() {
    const startOfWeek = this.getStartOfWeek(this.currentDate);
    this.currentWeek = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      
      const daySchedule: DaySchedule = {
        date: date,
        dayName: this.getDayName(date.getDay()),
        dayNumber: date.getDate(),
        isToday: this.isSameDay(date, new Date()),
        timeSlots: this.generateTimeSlots(date)
      };
      
      this.currentWeek.push(daySchedule);
    }
  }

  generateTimeSlots(date: Date): TimeSlot[] {
    const slots: TimeSlot[] = [];
    
    // Skip Sunday
    if (date.getDay() === 0) {
      return slots;
    }

    this.timeSlots.forEach(time => {
      const slot: TimeSlot = {
        time: time,
        available: true,
        patient: this.getPatientForSlot(date, time)
      };
      
      if (slot.patient) {
        slot.available = false;
      }
      
      slots.push(slot);
    });
    
    return slots;
  }

  getPatientForSlot(date: Date, time: string): Patient | undefined {
    // Giả lập dữ liệu - trong thực tế sẽ query từ database
    const dayIndex = date.getDay();
    const timeIndex = this.timeSlots.indexOf(time);
    
    // Một số logic đơn giản để phân bổ bệnh nhân
    if (dayIndex === 1 && timeIndex === 2) return this.samplePatients[0]; // Monday 09:00
    if (dayIndex === 1 && timeIndex === 4) return this.samplePatients[1]; // Monday 10:00
    if (dayIndex === 2 && timeIndex === 1) return this.samplePatients[2]; // Tuesday 08:30
    if (dayIndex === 3 && timeIndex === 6) return this.samplePatients[3]; // Wednesday 11:00
    if (dayIndex === 4 && timeIndex === 8) return this.samplePatients[4]; // Thursday 14:00
    if (dayIndex === 5 && timeIndex === 3) return this.samplePatients[5]; // Friday 09:30
    
    return undefined;
  }

  getStartOfWeek(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    return new Date(d.setDate(diff));
  }

  getDayName(dayIndex: number): string {
    const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    return days[dayIndex];
  }

  getDayFullName(dayIndex: number): string {
    const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
    return days[dayIndex];
  }

  isSameDay(date1: Date, date2: Date): boolean {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  }

  previousWeek() {
    this.currentDate.setDate(this.currentDate.getDate() - 7);
    this.generateWeekSchedule();
    this.selectedDate = null;
    this.selectedDayAppointments = [];
  }

  nextWeek() {
    this.currentDate.setDate(this.currentDate.getDate() + 7);
    this.generateWeekSchedule();
    this.selectedDate = null;
    this.selectedDayAppointments = [];
  }

  currentWeekDisplay() {
    return this.currentWeek.length > 0 ? this.currentWeek[0] : null;
  }

  onAppointmentClick(timeSlot: TimeSlot, date: Date) {
    if (timeSlot.patient) {
      this.selectedAppointment = {
        patient: timeSlot.patient,
        time: timeSlot.time,
        date: date
      };
      this.showAppointmentModal = true;
    }
  }

  onDayClick(day: DaySchedule) {
    this.selectedDate = day.date;
    this.selectedDayAppointments = day.timeSlots
      .filter(slot => slot.patient)
      .map(slot => ({
        patient: slot.patient!,
        time: slot.time
      }));
  }

  onAppointmentDetailsClick(appointment: { patient: Patient; time: string }) {
    // Tạo ID appointment dựa trên patient ID và time
    const appointmentId = appointment.patient.id;
    this.router.navigate(['/doctor/appointment', appointmentId]);
  }

  closeModal() {
    this.showAppointmentModal = false;
    this.selectedAppointment = null;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'in-progress': return 'status-in-progress';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'pending': return 'Chờ khám';
      case 'in-progress': return 'Đang khám';
      case 'completed': return 'Hoàn thành';
      case 'cancelled': return 'Đã hủy';
      default: return status;
    }
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatDateRange(): string {
    if (this.currentWeek.length === 0) return '';
    const startDate = this.currentWeek[0].date;
    const endDate = this.currentWeek[this.currentWeek.length - 1].date;
    return `${this.formatDate(startDate)} - ${this.formatDate(endDate)}`;
  }

  getTotalAppointmentsToday(): number {
    const today = this.currentWeek.find(day => day.isToday);
    return today ? today.timeSlots.filter(slot => slot.patient).length : 0;
  }

  getTotalPatientsThisWeek(): number {
    return this.currentWeek.reduce((total, day) => {
      return total + day.timeSlots.filter(slot => slot.patient).length;
    }, 0);
  }

  getPendingAppointments(): number {
    return this.currentWeek.reduce((total, day) => {
      return total + day.timeSlots.filter(slot => 
        slot.patient && slot.patient.status === 'pending'
      ).length;
    }, 0);
  }

  getAppointmentCount(day: DaySchedule): number {
    return day.timeSlots.filter(slot => slot.patient).length;
  }
}

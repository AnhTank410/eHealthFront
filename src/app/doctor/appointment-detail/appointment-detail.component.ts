import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

interface Patient {
  id: number;
  name: string;
  reason: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  avatar?: string;
  phone?: string;
  notes?: string;
  email?: string;
  age?: number;
  gender?: string;
  address?: string;
  emergencyContact?: string;
  allergies?: string[];
  medications?: string[];
  medicalHistory?: string[];
}

interface MedicalRecord {
  id: number;
  appointmentId: number;
  patientId: number;
  date: Date;
  diagnosis: string;
  treatment: string;
  prescription: string;
  notes: string;
  vitalSigns: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    weight: string;
    height: string;
  };
  followUpDate?: Date;
  doctorNotes: string;
}

interface AppointmentDetail {
  id: number;
  patient: Patient;
  date: Date;
  time: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  medicalRecord?: MedicalRecord;
}

@Component({
  selector: 'app-appointment-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './appointment-detail.component.html',
  styleUrl: './appointment-detail.component.css'
})
export class AppointmentDetailComponent implements OnInit {
  appointmentId: number = 0;
  appointment: AppointmentDetail | null = null;
  activeTab: 'profile' | 'medical-record' = 'profile';
  
  // Medical Record Form
  medicalRecordForm: Partial<MedicalRecord> = {
    diagnosis: '',
    treatment: '',
    prescription: '',
    notes: '',
    vitalSigns: {
      bloodPressure: '',
      heartRate: '',
      temperature: '',
      weight: '',
      height: ''
    },
    doctorNotes: ''
  };

  // Sample data - trong thực tế sẽ lấy từ API
  sampleAppointments: AppointmentDetail[] = [
    {
      id: 1,
      patient: {
        id: 1,
        name: 'Nguyễn Thị Hoa',
        reason: 'Khám định kỳ tim mạch',
        status: 'in-progress',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150&h=150&fit=crop&crop=face',
        phone: '0901234567',
        email: 'nguyenthihoa@email.com',
        age: 45,
        gender: 'Nữ',
        address: '123 Đường ABC, Quận 1, TP.HCM',
        emergencyContact: '0987654321',
        allergies: ['Penicillin', 'Aspirin'],
        medications: ['Metformin 500mg', 'Lisinopril 10mg'],
        medicalHistory: ['Tiểu đường type 2', 'Tăng huyết áp', 'Bệnh tim mạch'],
        notes: 'Bệnh nhân có tiền sử bệnh tim'
      },
      date: new Date(),
      time: '09:00',
      status: 'in-progress'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.appointmentId = parseInt(params['id']);
      this.loadAppointmentDetail();
    });
  }

  loadAppointmentDetail() {
    // Trong thực tế sẽ gọi API
    this.appointment = this.sampleAppointments.find(app => app.id === this.appointmentId) || null;
    
    if (this.appointment?.medicalRecord) {
      this.medicalRecordForm = { ...this.appointment.medicalRecord };
    }
  }

  switchTab(tab: 'profile' | 'medical-record') {
    this.activeTab = tab;
  }

  updateAppointmentStatus(status: 'in-progress' | 'completed') {
    if (this.appointment) {
      this.appointment.status = status;
      // Trong thực tế sẽ gọi API để cập nhật
      console.log('Updated appointment status to:', status);
    }
  }

  saveMedicalRecord() {
    if (!this.appointment) return;

    const medicalRecord: MedicalRecord = {
      id: Date.now(), // Tạo ID tạm thời
      appointmentId: this.appointment.id,
      patientId: this.appointment.patient.id,
      date: new Date(),
      diagnosis: this.medicalRecordForm.diagnosis || '',
      treatment: this.medicalRecordForm.treatment || '',
      prescription: this.medicalRecordForm.prescription || '',
      notes: this.medicalRecordForm.notes || '',
      vitalSigns: this.medicalRecordForm.vitalSigns || {
        bloodPressure: '',
        heartRate: '',
        temperature: '',
        weight: '',
        height: ''
      },
      followUpDate: this.medicalRecordForm.followUpDate,
      doctorNotes: this.medicalRecordForm.doctorNotes || ''
    };

    this.appointment.medicalRecord = medicalRecord;
    
    // Trong thực tế sẽ gọi API để lưu
    console.log('Saved medical record:', medicalRecord);
    alert('Hồ sơ y tế đã được lưu thành công!');
  }

  goBack() {
    this.router.navigate(['/doctor']);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
}

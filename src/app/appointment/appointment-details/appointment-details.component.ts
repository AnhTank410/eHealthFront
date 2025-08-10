import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  bloodType: string;
  allergies: string[];
  medicalHistory: string[];
  currentMedications: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  avatar?: string;
}

interface MedicalRecord {
  id: number;
  date: Date;
  diagnosis: string;
  symptoms: string;
  treatment: string;
  prescription: string;
  notes: string;
  vitals: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    weight: number;
    height: number;
  };
  followUp?: string;
  doctorName: string;
}

interface Appointment {
  id: number;
  patientId: number;
  date: Date;
  time: string;
  reason: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  notes?: string;
}

@Component({
  selector: 'app-appointment-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './appointment-details.component.html',
  styleUrl: './appointment-details.component.css'
})
export class AppointmentDetailsComponent implements OnInit {
  
  appointmentId: number = 0;
  appointment: Appointment | null = null;
  patient: Patient | null = null;
  medicalRecords: MedicalRecord[] = [];
  activeTab: 'overview' | 'history' | 'record' = 'overview';
  
  // New Medical Record Form
  newRecord: Partial<MedicalRecord> = {
    diagnosis: '',
    symptoms: '',
    treatment: '',
    prescription: '',
    notes: '',
    vitals: {
      bloodPressure: '',
      heartRate: 0,
      temperature: 0,
      weight: 0,
      height: 0
    },
    followUp: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.appointmentId = +params['id'];
      this.loadAppointmentData();
    });
  }

  loadAppointmentData() {
    // Giả lập dữ liệu - trong thực tế sẽ gọi API
    this.appointment = {
      id: this.appointmentId,
      patientId: 1,
      date: new Date(),
      time: '09:00',
      reason: 'Khám định kỳ tim mạch',
      status: 'in-progress',
      notes: 'Bệnh nhân đến đúng giờ'
    };

    this.patient = {
      id: 1,
      name: 'Nguyễn Thị Hoa',
      age: 45,
      gender: 'Nữ',
      phone: '0901234567',
      email: 'hoanguyen@email.com',
      address: '123 Đường ABC, Quận 1, TP.HCM',
      bloodType: 'A+',
      allergies: ['Penicillin', 'Hải sản'],
      medicalHistory: ['Cao huyết áp', 'Tiểu đường type 2'],
      currentMedications: ['Metformin 500mg', 'Lisinopril 10mg'],
      emergencyContact: {
        name: 'Nguyễn Văn Nam',
        phone: '0987654321',
        relationship: 'Chồng'
      },
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150&h=150&fit=crop&crop=face'
    };

    this.medicalRecords = [
      {
        id: 1,
        date: new Date('2024-01-15'),
        diagnosis: 'Cao huyết áp độ 1',
        symptoms: 'Đau đầu, chóng mặt',
        treatment: 'Điều chỉnh chế độ ăn, tập thể dục',
        prescription: 'Lisinopril 10mg/ngày',
        notes: 'Bệnh nhân cần theo dõi huyết áp hàng ngày',
        vitals: {
          bloodPressure: '140/90',
          heartRate: 75,
          temperature: 36.5,
          weight: 65,
          height: 160
        },
        followUp: 'Tái khám sau 2 tuần',
        doctorName: 'BS. Trần Văn A'
      },
      {
        id: 2,
        date: new Date('2024-02-01'),
        diagnosis: 'Theo dõi cao huyết áp',
        symptoms: 'Không có triệu chứng',
        treatment: 'Tiếp tục điều trị',
        prescription: 'Lisinopril 10mg/ngày',
        notes: 'Huyết áp đã ổn định',
        vitals: {
          bloodPressure: '130/85',
          heartRate: 72,
          temperature: 36.8,
          weight: 64,
          height: 160
        },
        followUp: 'Tái khám sau 1 tháng',
        doctorName: 'BS. Trần Văn A'
      }
    ];
  }

  setActiveTab(tab: 'overview' | 'history' | 'record') {
    this.activeTab = tab;
  }

  saveNewRecord() {
    if (!this.newRecord.diagnosis || !this.newRecord.symptoms) {
      alert('Vui lòng điền đầy đủ thông tin chẩn đoán và triệu chứng');
      return;
    }

    const record: MedicalRecord = {
      id: this.medicalRecords.length + 1,
      date: new Date(),
      diagnosis: this.newRecord.diagnosis!,
      symptoms: this.newRecord.symptoms!,
      treatment: this.newRecord.treatment!,
      prescription: this.newRecord.prescription!,
      notes: this.newRecord.notes!,
      vitals: { ...this.newRecord.vitals! },
      followUp: this.newRecord.followUp,
      doctorName: 'BS. Trần Văn A' // Thực tế sẽ lấy từ thông tin đăng nhập
    };

    this.medicalRecords.unshift(record);

    // Cập nhật trạng thái appointment
    if (this.appointment) {
      this.appointment.status = 'completed';
    }

    // Reset form
    this.newRecord = {
      diagnosis: '',
      symptoms: '',
      treatment: '',
      prescription: '',
      notes: '',
      vitals: {
        bloodPressure: '',
        heartRate: 0,
        temperature: 0,
        weight: 0,
        height: 0
      },
      followUp: ''
    };

    alert('Lưu hồ sơ khám bệnh thành công!');
    this.setActiveTab('history');
  }

  goBack() {
    this.router.navigate(['/doctor']);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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

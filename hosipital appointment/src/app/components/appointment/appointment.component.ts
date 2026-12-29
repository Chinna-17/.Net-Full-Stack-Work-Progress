import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Appointment, Doctor } from '../../models/appointment.model';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css',
})
export class AppointmentComponent implements OnInit {
  doctors: Doctor[] = [];
  minDate = '';

  timeSlots: string[] = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ];

  patientName = '';
  age: number | null = null;
  gender = '';
  mobileNumber = '';
  email = '';
  doctorName = '';
  appointmentDate = '';
  appointmentTime = '';
  reason = '';

  successMessage = '';
  errorMessage = '';
  confirmedAppointment: Appointment | null = null;

  constructor(
    private appointmentService: AppointmentService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.doctors = this.appointmentService.getDoctors();
    this.minDate = this.getTodayDateString();

    this.route.queryParams.subscribe((params) => {
      if (params['doctor']) {
        this.doctorName = params['doctor'];
      }
    });
  }

  onSubmit(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.confirmedAppointment = null;

    if (form.invalid) {
      this.errorMessage = 'Please fill in all required fields correctly.';
      form.control.markAllAsTouched();
      return;
    }

    if (this.age === null || this.age < 1 || this.age > 120) {
      this.errorMessage = 'Please enter a valid age between 1 and 120.';
      return;
    }

    const mobilePattern = /^[0-9]{10}$/;
    if (!mobilePattern.test(this.mobileNumber.trim())) {
      this.errorMessage = 'Mobile number must contain exactly 10 digits.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.email.trim())) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    if (this.appointmentDate < this.minDate) {
      this.errorMessage = 'Appointment date cannot be in the past.';
      return;
    }

    const savedAppointment = this.appointmentService.bookAppointment({
      patientName: this.patientName.trim(),
      age: this.age,
      gender: this.gender,
      mobileNumber: this.mobileNumber.trim(),
      email: this.email.trim(),
      doctorName: this.doctorName,
      appointmentDate: this.appointmentDate,
      appointmentTime: this.appointmentTime,
      reason: this.reason.trim(),
    });

    this.confirmedAppointment = savedAppointment;
    this.successMessage = `Appointment booked successfully! Your Appointment ID is ${savedAppointment.id}.`;

    form.resetForm({
      gender: '',
      doctorName: '',
      appointmentTime: '',
    });
  }

  private getTodayDateString(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

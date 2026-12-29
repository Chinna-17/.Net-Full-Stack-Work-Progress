import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Appointment } from '../../models/appointment.model';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './appointments-list.component.html',
  styleUrl: './appointments-list.component.css',
})
export class AppointmentsListComponent implements OnInit {
  appointments: Appointment[] = [];
  message = '';

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointments = this.appointmentService.getAppointments();
  }

  cancelAppointment(appointmentId: string): void {
    this.appointmentService.cancelAppointment(appointmentId);
    this.message = `Appointment ${appointmentId} has been cancelled.`;
    this.loadAppointments();
  }
}

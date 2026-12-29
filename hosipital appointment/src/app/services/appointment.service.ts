import { Injectable } from '@angular/core';
import { Appointment, Doctor } from '../models/appointment.model';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private readonly storageKey = 'city_care_appointments';

  private doctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Ravi Kumar',
      specialization: 'Cardiologist',
      availableDays: 'Mon, Wed, Fri',
      consultationFee: 600,
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      specialization: 'Dermatologist',
      availableDays: 'Tue, Thu, Sat',
      consultationFee: 500,
    },
    {
      id: 3,
      name: 'Dr. Arun Kumar',
      specialization: 'General Physician',
      availableDays: 'Mon - Sat',
      consultationFee: 350,
    },
    {
      id: 4,
      name: 'Dr. Sneha Reddy',
      specialization: 'Pediatrician',
      availableDays: 'Mon, Tue, Thu, Fri',
      consultationFee: 450,
    },
    {
      id: 5,
      name: 'Dr. Kiran',
      specialization: 'Orthopedic',
      availableDays: 'Wed, Fri, Sat',
      consultationFee: 550,
    },
  ];

  getDoctors(): Doctor[] {
    return this.doctors;
  }

  getAppointments(): Appointment[] {
    const data = localStorage.getItem(this.storageKey);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data) as Appointment[];
    } catch {
      return [];
    }
  }

  bookAppointment(appointmentData: Omit<Appointment, 'id' | 'status'>): Appointment {
    const appointments = this.getAppointments();
    const newAppointment: Appointment = {
      ...appointmentData,
      id: this.generateAppointmentId(),
      status: 'Booked',
    };
    appointments.push(newAppointment);
    this.saveAppointments(appointments);
    return newAppointment;
  }

  cancelAppointment(appointmentId: string): void {
    const appointments = this.getAppointments();
    const updated = appointments.map((appointment) => {
      if (appointment.id === appointmentId) {
        return { ...appointment, status: 'Cancelled' };
      }
      return appointment;
    });
    this.saveAppointments(updated);
  }

  private saveAppointments(appointments: Appointment[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(appointments));
  }

  private generateAppointmentId(): string {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return 'APT-' + randomNum;
  }
}

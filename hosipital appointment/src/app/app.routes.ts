import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DoctorsComponent } from './components/doctors/doctors.component';
import { AppointmentComponent } from './components/appointment/appointment.component';
import { AppointmentsListComponent } from './components/appointments-list/appointments-list.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'doctors', component: DoctorsComponent },
  { path: 'appointment', component: AppointmentComponent },
  { path: 'appointments', component: AppointmentsListComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' },
];

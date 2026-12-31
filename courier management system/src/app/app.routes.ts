import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CourierListComponent } from './components/courier-list/courier-list.component';
import { AddCourierComponent } from './components/add-courier/add-courier.component';
import { EditCourierComponent } from './components/edit-courier/edit-courier.component';
import { TrackCourierComponent } from './components/track-courier/track-courier.component';

/**
 * Application route definitions.
 * Each path maps to a dedicated standalone component.
 */
export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | SwiftCourier' },
  { path: 'couriers', component: CourierListComponent, title: 'All Couriers | SwiftCourier' },
  { path: 'add-courier', component: AddCourierComponent, title: 'Add Courier | SwiftCourier' },
  { path: 'edit-courier/:id', component: EditCourierComponent, title: 'Edit Courier | SwiftCourier' },
  { path: 'track', component: TrackCourierComponent, title: 'Track Courier | SwiftCourier' },
  { path: 'track/:id', component: TrackCourierComponent, title: 'Track Courier | SwiftCourier' },
  // Redirect any unknown route back to the Dashboard.
  { path: '**', redirectTo: 'dashboard' },
];

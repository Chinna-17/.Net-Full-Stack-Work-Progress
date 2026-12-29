import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { JobsComponent } from './components/jobs/jobs.component';
import { JobDetailsComponent } from './components/job-details/job-details.component';
import { ApplicationFormComponent } from './components/application-form/application-form.component';
import { MyApplicationsComponent } from './components/my-applications/my-applications.component';

// Define navigation routes for all pages
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'jobs', component: JobsComponent },
  { path: 'jobs/:id', component: JobDetailsComponent },
  { path: 'apply', component: ApplicationFormComponent },
  { path: 'apply/:jobId', component: ApplicationFormComponent },
  { path: 'my-applications', component: MyApplicationsComponent },
  { path: '**', redirectTo: '' },
];

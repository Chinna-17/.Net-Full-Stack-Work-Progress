import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Students } from './components/students/students';
import { StudentDetails } from './components/student-details/student-details';

export const routes: Routes = [

  { path: 'home', component: Home },

  { path: 'about', component: About },

  { path: 'students/:id', component: StudentDetails },

  { path: 'students', component: Students },

  { path: '', redirectTo: 'home', pathMatch: 'full' }

];

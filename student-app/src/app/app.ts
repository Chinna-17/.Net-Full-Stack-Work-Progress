import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentList } from './pages/student-list/student-list';
import { Students } from './pages/students/students';

@Component({
  imports: [StudentList,Students ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('students-app');
}
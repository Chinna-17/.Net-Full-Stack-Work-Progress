import { CommonModule } from '@angular/common';
import { StudentType } from './../../types/studentTypes';
import { Component } from '@angular/core';
import { students } from '../../model/student-model';
import { HidenoPipe } from '../../pipes/hide-phone-no/hideno-pipe';
import { hideemailpipe } from '../../pipes/email-hide/hideemail-pipe';

@Component({
  imports: [CommonModule,HidenoPipe,hideemailpipe],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students {
  allStudents :StudentType[] = students;
}

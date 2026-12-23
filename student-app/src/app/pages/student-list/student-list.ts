import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentType } from '../../types/studentTypes';
import { students } from '../../model/student-model';
import { HidenoPipe } from '../../pipes/hide-phone-no/hideno-pipe';
import { hideemailpipe } from '../../pipes/email-hide/hideemail-pipe';


@Component({
  imports: [CommonModule,HidenoPipe,hideemailpipe],
  selector: 'app-student-list',
  styleUrl: './student-list.css',
  templateUrl: './student-list.html',
})
export class StudentList {
  allStudent:StudentType[]=students
}

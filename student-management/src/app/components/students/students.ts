import { Component } from '@angular/core';
import { StudentCard } from '../student-card/student-card';
import { students } from '../../data/student-data';
import { ActivatedRoute,RouterLink } from '@angular/router';
@Component({
  selector: 'app-students',
  imports: [StudentCard,RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {

  studentList = students;

  filteredStudents = students;

  constructor(private route: ActivatedRoute) {

    this.route.queryParams.subscribe(params => {

      const department = params['department'];

      if (department) {

        this.filteredStudents = this.studentList.filter(
          student => student.department === department
        );

      } else {

        this.filteredStudents = this.studentList;

      }

    });

  }

}

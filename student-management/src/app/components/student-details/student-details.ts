import { Component } from '@angular/core';
import { ActivatedRoute , RouterLink} from '@angular/router';
import { students } from '../../data/student-data';
import { Student } from '../../model/student-model';
@Component({
  selector: 'app-student-details',
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {
  student?: Student;

  constructor(private route: ActivatedRoute) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.student = students.find(s => s.id === id);

  }
}

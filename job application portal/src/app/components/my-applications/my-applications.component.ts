import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Application } from '../../models/application.model';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-applications.component.html',
  styleUrl: './my-applications.component.css',
})
export class MyApplicationsComponent implements OnInit {
  applications: Application[] = [];

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  // Load saved applications from LocalStorage
  loadApplications(): void {
    this.applications = this.applicationService.getApplications();
  }

  // Delete an application and refresh the list
  deleteApplication(id: number): void {
    this.applicationService.deleteApplication(id);
    this.loadApplications();
  }
}

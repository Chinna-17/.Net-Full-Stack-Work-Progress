import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Job } from '../../models/job.model';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.css',
})
export class JobsComponent implements OnInit {
  jobs: Job[] = [];
  searchTerm = '';

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    // Load all sample jobs from the service
    this.jobs = this.jobService.getJobs();
  }

  // Return jobs matching the search text by job title
  get filteredJobs(): Job[] {
    const query = this.searchTerm.trim().toLowerCase();
    if (!query) {
      return this.jobs;
    }

    return this.jobs.filter((job) => job.title.toLowerCase().includes(query));
  }

  // Clear the search input
  clearSearch(): void {
    this.searchTerm = '';
  }
}

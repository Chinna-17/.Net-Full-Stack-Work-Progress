import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Job } from '../../models/job.model';
import { JobService } from '../../services/job.service';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-application-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './application-form.component.html',
  styleUrl: './application-form.component.css',
})
export class ApplicationFormComponent implements OnInit {
  jobs: Job[] = [];

  // Form fields bound with ngModel
  fullName = '';
  email = '';
  phone = '';
  qualification = '';
  collegeName = '';
  skills = '';
  resumeUrl = '';
  selectedJobId = '';

  submitted = false;
  successMessage = '';

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    this.jobs = this.jobService.getJobs();

    // If the user clicked "Apply Now" on a job, pre-select that job position
    const jobIdParam = this.route.snapshot.paramMap.get('jobId');
    if (jobIdParam) {
      const matchedJob = this.jobService.getJobById(Number(jobIdParam));
      if (matchedJob) {
        this.selectedJobId = String(matchedJob.id);
      }
    }
  }

  onSubmit(form: NgForm): void {
    this.submitted = true;
    this.successMessage = '';

    // Stop if any validation rule fails
    if (form.invalid) {
      return;
    }

    const selectedJob = this.jobService.getJobById(Number(this.selectedJobId));
    if (!selectedJob) {
      return;
    }

    // Save the application in LocalStorage through the service
    this.applicationService.addApplication({
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      companyName: selectedJob.company,
      fullName: this.fullName.trim(),
      email: this.email.trim(),
      phone: this.phone.trim(),
      qualification: this.qualification.trim(),
      collegeName: this.collegeName.trim(),
      skills: this.skills.trim(),
      resumeUrl: this.resumeUrl.trim(),
    });

    this.successMessage = `Application submitted successfully for ${selectedJob.title} at ${selectedJob.company}!`;

    // Reset form fields after saving
    form.resetForm({
      selectedJobId: '',
    });
    this.submitted = false;
  }
}

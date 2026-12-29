import { Injectable } from '@angular/core';
import { Application } from '../models/application.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  // Key used to save applications in browser LocalStorage
  private readonly storageKey = 'job_portal_applications';

  // Read all saved applications from LocalStorage
  getApplications(): Application[] {
    const savedData = localStorage.getItem(this.storageKey);
    if (!savedData) {
      return [];
    }

    try {
      return JSON.parse(savedData) as Application[];
    } catch {
      return [];
    }
  }

  // Add a new application and save the updated list to LocalStorage
  addApplication(application: Omit<Application, 'id' | 'appliedDate' | 'status'>): Application {
    const applications = this.getApplications();

    const newApplication: Application = {
      ...application,
      id: Date.now(),
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };

    applications.unshift(newApplication);
    localStorage.setItem(this.storageKey, JSON.stringify(applications));
    return newApplication;
  }

  // Delete an application by its ID and update LocalStorage
  deleteApplication(id: number): void {
    const updatedApplications = this.getApplications().filter((app) => app.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(updatedApplications));
  }

  // Return total number of saved applications
  getTotalApplications(): number {
    return this.getApplications().length;
  }
}

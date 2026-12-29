// Model representing a job listing in the portal
export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Internship';
  skills: string[];
  description: string;
  companyDetails: string;
  requirements: string[];
  responsibilities: string[];
  experience: string;
  postedDate: string;
}

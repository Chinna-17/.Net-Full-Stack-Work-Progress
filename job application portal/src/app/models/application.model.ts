// Model representing a job application submitted by a user
export interface Application {
  id: number;
  jobId: number;
  jobTitle: string;
  companyName: string;
  fullName: string;
  email: string;
  phone: string;
  qualification: string;
  collegeName: string;
  skills: string;
  resumeUrl: string;
  appliedDate: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
}

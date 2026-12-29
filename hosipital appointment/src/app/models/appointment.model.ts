export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  availableDays: string;
  consultationFee: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  mobileNumber: string;
  email: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: string;
}

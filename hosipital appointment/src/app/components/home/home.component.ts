import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface ServiceItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  hospitalName = 'City Care Hospital';
  welcomeMessage =
    'Welcome to City Care Hospital. We provide trusted, compassionate, and affordable healthcare services for you and your family.';

  services: ServiceItem[] = [
    {
      title: 'Cardiology',
      description: 'Complete heart care, ECG, and cardiac consultations.',
    },
    {
      title: 'Dermatology',
      description: 'Diagnosis and treatment for skin, hair, and nail conditions.',
    },
    {
      title: 'General Medicine',
      description: 'Routine health checkups, fever, and primary medical care.',
    },
    {
      title: 'Pediatrics',
      description: 'Dedicated healthcare and vaccinations for infants and children.',
    },
    {
      title: 'Orthopedics',
      description: 'Bone, joint, and sports injury treatment and rehabilitation.',
    },
    {
      title: '24/7 Emergency Care',
      description: 'Immediate medical attention available round the clock.',
    },
  ];
}

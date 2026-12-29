import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  hospitalName = 'City Care Hospital';
  address = '123 Health Avenue, Main Road, Bengaluru - 560001';
  phone = '+91 80 1234 5678';
  email = 'info@citycarehospital.com';
  workingHours = 'Monday - Saturday: 8:00 AM to 8:00 PM | Emergency: 24/7';
}

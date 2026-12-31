import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  COURIER_TYPES,
  Courier,
  DELIVERY_STATUSES,
  DeliveryStatus,
} from '../../models/courier.model';
import { CourierService } from '../../services/courier.service';

/**
 * AddCourierComponent provides a Reactive Form to book a new courier
 * and submit it to the REST API via HTTP POST /couriers.
 */
@Component({
  selector: 'app-add-courier',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-courier.component.html',
  styleUrl: './add-courier.component.css',
})
export class AddCourierComponent {
  private readonly fb = inject(FormBuilder);
  private readonly courierService = inject(CourierService);
  private readonly router = inject(Router);

  readonly courierTypes = COURIER_TYPES;
  readonly statuses = DELIVERY_STATUSES;

  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');
  readonly successMessage = signal<string>('');

  // Reactive Form with validation rules for every required courier field.
  readonly courierForm = this.fb.nonNullable.group({
    id: [this.generateSuggestedId(), [Validators.required, Validators.pattern(/^[A-Za-z0-9-]+$/)]],
    senderName: ['', [Validators.required, Validators.minLength(2)]],
    receiverName: ['', [Validators.required, Validators.minLength(2)]],
    senderAddress: ['', [Validators.required, Validators.minLength(5)]],
    receiverAddress: ['', [Validators.required, Validators.minLength(5)]],
    contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    courierType: ['Standard', Validators.required],
    courierWeight: [1, [Validators.required, Validators.min(0.1)]],
    bookingDate: [this.getTodayDate(), Validators.required],
    expectedDeliveryDate: [this.getDefaultDeliveryDate(), Validators.required],
    deliveryStatus: ['Booked' as DeliveryStatus, Validators.required],
  });

  /**
   * Handles form submission and sends a POST /couriers request.
   */
  onSubmit(): void {
    if (this.courierForm.invalid) {
      this.courierForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const payload: Courier = {
      ...this.courierForm.getRawValue(),
      id: this.courierForm.getRawValue().id.trim().toUpperCase(),
      courierWeight: Number(this.courierForm.getRawValue().courierWeight),
    };

    this.courierService.addCourier(payload).subscribe({
      next: (response) => {
        this.submitting.set(false);
        const createdId = response.body?.id ?? payload.id;
        this.successMessage.set(
          `Courier ${createdId} booked successfully (HTTP ${response.status} Created).`
        );

        // Reset form with a fresh suggested ID for the next entry.
        this.courierForm.reset({
          id: this.generateSuggestedId(),
          senderName: '',
          receiverName: '',
          senderAddress: '',
          receiverAddress: '',
          contactNumber: '',
          courierType: 'Standard',
          courierWeight: 1,
          bookingDate: this.getTodayDate(),
          expectedDeliveryDate: this.getDefaultDeliveryDate(),
          deliveryStatus: 'Booked',
        });
      },
      error: (err: Error) => {
        this.submitting.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }

  /**
   * Helper method for template validation styling and messages.
   */
  isInvalid(controlName: keyof typeof this.courierForm.controls): boolean {
    const control = this.courierForm.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  goToList(): void {
    this.router.navigate(['/couriers']);
  }

  private generateSuggestedId(): string {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `CR${randomNum}`;
  }

  private getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  private getDefaultDeliveryDate(): string {
    const date = new Date();
    date.setDate(date.getDate() + 4);
    return date.toISOString().split('T')[0];
  }
}

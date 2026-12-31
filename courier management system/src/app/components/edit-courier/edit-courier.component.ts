import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  COURIER_TYPES,
  Courier,
  DELIVERY_STATUSES,
  DeliveryStatus,
} from '../../models/courier.model';
import { CourierService } from '../../services/courier.service';

/**
 * EditCourierComponent loads an existing courier by ID (GET /couriers/:id),
 * populates a Reactive Form, and saves updates via HTTP PUT /couriers/:id.
 */
@Component({
  selector: 'app-edit-courier',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-courier.component.html',
  styleUrl: './edit-courier.component.css',
})
export class EditCourierComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courierService = inject(CourierService);

  readonly courierTypes = COURIER_TYPES;
  readonly statuses = DELIVERY_STATUSES;

  readonly courierId = signal<string>('');
  readonly loading = signal<boolean>(true);
  readonly submitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');
  readonly successMessage = signal<string>('');

  readonly courierForm = this.fb.nonNullable.group({
    id: ['', Validators.required],
    senderName: ['', [Validators.required, Validators.minLength(2)]],
    receiverName: ['', [Validators.required, Validators.minLength(2)]],
    senderAddress: ['', [Validators.required, Validators.minLength(5)]],
    receiverAddress: ['', [Validators.required, Validators.minLength(5)]],
    contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    courierType: ['Standard', Validators.required],
    courierWeight: [1, [Validators.required, Validators.min(0.1)]],
    bookingDate: ['', Validators.required],
    expectedDeliveryDate: ['', Validators.required],
    deliveryStatus: ['Booked' as DeliveryStatus, Validators.required],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.errorMessage.set('No Courier ID was provided in the URL.');
      this.loading.set(false);
      return;
    }

    this.courierId.set(id);
    this.loadCourier(id);
  }

  /**
   * Calls GET /couriers/:id and patches the returned data into the form.
   */
  private loadCourier(id: string): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.courierService.getCourierById(id).subscribe({
      next: (courier) => {
        this.courierForm.patchValue({
          id: courier.id,
          senderName: courier.senderName,
          receiverName: courier.receiverName,
          senderAddress: courier.senderAddress,
          receiverAddress: courier.receiverAddress,
          contactNumber: courier.contactNumber,
          courierType: courier.courierType,
          courierWeight: courier.courierWeight,
          bookingDate: courier.bookingDate,
          expectedDeliveryDate: courier.expectedDeliveryDate,
          deliveryStatus: courier.deliveryStatus,
        });
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Submits updated courier fields via HTTP PUT /couriers/:id.
   */
  onSubmit(): void {
    if (this.courierForm.invalid) {
      this.courierForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const formValue = this.courierForm.getRawValue();
    const updatedCourier: Courier = {
      ...formValue,
      id: this.courierId(),
      courierWeight: Number(formValue.courierWeight),
    };

    this.courierService.updateCourier(this.courierId(), updatedCourier).subscribe({
      next: (response) => {
        this.submitting.set(false);
        this.successMessage.set(
          `Courier ${this.courierId()} updated successfully (HTTP ${response.status} OK).`
        );
      },
      error: (err: Error) => {
        this.submitting.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }

  isInvalid(controlName: keyof typeof this.courierForm.controls): boolean {
    const control = this.courierForm.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  goToList(): void {
    this.router.navigate(['/couriers']);
  }
}

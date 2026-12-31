import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Courier, DeliveryStatus } from '../../models/courier.model';
import { CourierService } from '../../services/courier.service';

/**
 * TrackCourierComponent lets users look up a shipment by Courier ID
 * using GET /couriers/:id and displays sender/receiver details,
 * booking & expected delivery dates, and a visual status progress bar.
 */
@Component({
  selector: 'app-track-courier',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './track-courier.component.html',
  styleUrl: './track-courier.component.css',
})
export class TrackCourierComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly courierService = inject(CourierService);

  // Ordered milestone steps for non-cancelled shipments.
  readonly trackingSteps: DeliveryStatus[] = [
    'Booked',
    'Picked Up',
    'In Transit',
    'Out for Delivery',
    'Delivered',
  ];

  readonly searchForm = this.fb.nonNullable.group({
    courierId: ['', [Validators.required, Validators.pattern(/^\s*[A-Za-z0-9-]+\s*$/)]],
  });

  readonly courier = signal<Courier | null>(null);
  readonly loading = signal<boolean>(false);
  readonly errorMessage = signal<string>('');
  readonly hasSearched = signal<boolean>(false);

  ngOnInit(): void {
    // Support direct links such as /track/CR1001.
    const routeId = this.route.snapshot.paramMap.get('id');
    if (routeId) {
      this.searchForm.setValue({ courierId: routeId });
      this.fetchCourier(routeId);
    }
  }

  /**
   * Handles the tracking search form submission.
   */
  onTrack(): void {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }

    const id = this.searchForm.getRawValue().courierId.trim().toUpperCase();
    this.fetchCourier(id);
  }

  /**
   * Calls GET /couriers/:id via CourierService.
   */
  private fetchCourier(id: string): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.courier.set(null);
    this.hasSearched.set(true);

    this.courierService.getCourierById(id).subscribe({
      next: (record) => {
        this.courier.set(record);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Returns true if a milestone step is completed or active for the current courier.
   */
  isStepCompleted(step: DeliveryStatus, currentStatus: DeliveryStatus): boolean {
    if (currentStatus === 'Cancelled') {
      return false;
    }
    return this.trackingSteps.indexOf(step) <= this.trackingSteps.indexOf(currentStatus);
  }

  isStepActive(step: DeliveryStatus, currentStatus: DeliveryStatus): boolean {
    return step === currentStatus;
  }

  getStatusClass(status: string): string {
    return 'status-badge status-' + status.toLowerCase().replace(/\s+/g, '-');
  }
}

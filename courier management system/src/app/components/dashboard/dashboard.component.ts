import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Courier } from '../../models/courier.model';
import { CourierService } from '../../services/courier.service';

/**
 * DashboardComponent fetches all courier records from the REST API (GET /couriers)
 * and calculates summary counts for total bookings, pending deliveries,
 * delivered couriers, and couriers currently in transit.
 */
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private readonly courierService = inject(CourierService);

  // Reactive state signals (Angular 21 zoneless-friendly).
  readonly couriers = signal<Courier[]>([]);
  readonly loading = signal<boolean>(true);
  readonly errorMessage = signal<string>('');

  // Computed summary metrics derived directly from API data.
  readonly totalBookings = computed(() => this.couriers().length);

  readonly pendingDeliveries = computed(
    () =>
      this.couriers().filter(
        (c) =>
          c.deliveryStatus === 'Booked' ||
          c.deliveryStatus === 'Picked Up' ||
          c.deliveryStatus === 'In Transit' ||
          c.deliveryStatus === 'Out for Delivery'
      ).length
  );

  readonly deliveredCouriers = computed(
    () => this.couriers().filter((c) => c.deliveryStatus === 'Delivered').length
  );

  readonly inTransitCouriers = computed(
    () => this.couriers().filter((c) => c.deliveryStatus === 'In Transit').length
  );

  // Show the 5 most recently booked couriers in the dashboard preview table.
  readonly recentCouriers = computed(() =>
    [...this.couriers()]
      .sort((a, b) => b.bookingDate.localeCompare(a.bookingDate))
      .slice(0, 5)
  );

  ngOnInit(): void {
    this.loadDashboardData();
  }

  /**
   * Calls GET /couriers via CourierService and updates dashboard signals.
   */
  loadDashboardData(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.courierService.getAllCouriers().subscribe({
      next: (data) => {
        this.couriers.set(data);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.loading.set(false);
      },
    });
  }

  /**
   * Maps a delivery status string to its corresponding CSS badge class.
   */
  getStatusClass(status: string): string {
    return 'status-badge status-' + status.toLowerCase().replace(/\s+/g, '-');
  }
}

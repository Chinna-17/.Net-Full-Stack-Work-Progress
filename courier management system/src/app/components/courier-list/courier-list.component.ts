import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Courier, DELIVERY_STATUSES } from '../../models/courier.model';
import { CourierService } from '../../services/courier.service';

/**
 * CourierListComponent displays all courier records retrieved via GET /couriers.
 * It supports filtering by search text and delivery status, and deleting records
 * via DELETE /couriers/:id.
 */
@Component({
  selector: 'app-courier-list',
  imports: [RouterLink, FormsModule],
  templateUrl: './courier-list.component.html',
  styleUrl: './courier-list.component.css',
})
export class CourierListComponent implements OnInit {
  private readonly courierService = inject(CourierService);

  readonly couriers = signal<Courier[]>([]);
  readonly loading = signal<boolean>(true);
  readonly errorMessage = signal<string>('');
  readonly successMessage = signal<string>('');

  // Filter controls
  readonly searchTerm = signal<string>('');
  readonly statusFilter = signal<string>('All');
  readonly statuses = DELIVERY_STATUSES;

  // Derived filtered list shown in the table.
  readonly filteredCouriers = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const status = this.statusFilter();

    return this.couriers().filter((c) => {
      const matchesStatus = status === 'All' || c.deliveryStatus === status;
      const matchesQuery =
        !query ||
        c.id.toLowerCase().includes(query) ||
        c.senderName.toLowerCase().includes(query) ||
        c.receiverName.toLowerCase().includes(query) ||
        c.contactNumber.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  });

  ngOnInit(): void {
    this.loadCouriers();
  }

  /**
   * Calls GET /couriers to load the full list from JSON Server.
   */
  loadCouriers(): void {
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
   * Calls DELETE /couriers/:id after asking for user confirmation.
   * Reads the HTTP response status code to display confirmation feedback.
   */
  deleteCourier(courier: Courier): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete courier ${courier.id} (${courier.senderName} → ${courier.receiverName})?`
    );
    if (!confirmed) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.courierService.deleteCourier(courier.id).subscribe({
      next: (response) => {
        // Remove the deleted record from local state after a successful HTTP DELETE.
        this.couriers.update((list) => list.filter((item) => item.id !== courier.id));
        this.successMessage.set(
          `Courier ${courier.id} was deleted successfully (HTTP ${response.status}).`
        );
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
      },
    });
  }

  getStatusClass(status: string): string {
    return 'status-badge status-' + status.toLowerCase().replace(/\s+/g, '-');
  }
}

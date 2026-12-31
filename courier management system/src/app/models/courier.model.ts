/**
 * Allowed delivery status values for a courier shipment.
 * Using a union type helps TypeScript catch typos at compile time.
 */
export type DeliveryStatus =
  | 'Booked'
  | 'Picked Up'
  | 'In Transit'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

/**
 * List of delivery statuses used in dropdown menus and tracking views.
 */
export const DELIVERY_STATUSES: DeliveryStatus[] = [
  'Booked',
  'Picked Up',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

/**
 * Common courier parcel types used in the booking and edit forms.
 */
export const COURIER_TYPES: string[] = [
  'Standard',
  'Express',
  'Overnight',
  'Fragile',
  'Document',
  'Heavy Parcel',
];

/**
 * Model interface representing a single Courier record
 * stored in JSON Server (db.json) and exchanged via REST API.
 */
export interface Courier {
  id: string;
  senderName: string;
  receiverName: string;
  senderAddress: string;
  receiverAddress: string;
  contactNumber: string;
  courierType: string;
  courierWeight: number;
  bookingDate: string;
  expectedDeliveryDate: string;
  deliveryStatus: DeliveryStatus;
}

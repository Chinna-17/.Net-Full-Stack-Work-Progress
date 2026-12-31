import { Injectable, inject } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpResponse,
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Courier } from '../models/courier.model';

/**
 * CourierService handles all HTTP communication with the JSON Server REST API.
 * It demonstrates Angular HttpClient methods (GET, POST, PUT, DELETE),
 * Observable streams, full HttpResponse inspection, and RxJS catchError handling.
 */
@Injectable({
  providedIn: 'root',
})
export class CourierService {
  // Angular 21 inject() function retrieves the configured HttpClient instance.
  private readonly http = inject(HttpClient);

  // Base URL of the JSON Server REST API endpoint.
  private readonly apiUrl = 'http://localhost:3000/couriers';

  // Standard JSON request headers for POST and PUT requests.
  private readonly jsonHeaders = new HttpHeaders({
    'Content-Type': 'application/json',
  });

  /**
   * GET /couriers
   * Retrieves all courier records from the backend API.
   */
  getAllCouriers(): Observable<Courier[]> {
    return this.http
      .get<Courier[]>(this.apiUrl)
      .pipe(catchError((error) => this.handleError(error)));
  }

  /**
   * GET /couriers/:id
   * Retrieves a single courier record by its unique Courier ID.
   */
  getCourierById(id: string): Observable<Courier> {
    const cleanId = encodeURIComponent(id.trim());
    return this.http
      .get<Courier>(`${this.apiUrl}/${cleanId}`)
      .pipe(catchError((error) => this.handleError(error)));
  }

  /**
   * POST /couriers
   * Adds a new courier record.
   * Uses { observe: 'response' } so callers can read the HTTP status code (e.g., 201 Created)
   * and response body directly from HttpResponse<Courier>.
   */
  addCourier(courier: Courier): Observable<HttpResponse<Courier>> {
    return this.http
      .post<Courier>(this.apiUrl, courier, {
        headers: this.jsonHeaders,
        observe: 'response',
      })
      .pipe(catchError((error) => this.handleError(error)));
  }

  /**
   * PUT /couriers/:id
   * Updates an existing courier record completely by its Courier ID.
   * Returns the full HttpResponse<Courier> so the component can confirm HTTP status 200 OK.
   */
  updateCourier(id: string, courier: Courier): Observable<HttpResponse<Courier>> {
    const cleanId = encodeURIComponent(id.trim());
    return this.http
      .put<Courier>(`${this.apiUrl}/${cleanId}`, courier, {
        headers: this.jsonHeaders,
        observe: 'response',
      })
      .pipe(catchError((error) => this.handleError(error)));
  }

  /**
   * DELETE /couriers/:id
   * Deletes a courier record by its Courier ID.
   * Returns the full HttpResponse<void> so the component can confirm deletion status.
   */
  deleteCourier(id: string): Observable<HttpResponse<void>> {
    const cleanId = encodeURIComponent(id.trim());
    return this.http
      .delete<void>(`${this.apiUrl}/${cleanId}`, {
        observe: 'response',
      })
      .pipe(catchError((error) => this.handleError(error)));
  }

  /**
   * Centralized HTTP error handler used by RxJS catchError.
   * Converts HttpErrorResponse objects into readable, beginner-friendly messages.
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'An unexpected error occurred while communicating with the server.';

    if (error.error instanceof ErrorEvent) {
      // Client-side or network-level error (e.g. request could not be constructed).
      message = `Client Error: ${error.error.message}`;
    } else if (error.status === 0) {
      // Connection refused — usually JSON Server is not running yet.
      message =
        'Cannot connect to the API server (http://localhost:3000). Please make sure JSON Server is running with "npm run api".';
    } else if (error.status === 404) {
      message = 'Courier record not found (HTTP 404). Please check the Courier ID and try again.';
    } else if (error.status === 400) {
      message = 'Invalid request data (HTTP 400). Please verify the form fields.';
    } else if (error.status >= 500) {
      message = `Server Error (HTTP ${error.status}). Please try again later.`;
    } else {
      message = `HTTP Error ${error.status}: ${error.statusText || error.message}`;
    }

    // Re-throw a friendly Error object so components can display error.message.
    return throwError(() => new Error(message));
  }
}

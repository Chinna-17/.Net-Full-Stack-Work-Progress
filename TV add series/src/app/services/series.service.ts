import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, shareReplay, throwError } from 'rxjs';
import { TvSearchResult, TvShow } from '../models/series.model';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.tvmaze.com';
  private showsCache$: Observable<TvShow[]> | null = null;

  /**
   * Fetches a curated list of shows from the TVmaze /shows endpoint (cached per session).
   */
  getShows(page = 0): Observable<TvShow[]> {
    if (page === 0 && this.showsCache$) {
      return this.showsCache$;
    }

    const request$ = this.http.get<TvShow[]>(`${this.baseUrl}/shows?page=${page}`).pipe(
      catchError((err) => this.handleError('Failed to load TV series catalog.', err)),
      shareReplay(1)
    );

    if (page === 0) {
      this.showsCache$ = request$;
    }
    return request$;
  }

  /**
   * Searches TV series by query string using TVmaze /search/shows?q=...
   */
  searchShows(query: string): Observable<TvShow[]> {
    const trimmed = query.trim();
    if (!trimmed) {
      return of([]);
    }

    return this.http
      .get<TvSearchResult[]>(`${this.baseUrl}/search/shows`, {
        params: { q: trimmed }
      })
      .pipe(
        map((results) => results.map((item) => item.show)),
        catchError((err) => this.handleError('Search request failed. Please try again.', err))
      );
  }

  /**
   * Fetches full details for a single TV series by ID.
   */
  getShowById(id: number | string): Observable<TvShow> {
    return this.http.get<TvShow>(`${this.baseUrl}/shows/${id}`).pipe(
      catchError((err) => this.handleError(`Unable to load series #${id}.`, err))
    );
  }

  /**
   * Strips HTML tags from TVmaze summary strings safely.
   */
  stripHtml(html: string | null | undefined): string {
    if (!html) {
      return 'No synopsis available for this series yet.';
    }
    return html.replace(/<[^>]+>/g, '').trim() || 'No synopsis available for this series yet.';
  }

  private handleError(message: string, error: HttpErrorResponse): Observable<never> {
    const detail =
      error.status === 0
        ? 'Network error — please check your internet connection.'
        : `${message} (Status ${error.status})`;
    return throwError(() => new Error(detail));
  }
}

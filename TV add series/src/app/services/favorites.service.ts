import { Injectable, computed, signal } from '@angular/core';
import { TvShow } from '../models/series.model';

const STORAGE_KEY = 'tv_series_explorer_favorites_v1';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly favoritesSignal = signal<TvShow[]>(this.loadFromStorage());

  readonly favorites = this.favoritesSignal.asReadonly();
  readonly count = computed(() => this.favoritesSignal().length);

  isFavorite(showId: number): boolean {
    return this.favoritesSignal().some((item) => item.id === showId);
  }

  addFavorite(show: TvShow): void {
    if (this.isFavorite(show.id)) {
      return;
    }
    const updated = [show, ...this.favoritesSignal()];
    this.favoritesSignal.set(updated);
    this.saveToStorage(updated);
  }

  removeFavorite(showId: number): void {
    const updated = this.favoritesSignal().filter((item) => item.id !== showId);
    this.favoritesSignal.set(updated);
    this.saveToStorage(updated);
  }

  toggleFavorite(show: TvShow): boolean {
    if (this.isFavorite(show.id)) {
      this.removeFavorite(show.id);
      return false;
    }
    this.addFavorite(show);
    return true;
  }

  clearAll(): void {
    this.favoritesSignal.set([]);
    this.saveToStorage([]);
  }

  private loadFromStorage(): TvShow[] {
    try {
      if (typeof localStorage === 'undefined') {
        return [];
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: TvShow[]): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      }
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }
}

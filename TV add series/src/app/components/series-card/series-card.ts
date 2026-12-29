import { Component, Input, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TvShow } from '../../models/series.model';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-series-card',
  imports: [RouterLink],
  templateUrl: './series-card.html',
  styleUrl: './series-card.css'
})
export class SeriesCardComponent {
  @Input({ required: true }) show!: TvShow;

  protected readonly favoritesService = inject(FavoritesService);
  protected readonly imageFailed = signal(false);

  get posterUrl(): string | null {
    if (this.imageFailed()) {
      return null;
    }
    return this.show.image?.medium || this.show.image?.original || null;
  }

  get premieredYear(): string {
    return this.show.premiered ? this.show.premiered.slice(0, 4) : 'TBA';
  }

  onImageError(): void {
    this.imageFailed.set(true);
  }

  onToggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.show);
  }
}

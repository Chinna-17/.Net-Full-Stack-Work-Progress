import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { SeriesCardComponent } from '../../components/series-card/series-card';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink, SeriesCardComponent],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class FavoritesComponent {
  protected readonly favoritesService = inject(FavoritesService);

  removeFavorite(id: number): void {
    this.favoritesService.removeFavorite(id);
  }

  clearAll(): void {
    this.favoritesService.clearAll();
  }
}

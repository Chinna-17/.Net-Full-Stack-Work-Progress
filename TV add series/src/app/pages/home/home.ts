import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SeriesService } from '../../services/series.service';
import { FavoritesService } from '../../services/favorites.service';
import { TvShow } from '../../models/series.model';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SeriesCardComponent } from '../../components/series-card/series-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SearchBarComponent, SeriesCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  private readonly seriesService = inject(SeriesService);
  private readonly router = inject(Router);
  protected readonly favoritesService = inject(FavoritesService);

  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly heroShow = signal<TvShow | null>(null);
  protected readonly popularShows = signal<TvShow[]>([]);
  protected readonly recommendedShows = signal<TvShow[]>([]);
  protected readonly searchQuery = signal('');

  ngOnInit(): void {
    this.loadHomeData();
  }

  loadHomeData(): void {
    this.loading.set(true);
    this.error.set(null);

    this.seriesService.getShows(0).subscribe({
      next: (shows) => {
        const withImages = shows.filter((s) => s.image?.medium || s.image?.original);
        const sortedByRating = [...withImages].sort(
          (a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0)
        );

        this.heroShow.set(sortedByRating[0] ?? shows[0] ?? null);
        this.popularShows.set(sortedByRating.slice(1, 9));
        this.recommendedShows.set(
          withImages
            .filter((s) => !sortedByRating.slice(0, 9).some((p) => p.id === s.id))
            .sort((a, b) => b.weight - a.weight)
            .slice(0, 8)
        );
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message || 'Could not load TV series.');
        this.loading.set(false);
      }
    });
  }

  onSearchSubmit(query: string): void {
    const trimmed = query.trim();
    if (trimmed) {
      this.router.navigate(['/explore'], { queryParams: { q: trimmed } });
    } else {
      this.router.navigate(['/explore']);
    }
  }

  getSummary(summary: string | null | undefined): string {
    return this.seriesService.stripHtml(summary);
  }

  toggleHeroFavorite(show: TvShow): void {
    this.favoritesService.toggleFavorite(show);
  }
}

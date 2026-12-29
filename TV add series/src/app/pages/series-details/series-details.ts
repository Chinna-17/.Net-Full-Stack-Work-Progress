import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeriesService } from '../../services/series.service';
import { FavoritesService } from '../../services/favorites.service';
import { TvShow } from '../../models/series.model';

@Component({
  selector: 'app-series-details',
  imports: [RouterLink],
  templateUrl: './series-details.html',
  styleUrl: './series-details.css'
})
export class SeriesDetailsComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly seriesService = inject(SeriesService);
  protected readonly favoritesService = inject(FavoritesService);

  private routeSub?: Subscription;

  protected readonly show = signal<TvShow | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly imageFailed = signal(false);

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.loadSeries(id);
      } else {
        this.error.set('Invalid series ID.');
        this.loading.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }

  loadSeries(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.imageFailed.set(false);

    this.seriesService.getShowById(id).subscribe({
      next: (data) => {
        this.show.set(data);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message || 'Unable to load series details.');
        this.loading.set(false);
      }
    });
  }

  getSummary(summary: string | null | undefined): string {
    return this.seriesService.stripHtml(summary);
  }

  getRuntime(show: TvShow): string {
    const mins = show.runtime ?? show.averageRuntime;
    return mins ? `${mins} min` : 'Not specified';
  }

  getNetwork(show: TvShow): string {
    if (show.network?.name) {
      return show.network.country?.code
        ? `${show.network.name} (${show.network.country.code})`
        : show.network.name;
    }
    if (show.webChannel?.name) {
      return show.webChannel.name;
    }
    return 'Not specified';
  }

  onImageError(): void {
    this.imageFailed.set(true);
  }

  toggleFavorite(show: TvShow): void {
    this.favoritesService.toggleFavorite(show);
  }
}

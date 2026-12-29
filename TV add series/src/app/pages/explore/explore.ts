import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, Subscription, debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs';
import { SeriesService } from '../../services/series.service';
import { TvShow } from '../../models/series.model';
import { SearchBarComponent } from '../../components/search-bar/search-bar';
import { SeriesCardComponent } from '../../components/series-card/series-card';

@Component({
  selector: 'app-explore',
  imports: [SearchBarComponent, SeriesCardComponent],
  templateUrl: './explore.html',
  styleUrl: './explore.css'
})
export class ExploreComponent implements OnInit, OnDestroy {
  private readonly seriesService = inject(SeriesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly searchInput$ = new Subject<string>();
  private readonly subscriptions = new Subscription();

  protected readonly query = signal('');
  protected readonly selectedGenre = signal('All');
  protected readonly shows = signal<TvShow[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly availableGenres = [
    'All',
    'Drama',
    'Science-Fiction',
    'Crime',
    'Thriller',
    'Comedy',
    'Action',
    'Mystery'
  ];

  protected readonly filteredShows = computed(() => {
    const genre = this.selectedGenre();
    const list = this.shows();
    if (genre === 'All') {
      return list;
    }
    return list.filter((show) => show.genres.includes(genre));
  });

  ngOnInit(): void {
    const searchSub = this.searchInput$
      .pipe(
        debounceTime(350),
        distinctUntilChanged(),
        tap((term) => {
          this.loading.set(true);
          this.error.set(null);
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: term.trim() ? { q: term.trim() } : {},
            replaceUrl: true
          });
        }),
        switchMap((term) => {
          const trimmed = term.trim();
          return trimmed ? this.seriesService.searchShows(trimmed) : this.seriesService.getShows(0);
        })
      )
      .subscribe({
        next: (results) => {
          this.shows.set(results.slice(0, 36));
          this.loading.set(false);
        },
        error: (err: Error) => {
          this.error.set(err.message || 'Failed to fetch TV series.');
          this.loading.set(false);
        }
      });

    this.subscriptions.add(searchSub);

    const initialQuery = this.route.snapshot.queryParamMap.get('q') ?? '';
    this.query.set(initialQuery);
    this.loadShows(initialQuery);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  onQueryChange(value: string): void {
    this.query.set(value);
    this.searchInput$.next(value);
  }

  onSearchSubmit(value: string): void {
    this.query.set(value);
    this.loadShows(value);
  }

  selectGenre(genre: string): void {
    this.selectedGenre.set(genre);
  }

  retry(): void {
    this.loadShows(this.query());
  }

  private loadShows(term: string): void {
    this.loading.set(true);
    this.error.set(null);
    const trimmed = term.trim();

    const request$ = trimmed
      ? this.seriesService.searchShows(trimmed)
      : this.seriesService.getShows(0);

    const sub = request$.subscribe({
      next: (results) => {
        this.shows.set(results.slice(0, 36));
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message || 'Failed to fetch TV series.');
        this.loading.set(false);
      }
    });

    this.subscriptions.add(sub);
  }
}

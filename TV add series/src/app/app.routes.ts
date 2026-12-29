import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ExploreComponent } from './pages/explore/explore';
import { SeriesDetailsComponent } from './pages/series-details/series-details';
import { FavoritesComponent } from './pages/favorites/favorites';
import { AboutComponent } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | TV Series Explorer' },
  { path: 'explore', component: ExploreComponent, title: 'Explore | TV Series Explorer' },
  { path: 'series/:id', component: SeriesDetailsComponent, title: 'Series Details | TV Series Explorer' },
  { path: 'favorites', component: FavoritesComponent, title: 'Favorites | TV Series Explorer' },
  { path: 'about', component: AboutComponent, title: 'About | TV Series Explorer' },
  { path: '**', redirectTo: '' }
];

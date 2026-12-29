import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  protected readonly technologies = [
    { name: 'Angular', detail: 'Standalone components, Signals, and modern control flow' },
    { name: 'TypeScript', detail: 'Strongly typed models, services, and reactive state' },
    { name: 'RxJS & HttpClient', detail: 'Debounced real-time search and resilient API streams' },
    { name: 'Angular Router', detail: 'Clean multi-page navigation with route parameters' },
    { name: 'TVmaze REST API', detail: 'Live catalog, search, and detailed series metadata' },
    { name: 'LocalStorage', detail: 'Persistent personal favorites across browser sessions' },
    { name: 'HTML5 & CSS3', detail: 'Semantic landmarks, responsive Grid, and cinematic dark UI' }
  ];
}

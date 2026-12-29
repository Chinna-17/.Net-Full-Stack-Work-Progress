import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

let nextSearchId = 0;

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBarComponent {
  @Input() query = '';
  @Input() placeholder = 'Search TV series (e.g. Breaking Bad, Stranger Things)...';
  @Input() buttonLabel = 'Search';
  @Input() showSubmitButton = true;

  @Output() queryChange = new EventEmitter<string>();
  @Output() searchSubmit = new EventEmitter<string>();

  protected readonly inputId = `tv-search-${++nextSearchId}`;

  onInputChange(value: string): void {
    this.query = value;
    this.queryChange.emit(value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.searchSubmit.emit(this.query.trim());
  }

  clearSearch(): void {
    this.query = '';
    this.queryChange.emit('');
    this.searchSubmit.emit('');
  }
}

import {
  Component,
  inject,
  signal,
  ViewChild,
  ElementRef,
  AfterViewInit,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../core/services/search';

@Component({
  selector: 'app-search-overlay',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './search-overlay.html',
  styleUrl: './search-overlay.scss',
})
export class SearchOverlay {
  searchSvc = inject(SearchService);
  platformId = inject(PLATFORM_ID);
  @ViewChild('searchInput') inputRef!: ElementRef<HTMLInputElement>;

  onSearch(q: string): void {
    this.searchSvc.search(q);
  }

  close(): void {
    this.searchSvc.close();
  }

  onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.close();
  }
}

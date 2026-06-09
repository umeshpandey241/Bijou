import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterState {
  category: string;
  sortBy: string;
  priceMax: number;
  search: string;
}

@Component({
  selector: 'app-product-filter',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.html',
  styleUrl: './product-filter.scss',
})
export class ProductFilter {
  @Input() categories: string[] = [];
  @Input() totalCount = 0;
  @Output() filterChange = new EventEmitter<FilterState>();

  activeCategory = signal('All');
  sortBy         = signal('featured');
  priceMax       = signal(500);
  searchQuery    = signal('');
  mobileOpen     = signal(false);

  sortOptions = [
    { value: 'featured',   label: 'Featured'      },
    { value: 'price-asc',  label: 'Price: Low–High'},
    { value: 'price-desc', label: 'Price: High–Low'},
    { value: 'newest',     label: 'Newest'         },
    { value: 'rating',     label: 'Top Rated'      },
  ];

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
    this.emit();
  }

  setSort(val: string): void {
    this.sortBy.set(val);
    this.emit();
  }

  setPrice(val: number): void {
    this.priceMax.set(val);
    this.emit();
  }

  setSearch(q: string): void {
    this.searchQuery.set(q);
    this.emit();
  }

  reset(): void {
    this.activeCategory.set('All');
    this.sortBy.set('featured');
    this.priceMax.set(500);
    this.searchQuery.set('');
    this.emit();
  }

  private emit(): void {
    this.filterChange.emit({
      category: this.activeCategory(),
      sortBy:   this.sortBy(),
      priceMax: this.priceMax(),
      search:   this.searchQuery(),
    });
  }
}

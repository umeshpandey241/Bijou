import { Injectable, signal } from '@angular/core';
import { ProductsService } from './products';
import { ProductDetail } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private productsSvc: ProductsService;
  isOpen  = signal(false);
  query   = signal('');
  results = signal<ProductDetail[]>([]);

  constructor(svc: ProductsService) {
    this.productsSvc = svc;
  }

  open():  void { this.isOpen.set(true); }
  close(): void { this.isOpen.set(false); this.query.set(''); this.results.set([]); }

  search(q: string): void {
    this.query.set(q);
    if (!q.trim()) { this.results.set([]); return; }
    const all = this.productsSvc.getAllProductDetails();
    const lower = q.toLowerCase();
    this.results.set(
      all.filter(p =>
        p.name.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower) ||
        p.tags?.some(t => t.toLowerCase().includes(lower))
      )
    );
  }
}

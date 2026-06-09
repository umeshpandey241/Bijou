import { Injectable, signal, computed } from '@angular/core';
import { ProductDetail } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private items = signal<ProductDetail[]>([]);
  wishlistItems = this.items.asReadonly();
  count = computed(() => this.items().length);

  toggle(product: ProductDetail): 'added' | 'removed' {
    const exists = this.items().some(p => p.id === product.id);
    if (exists) {
      this.items.update(l => l.filter(p => p.id !== product.id));
      return 'removed';
    } else {
      this.items.update(l => [...l, product]);
      return 'added';
    }
  }

  isWishlisted(id: number): boolean {
    return this.items().some(p => p.id === id);
  }
}

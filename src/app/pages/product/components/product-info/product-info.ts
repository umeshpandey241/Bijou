import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductDetail } from '../../../../core/models/product.model';

type Tab = 'details' | 'care' | 'shipping';

@Component({
  selector: 'app-product-info',
  imports: [CommonModule],
  templateUrl: './product-info.html',
  styleUrl: './product-info.scss',
})
export class ProductInfo {
  @Input({ required: true }) product!: ProductDetail;

  selectedSize  = signal<string | null>(null);
  selectedColor = signal<string | null>(null);
  quantity      = signal(1);
  addedToCart   = signal(false);
  activeTab     = signal<Tab>('details');

  tabs: { key: Tab; label: string }[] = [
    { key: 'details',  label: 'Details'  },
    { key: 'care',     label: 'Care'     },
    { key: 'shipping', label: 'Shipping' },
  ];

  stars = computed(() => Array(5).fill(0).map((_, i) => i < this.product.rating ? 1 : 0));

  increment(): void { if (this.quantity() < 10) this.quantity.update(v => v + 1); }
  decrement(): void { if (this.quantity() > 1)  this.quantity.update(v => v - 1); }
  setTab(tab: Tab): void { this.activeTab.set(tab); }

  addToCart(): void {
    this.addedToCart.set(true);
    setTimeout(() => this.addedToCart.set(false), 2500);
  }
}

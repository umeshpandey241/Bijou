import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductDetail } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart';
import { WishlistService } from '../../core/services/wishlist';

@Component({
  selector: 'app-quick-view-modal',
  imports: [CommonModule, RouterLink],
  templateUrl: './quick-view-modal.html',
  styleUrl: './quick-view-modal.scss',
})
export class QuickViewModal {
  cartSvc = inject(CartService);
  wishSvc = inject(WishlistService);
  product = signal<ProductDetail | null>(null);
  isOpen = signal(false);
  addedToCart = signal(false);

  open(p: ProductDetail): void {
    this.product.set(p);
    this.isOpen.set(true);
  }
  close(): void {
    this.isOpen.set(false);
  }

  addToCart(): void {
    const p = this.product();
    if (!p) return;
    this.cartSvc.addItem(p);
    this.addedToCart.set(true);
    setTimeout(() => this.addedToCart.set(false), 2000);
  }

  toggleWishlist(): void {
    const p = this.product();
    if (p) this.wishSvc.toggle(p);
  }
}

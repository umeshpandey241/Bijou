import { Component, Input, signal, computed, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../../core/services/cart';
import { WishlistService } from '../../../../core/services/wishlist';
import { ProductDetail } from '../../../../core/models/product.model';
import { WishlistToast } from '../../../../components/wishlist-toast/wishlist-toast';
import { CartDrawer } from '../../../../components/cart-drawer/cart-drawer';

type Tab = 'details' | 'care' | 'shipping';

@Component({
  selector: 'app-product-info',
  imports: [CommonModule, WishlistToast, CartDrawer],
  templateUrl: './product-info.html',
  styleUrl: './product-info.scss',
})
export class ProductInfo {
  @Input({ required: true }) product!: ProductDetail;
  @ViewChild(WishlistToast) wishToast!: WishlistToast;
  @ViewChild(CartDrawer) cartDrawer!: CartDrawer;

  cartSvc = inject(CartService);
  wishSvc = inject(WishlistService);

  selectedSize = signal<string | null>(null);
  selectedColor = signal<string | null>(null);
  quantity = signal(1);
  addedToCart = signal(false);
  activeTab = signal<Tab>('details');

  tabs: { key: Tab; label: string }[] = [
    { key: 'details', label: 'Details' },
    { key: 'care', label: 'Care' },
    { key: 'shipping', label: 'Shipping' },
  ];

  stars = computed(() =>
    Array(5)
      .fill(0)
      .map((_, i) => (i < this.product.rating ? 1 : 0)),
  );
  isWishlisted = computed(() => this.wishSvc.isWishlisted(this.product.id));

  increment(): void {
    if (this.quantity() < 10) this.quantity.update((v) => v + 1);
  }
  decrement(): void {
    if (this.quantity() > 1) this.quantity.update((v) => v - 1);
  }
  setTab(tab: Tab): void {
    this.activeTab.set(tab);
  }

  addToCart(): void {
    this.cartSvc.addItem(
      this.product,
      this.quantity(),
      this.selectedSize() ?? undefined,
      this.selectedColor() ?? undefined,
    );
    this.addedToCart.set(true);
    this.cartDrawer?.open();
    setTimeout(() => this.addedToCart.set(false), 2500);
  }

  toggleWishlist(): void {
    const action = this.wishSvc.toggle(this.product);
    this.wishToast?.show(
      action === 'added'
        ? `${this.product.name} added to wishlist`
        : `${this.product.name} removed`,
    );
  }
}

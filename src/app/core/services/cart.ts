import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/cart.model';
import { ProductDetail } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);

  cartItems   = this.items.asReadonly();
  itemCount   = computed(() => this.items().reduce((s, i) => s + i.quantity, 0));
  totalPrice  = computed(() => this.items().reduce((s, i) => s + i.product.price * i.quantity, 0));

  addItem(product: ProductDetail, qty = 1, size?: string, color?: string): void {
    this.items.update(list => {
      const idx = list.findIndex(i => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color);
      if (idx > -1) {
        const updated = [...list];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + qty };
        return updated;
      }
      return [...list, { product, quantity: qty, selectedSize: size, selectedColor: color }];
    });
  }

  removeItem(productId: number): void {
    this.items.update(l => l.filter(i => i.product.id !== productId));
  }

  updateQty(productId: number, qty: number): void {
    if (qty < 1) { this.removeItem(productId); return; }
    this.items.update(l => l.map(i => i.product.id === productId ? { ...i, quantity: qty } : i));
  }

  clearCart(): void { this.items.set([]); }
}

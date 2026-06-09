import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wishlist-toast',
  imports: [CommonModule],
  templateUrl: './wishlist-toast.html',
  styleUrl: './wishlist-toast.scss',
})
export class WishlistToast {
  message = signal('');
  visible = signal(false);
  private timer: any;

  show(msg: string): void {
    this.message.set(msg);
    this.visible.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.visible.set(false), 2800);
  }
}

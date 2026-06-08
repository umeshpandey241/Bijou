import { Component, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-gallery',
  imports: [CommonModule],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.scss',
})
export class ProductGallery implements OnInit {
  @Input() images: string[] = [];
  @Input() productName = '';

  activeIndex = signal(0);
  isZoomed = signal(false);

  ngOnInit(): void {}

  selectImage(i: number): void { this.activeIndex.set(i); }
  prev(): void { this.activeIndex.update(v => (v - 1 + this.images.length) % this.images.length); }
  next(): void { this.activeIndex.update(v => (v + 1) % this.images.length); }
  toggleZoom(): void { this.isZoomed.update(v => !v); }
}

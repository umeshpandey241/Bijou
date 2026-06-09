import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductDetail } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-grid',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.scss',
})
export class ProductGrid {
  @Input() products: ProductDetail[] = [];
  @Input() viewMode: 'grid' | 'list' = 'grid';
  @Output() quickView  = new EventEmitter<ProductDetail>();
  @Output() addCart    = new EventEmitter<ProductDetail>();
  @Output() toggleWish = new EventEmitter<ProductDetail>();
  @Input() wishlistIds: number[] = [];

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }
}

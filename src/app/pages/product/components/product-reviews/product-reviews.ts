import { Component, Input, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../../../core/services/products';
import { ProductReview } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-reviews',
  imports: [CommonModule],
  templateUrl: './product-reviews.html',
  styleUrl: './product-reviews.scss',
})
export class ProductReviews implements OnInit {
  @Input({ required: true }) productId!: number;
  @Input() avgRating = 0;
  @Input() reviewCount = 0;

  private svc = inject(ProductsService);
  reviews = signal<ProductReview[]>([]);
  stars = computed(() => Array(5).fill(0).map((_, i) => i < Math.round(this.avgRating) ? 1 : 0));

  ngOnInit(): void {
    this.svc.getProductReviews(this.productId).subscribe(d => this.reviews.set(d));
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }
}

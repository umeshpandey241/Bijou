import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../../core/services/products';
import { ProductDetail } from '../../../../core/models/product.model';

@Component({
  selector: 'app-related-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './related-products.html',
  styleUrl: './related-products.scss',
})
export class RelatedProducts implements OnInit {
  @Input({ required: true }) currentProductId!: number;
  @Input() category = '';

  private svc = inject(ProductsService);
  related = signal<ProductDetail[]>([]);

  ngOnInit(): void {
    const all = this.svc.getAllProductDetails();
    this.related.set(all.filter(p => p.id !== this.currentProductId).slice(0, 4));
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }
}

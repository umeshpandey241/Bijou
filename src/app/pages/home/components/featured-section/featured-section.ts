import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../../core/services/products';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-featured-section',
  imports: [CommonModule, RouterLink],
  templateUrl: './featured-section.html',
  styleUrl: './featured-section.scss',
})
export class FeaturedSection implements OnInit {
  private productsService = inject(ProductsService);
  products = signal<Product[]>([]);

  ngOnInit(): void {
    this.productsService.getFeaturedProducts().subscribe(data => this.products.set(data));
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }

  getSlug(name: string): string {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }
}

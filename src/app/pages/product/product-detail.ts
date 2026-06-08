import { Component, OnInit, inject, signal, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products';
import { ProductDetail } from '../../core/models/product.model';
import { switchMap } from 'rxjs/operators';
import { ProductGallery } from './components/product-gallery/product-gallery';
import { ProductInfo } from './components/product-info/product-info';
import { ProductReviews } from './components/product-reviews/product-reviews';
import { RelatedProducts } from './components/related-products/related-products';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink, ProductGallery, ProductInfo, ProductReviews, RelatedProducts],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private svc = inject(ProductsService);

  product = signal<ProductDetail | null>(null);
  isLoading = signal(true);
  notFound = signal(false);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const slug = params.get('slug') ?? '';
          return this.svc.getProductBySlug(slug);
        }),
      )
      .subscribe((product) => {
        this.isLoading.set(false);
        if (product) {
          this.product.set(product);
        } else {
          this.notFound.set(true);
        }
      });
  }
}

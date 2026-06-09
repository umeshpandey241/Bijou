import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetailPage implements OnInit {
  product: any = null;
  isLoading = true;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductsService,
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (slug) {
      this.productService.getProductBySlug(slug).subscribe({
        next: (data) => {
          this.isLoading = false;

          if (data) {
            this.product = data;
          } else {
            this.notFound = true;
          }
        },
        error: (err) => {
          this.isLoading = false;
          this.notFound = true;
          console.error(err);
        },
      });
    }
  }
}

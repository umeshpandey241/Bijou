import { Component, OnInit, inject, signal, computed, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products';
import { CartService } from '../../core/services/cart';
import { WishlistService } from '../../core/services/wishlist';
import { ProductDetail } from '../../core/models/product.model';
import { ProductFilter, FilterState } from './components/product-filter/product-filter';
import { ProductGrid } from './components/product-grid/product-grid';
import { QuickViewModal } from '../../components/quick-view-modal/quick-view-modal';
import { WishlistToast } from '../../components/wishlist-toast/wishlist-toast';

@Component({
  selector: 'app-collections',
  imports: [CommonModule, ProductFilter, ProductGrid, QuickViewModal, WishlistToast],
  templateUrl: './collections.html',
  styleUrl: './collections.scss',
})
export class Collections implements OnInit {
  private route = inject(ActivatedRoute);
  private productSvc = inject(ProductsService);
  cartSvc = inject(CartService);
  wishSvc = inject(WishlistService);

  @ViewChild(QuickViewModal) quickViewModal!: QuickViewModal;
  @ViewChild(WishlistToast) wishToast!: WishlistToast;

  allProducts = signal<ProductDetail[]>([]);
  filtered = signal<ProductDetail[]>([]);
  viewMode = signal<'grid' | 'list'>('grid');
  activeFilter = signal<FilterState>({
    category: 'All',
    sortBy: 'featured',
    priceMax: 500,
    search: '',
  });

  categories = computed(() => [...new Set(this.allProducts().map((p) => p.category))]);
  wishlistIds = computed(() => this.wishSvc.wishlistItems().map((p) => p.id));

  ngOnInit(): void {
    const all = this.productSvc.getAllProductDetails();
    this.allProducts.set(all);
    this.filtered.set(all);

    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        const cat = params['category'];
        const state: FilterState = { ...this.activeFilter(), category: cat };
        this.activeFilter.set(state);
        this.applyFilter(state);
      }
    });
  }

  applyFilter(f: FilterState): void {
    this.activeFilter.set(f);
    let result = [...this.allProducts()];

    if (f.category !== 'All') {
      result = result.filter((p) => p.category === f.category);
    }
    if (f.search) {
      const q = f.search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
      );
    }
    result = result.filter((p) => p.price <= f.priceMax);

    switch (f.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    this.filtered.set(result);
  }

  openQuickView(p: ProductDetail): void {
    this.quickViewModal?.open(p);
  }

  onAddCart(p: ProductDetail): void {
    this.cartSvc.addItem(p);
  }

  onToggleWish(p: ProductDetail): void {
    const action = this.wishSvc.toggle(p);
    this.wishToast?.show(
      action === 'added' ? `${p.name} added to wishlist` : `${p.name} removed from wishlist`,
    );
  }
}

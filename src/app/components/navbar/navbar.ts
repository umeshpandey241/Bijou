import {
  Component,
  OnInit,
  HostListener,
  inject,
  PLATFORM_ID,
  signal,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartDrawer } from '../cart-drawer/cart-drawer';
import { SearchOverlay } from '../search-overlay/search-overlay';
import { NavigationService } from '../../core/services/navigation';
import { CartService } from '../../core/services/cart';
import { WishlistService } from '../../core/services/wishlist';
import { SearchService } from '../../core/services/search';
import { NavItem } from '../../core/models/nav-item.model';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive, CartDrawer, SearchOverlay],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  private navSvc = inject(NavigationService);
  private platformId = inject(PLATFORM_ID);
  cartSvc = inject(CartService);
  wishSvc = inject(WishlistService);
  searchSvc = inject(SearchService);

  @ViewChild(CartDrawer) cartDrawer!: CartDrawer;

  navItems = signal<NavItem[]>([]);
  isScrolled = signal(false);

  ngOnInit(): void {
    this.navItems.set(this.navSvc.getNavItems());
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) this.isScrolled.set(window.scrollY > 50);
  }

  openCart(): void {
    this.cartDrawer?.open();
  }
  openSearch(): void {
    this.searchSvc.open();
  }
}

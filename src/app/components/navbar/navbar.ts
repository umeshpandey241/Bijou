import { Component, OnInit, HostListener, inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationService } from '../../services/navigation';
import { NavItem } from '../../models/nav-item.model';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  private navigationService = inject(NavigationService);
  private platformId = inject(PLATFORM_ID);

  navItems: NavItem[] = [];
  isScrolled = signal(false);
  cartCount = signal(0);

  ngOnInit(): void {
    this.navItems = this.navigationService.getNavItems();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 50);
    }
  }
}

import { Component, OnInit, AfterViewInit, inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../../core/services/products';
import { CarouselSlide } from '../../../../core/models/carousel-slide.model';

@Component({
  selector: 'app-hero-carousel',
  imports: [CommonModule, RouterLink],
  templateUrl: './hero-carousel.html',
  styleUrl: './hero-carousel.scss',
})
export class HeroCarousel implements OnInit, AfterViewInit {
  private productsService = inject(ProductsService);
  private platformId      = inject(PLATFORM_ID);

  slides       = signal<CarouselSlide[]>([]);
  activeIndex  = signal(0);

  ngOnInit(): void {
    this.productsService.getCarouselSlides().subscribe(data => this.slides.set(data));
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      import('bootstrap').then(bs => {
        const el = document.getElementById('heroCarousel');
        if (el) {
          new bs.Carousel(el, { interval: 5000, ride: 'carousel' });
          el.addEventListener('slide.bs.carousel', (e: any) => this.activeIndex.set(e.to));
        }
      });
    }
  }
}

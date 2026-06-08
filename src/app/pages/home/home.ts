import { Component } from '@angular/core';
import { HeroCarousel } from './components/hero-carousel/hero-carousel';
import { CollectionsGrid } from './components/collections-grid/collections-grid';
import { FeaturedSection } from './components/featured-section/featured-section';

@Component({
  selector: 'app-home',
  imports: [HeroCarousel, CollectionsGrid, FeaturedSection],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}

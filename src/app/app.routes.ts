import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Bijou — Minimal Gold Collection',
  },
  {
    path: 'collections',
    loadComponent: () => import('./pages/collections/collections').then((m) => m.Collections),
    title: 'Collections — Bijou',
  },
  {
    path: 'products/:slug',
    loadComponent: () => import('./pages/product/product-detail').then((m) => m.ProductDetailPage),
    title: 'Product — Bijou',
  },
  {
    path: 'locations',
    loadComponent: () => import('./pages/locations/locations').then((m) => m.Locations),
    title: 'Locations — Bijou',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'About Us — Bijou',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
    title: 'Contact — Bijou',
  },
  { path: '**', redirectTo: '' },
];

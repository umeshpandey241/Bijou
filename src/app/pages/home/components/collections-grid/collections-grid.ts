import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../../core/services/products';
import { Collection } from '../../../../core/models/collection.model';

@Component({
  selector: 'app-collections-grid',
  imports: [CommonModule, RouterLink],
  templateUrl: './collections-grid.html',
  styleUrl: './collections-grid.scss',
})
export class CollectionsGrid implements OnInit {
  private productsService = inject(ProductsService);
  collections = signal<Collection[]>([]);

  ngOnInit(): void {
    this.productsService.getCollections().subscribe(data => this.collections.set(data));
  }
}

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreLocation } from '../../../../core/models/contact.model';

@Component({
  selector: 'app-store-card',
  imports: [CommonModule],
  templateUrl: './store-card.html',
  styleUrl: './store-card.scss',
})
export class StoreCard {
  @Input({ required: true }) store!: StoreLocation;
  expanded = false;
}

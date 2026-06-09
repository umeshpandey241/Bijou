import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ContactService } from '../../core/services/contact';
import { StoreLocation } from '../../core/models/contact.model';
import { StoreCard } from './components/store-card/store-card';

interface Faq {
  q: string;
  a: string;
  open: boolean;
}

@Component({
  selector: 'app-locations',
  imports: [CommonModule, RouterLink, StoreCard],
  templateUrl: './locations.html',
  styleUrl: './locations.scss',
})
export class Locations implements OnInit {
  private contactSvc = inject(ContactService);
  stores = signal<StoreLocation[]>([]);

  faqs = signal<Faq[]>([
    {
      q: 'Do I need an appointment to visit?',
      a: 'No appointment necessary — walk-ins are always welcome. For private styling sessions or custom order consultations, booking ahead is recommended.',
      open: false,
    },
    {
      q: 'Can I return or exchange in-store?',
      a: 'Yes, all online purchases can be returned or exchanged at any Bijou store within 30 days with proof of purchase.',
      open: false,
    },
    {
      q: 'Do you offer ring sizing at the stores?',
      a: 'All three locations offer complimentary ring sizing. We can also resize most rings while you wait, subject to availability.',
      open: false,
    },
    {
      q: 'Is parking available near the stores?',
      a: 'Each location page links to Google Maps with directions and nearby parking information. Our SoHo location has validated parking nearby.',
      open: false,
    },
  ]);

  ngOnInit(): void {
    this.contactSvc.getStoreLocations().subscribe((d) => this.stores.set(d));
  }

  toggleFaq(i: number): void {
    this.faqs.update((list) =>
      list.map((f, idx) => (idx === i ? { ...f, open: !f.open } : { ...f, open: false })),
    );
  }
}

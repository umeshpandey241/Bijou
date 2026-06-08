import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ContactForm, StoreLocation } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {

  getStoreLocations(): Observable<StoreLocation[]> {
    return of([
      {
        id: 1,
        city: 'New York',
        address: '142 Spring Street, SoHo, NY 10012',
        phone: '+1 (212) 555-0192',
        email: 'newyork@bijou.com',
        hours: ['Mon – Sat: 10am – 7pm', 'Sunday: 12pm – 6pm'],
        mapUrl: 'https://maps.google.com/?q=142+Spring+Street+New+York',
      },
      {
        id: 2,
        city: 'London',
        address: '28 Marylebone High St, London W1U 4PL',
        phone: '+44 20 7946 0321',
        email: 'london@bijou.com',
        hours: ['Mon – Sat: 10am – 6pm', 'Sunday: 11am – 5pm'],
        mapUrl: 'https://maps.google.com/?q=28+Marylebone+High+Street+London',
      },
      {
        id: 3,
        city: 'Paris',
        address: '9 Rue du Faubourg Saint-Honoré, 75008 Paris',
        phone: '+33 1 42 65 00 11',
        email: 'paris@bijou.com',
        hours: ['Mon – Sat: 10am – 7pm', 'Sunday: Closed'],
        mapUrl: 'https://maps.google.com/?q=9+Rue+du+Faubourg+Saint-Honoré+Paris',
      },
    ]);
  }

  submitContactForm(form: ContactForm): Observable<{ success: boolean; message: string }> {
    // Simulates an API call with a short delay
    return of({ success: true, message: 'Thank you! We\'ll be in touch within 24 hours.' }).pipe(delay(1200));
  }
}

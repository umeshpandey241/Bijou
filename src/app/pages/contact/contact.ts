import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../core/services/contact';
import { ContactForm, StoreLocation } from '../../core/models/contact.model';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  private contactService = inject(ContactService);

  locations = signal<StoreLocation[]>([]);
  submitting = signal(false);
  submitted = signal(false);
  error = signal('');

  form: ContactForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };

  subjects = [
    'General Enquiry',
    'Order Status',
    'Returns & Exchanges',
    'Product Question',
    'Custom Order',
    'Press & Partnerships',
  ];

  ngOnInit(): void {
    this.contactService.getStoreLocations().subscribe((d) => this.locations.set(d));
  }

  onSubmit(): void {
    if (!this.form.firstName || !this.form.email || !this.form.message) {
      this.error.set('Please fill in all required fields.');
      return;
    }
    this.error.set('');
    this.submitting.set(true);
    this.contactService.submitContactForm(this.form).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
        this.form = { firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' };
      },
      error: () => {
        this.submitting.set(false);
        this.error.set('Something went wrong. Please try again.');
      },
    });
  }
}

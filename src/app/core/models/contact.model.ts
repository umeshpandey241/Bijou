export interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface StoreLocation {
  id: number;
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string[];
  mapUrl: string;
}

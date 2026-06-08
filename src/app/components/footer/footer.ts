import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear = signal(new Date().getFullYear());

  footerLinks = [
    {
      heading: 'Shop',
      links: [
        { label: 'New Arrivals',    route: '/collections/new'    },
        { label: 'Gold Collection', route: '/collections/gold'   },
        { label: 'Silver Series',   route: '/collections/silver' },
        { label: 'Gemstones',       route: '/collections/gems'   },
      ],
    },
    {
      heading: 'Help',
      links: [
        { label: 'FAQ',               route: '/faq'      },
        { label: 'Shipping & Returns',route: '/shipping' },
        { label: 'Care Instructions', route: '/care'     },
        { label: 'Size Guide',        route: '/size'     },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About Us',  route: '/about'     },
        { label: 'Our Story', route: '/story'     },
        { label: 'Locations', route: '/locations' },
        { label: 'Contact',   route: '/contact'   },
      ],
    },
  ];
}

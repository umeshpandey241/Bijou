import { Injectable } from '@angular/core';
import { NavItem } from '../models/nav-item.model';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  getNavItems(): NavItem[] {
    return [
      { label: 'Home',        route: '/',            isActive: true },
      { label: 'Collections', route: '/collections'               },
      { label: 'Locations',   route: '/locations'                 },
      { label: 'About',       route: '/about'                     },
      { label: 'Contact',     route: '/contact'                   },
    ];
  }
}

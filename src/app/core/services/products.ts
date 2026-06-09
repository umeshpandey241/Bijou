import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product, ProductDetail, ProductReview } from '../models/product.model';
import { CarouselSlide } from '../models/carousel-slide.model';
import { Collection } from '../models/collection.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  getCarouselSlides(): Observable<CarouselSlide[]> {
    return of([
      {
        id: 1,
        title: 'The New Minimal',
        subtitle: 'GOLD COLLECTION',
        description: 'Delicate pieces crafted for the modern woman',
        buttonText: 'Shop Collection',
        buttonLink: '/collections/gold',
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&q=80',
        overlayPosition: 'center',
      },
      {
        id: 2,
        title: 'Timeless Elegance',
        subtitle: 'SILVER SERIES',
        description: 'Sterling silver pieces that transcend seasons',
        buttonText: 'Explore Now',
        buttonLink: '/collections/silver',
        imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&q=80',
        overlayPosition: 'center',
      },
      {
        id: 3,
        title: 'Precious Stones',
        subtitle: 'GEM COLLECTION',
        description: "Nature's finest gems, masterfully set",
        buttonText: 'Discover More',
        buttonLink: '/collections/gems',
        imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1400&q=80',
        overlayPosition: 'center',
      },
    ]);
  }

  getCollections(): Observable<Collection[]> {
    return of([
      {
        id: 1,
        name: 'Gold Collection',
        description: 'Refined gold pieces for every occasion',
        imageUrl: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700&q=80',
        itemCount: 24,
        slug: 'gold',
      },
      {
        id: 2,
        name: 'Silver Essentials',
        description: 'Minimalist silver for the modern aesthetic',
        imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
        itemCount: 18,
        slug: 'silver',
      },
      {
        id: 3,
        name: 'Gemstone Series',
        description: 'Vibrant stones set in precious metals',
        imageUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80',
        itemCount: 15,
        slug: 'gems',
      },
    ]);
  }

  getFeaturedProducts(): Observable<Product[]> {
    return of([
      {
        id: 1,
        name: 'Minimal Gold Necklace',
        price: 129,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
        category: 'Necklaces',
        badge: 'New',
        isNew: true,
        rating: 5,
        reviewCount: 24,
      },
      {
        id: 2,
        name: 'Diamond Stud Earrings',
        price: 249,
        originalPrice: 320,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80',
        category: 'Earrings',
        badge: 'Sale',
        isSale: true,
        rating: 4,
        reviewCount: 38,
      },
      {
        id: 3,
        name: 'Twisted Gold Ring',
        price: 89,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80',
        category: 'Rings',
        rating: 5,
        reviewCount: 17,
      },
      {
        id: 4,
        name: 'Pearl Drop Bracelet',
        price: 175,
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
        category: 'Bracelets',
        badge: 'New',
        isNew: true,
        rating: 4,
        reviewCount: 9,
      },
    ]);
  }

  getAllProductDetails(): ProductDetail[] {
    return [
      {
        id: 1,
        slug: 'minimal-gold-necklace',
        name: 'Minimal Gold Necklace',
        price: 129,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
          'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&q=80',
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
        ],
        category: 'Necklaces',
        badge: 'New',
        isNew: true,
        rating: 5,
        reviewCount: 24,
        sku: 'BJU-NK-001',
        description:
          'A delicate bar necklace crafted in 18k gold vermeil. Minimalist in design, maximal in elegance — perfect layered or worn alone for everyday refinement.',
        material: '18k Gold Vermeil over Sterling Silver',
        dimensions: 'Chain length: 16" + 2" extender. Bar: 25mm × 2mm',
        weight: '3.2g',
        features: [
          'Hypoallergenic',
          'Tarnish-resistant',
          'Adjustable chain',
          'Lobster clasp closure',
        ],
        careInstructions: [
          'Store in the provided pouch',
          'Avoid contact with perfume and water',
          'Clean gently with a soft cloth',
          'Remove before swimming or exercising',
        ],
        inStock: true,
        stockCount: 14,
        tags: ['gold', 'necklace', 'minimal', 'everyday'],
        colors: [
          { name: 'Gold', hex: '#D4AF37' },
          { name: 'Rose Gold', hex: '#B76E79' },
        ],
      },
      {
        id: 2,
        slug: 'diamond-stud-earrings',
        name: 'Diamond Stud Earrings',
        price: 249,
        originalPrice: 320,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
          'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=80',
          'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
        ],
        category: 'Earrings',
        badge: 'Sale',
        isSale: true,
        rating: 4,
        reviewCount: 38,
        sku: 'BJU-ER-002',
        description:
          'Timeless diamond studs set in a classic four-prong setting. Each stone is hand-selected for exceptional clarity and brilliance, making these a wardrobe staple for life.',
        material: '14k White Gold with VS1 Diamonds',
        dimensions: '4mm diameter, 0.25ct total weight',
        weight: '1.8g per pair',
        features: [
          'Conflict-free diamonds',
          'VS1 clarity, G-H color',
          'Secure butterfly backs',
          'Certificate of authenticity',
        ],
        careInstructions: [
          'Professional clean annually',
          'Store separately to prevent scratching',
          'Remove before sleeping',
          'Inspect prongs every 6 months',
        ],
        inStock: true,
        stockCount: 6,
        tags: ['diamonds', 'earrings', 'white gold', 'studs'],
      },
      {
        id: 3,
        slug: 'twisted-gold-ring',
        name: 'Twisted Gold Ring',
        price: 89,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
        ],
        category: 'Rings',
        rating: 5,
        reviewCount: 17,
        sku: 'BJU-RG-003',
        description:
          'A modern twist on the classic band. Interwoven gold strands create a tactile, sculptural piece that catches the light beautifully. Stack it or wear alone.',
        material: '18k Gold Vermeil over Sterling Silver',
        dimensions: 'Band width: 3mm',
        weight: '2.5g',
        sizes: ['5', '6', '7', '8', '9'],
        features: ['Stackable design', 'Comfort-fit interior', 'Nickel-free', 'Resize available'],
        careInstructions: [
          'Polish with jewelry cloth',
          'Store flat or on ring holder',
          'Avoid harsh chemicals',
          'Keep away from chlorine',
        ],
        inStock: true,
        stockCount: 21,
        tags: ['gold', 'ring', 'stackable', 'twisted'],
        colors: [
          { name: 'Gold', hex: '#D4AF37' },
          { name: 'Silver', hex: '#C0C0C0' },
        ],
      },
      {
        id: 4,
        slug: 'pearl-drop-bracelet',
        name: 'Pearl Drop Bracelet',
        price: 175,
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
          'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&q=80',
        ],
        category: 'Bracelets',
        badge: 'New',
        isNew: true,
        rating: 4,
        reviewCount: 9,
        sku: 'BJU-BR-004',
        description:
          'Freshwater pearls suspended from a delicate gold chain. Each pearl is individually knotted, ensuring both beauty and durability in this heirloom-quality bracelet.',
        material: 'Freshwater Pearls, 14k Gold-Filled Chain',
        dimensions: '7" length + 1" extender. Pearl size: 5-6mm',
        weight: '4.1g',
        features: [
          'Natural freshwater pearls',
          'Individually knotted',
          'Gold-filled (not plated)',
          'Spring ring clasp',
        ],
        careInstructions: [
          'Wipe pearls with damp cloth after wear',
          'Last on, first off rule',
          'Store in soft pouch',
          'Re-string every 3-5 years',
        ],
        inStock: true,
        stockCount: 8,
        tags: ['pearls', 'bracelet', 'gold', 'classic'],
      },
    ];
  }

  getProductBySlug(slug: string): Observable<ProductDetail | undefined> {
    return of(this.getAllProductDetails().find((p) => p.slug === slug));
  }

  getProductReviews(productId: number): Observable<ProductReview[]> {
    const reviews: ProductReview[] = [
      {
        id: 1,
        author: 'Sophia M.',
        avatar: 'https://i.pravatar.cc/48?img=47',
        rating: 5,
        date: 'March 12, 2025',
        title: 'Absolutely stunning piece',
        body: 'I bought this as a treat for myself and could not be happier. The quality is exceptional — it looks far more expensive than it is. Received so many compliments.',
        verified: true,
      },
      {
        id: 2,
        author: 'Priya R.',
        avatar: 'https://i.pravatar.cc/48?img=45',
        rating: 5,
        date: 'February 3, 2025',
        title: 'Perfect gift',
        body: "Bought this for my sister's birthday. The packaging was beautiful and the piece itself is elegant and understated. She absolutely loves it.",
        verified: true,
      },
      {
        id: 3,
        author: 'Emma L.',
        avatar: 'https://i.pravatar.cc/48?img=49',
        rating: 4,
        date: 'January 20, 2025',
        title: 'Great quality, fast shipping',
        body: 'Really pleased with this purchase. The craftsmanship is very good and it arrived beautifully packaged. Took off one star only because the chain is slightly shorter than expected.',
        verified: true,
      },
    ];
    return of(reviews);
  }
}

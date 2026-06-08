export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  isNew?: boolean;
  isSale?: boolean;
  rating: number;
  reviewCount: number;
}

export interface ProductDetail extends Product {
  slug: string;
  description: string;
  material: string;
  dimensions: string;
  weight: string;
  images: string[];
  sizes?: string[];
  colors?: ProductColor[];
  features: string[];
  careInstructions: string[];
  inStock: boolean;
  stockCount: number;
  sku: string;
  tags: string[];
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

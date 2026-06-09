import { ProductDetail } from './product.model';

export interface CartItem {
  product: ProductDetail;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

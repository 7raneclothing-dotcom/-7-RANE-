export type CategoryFilter = 'all' | 'new' | 'best' | 'tees';

export type GarmentSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductSwatch {
  name: string;
  hex: string;
  bordered?: boolean;
}

export interface Product {
  id: string;
  name: string;
  fullName: string;
  price: number;
  gsm: number;
  primaryColor: string;
  badge: 'NEW DROP' | 'BEST SELLER';
  categories: CategoryFilter[];
  image: string;
  alt: string;
  description: string;
  fabricSpec: string;
  fitNotes: string;
  swatches: ProductSwatch[];
  sizes: GarmentSize[];
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  color: string;
  size: GarmentSize;
  qty: number;
  img: string;
}

export interface QualityPillar {
  roman: string;
  filledCircles: number;
  title: string;
  description: string;
}

export interface LookbookPost {
  id: string;
  image: string;
  alt: string;
  handle: string;
  caption: string;
  featuredProductId: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: 'Confirmed — Preparing Shipment' | 'In Transit' | 'Delivered';
  paymentMethod: 'COD' | 'Card';
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

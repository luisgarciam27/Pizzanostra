export type ProductCategory = 'promos' | 'combos' | 'pizzas';

export type PizzaSize = 'familiar' | 'mediana';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  tag?: string;
  priceFamiliar?: number;
  priceMediana?: number;
  fixedPrice?: number;
  isPromo4x4?: boolean;
  isCombo?: boolean;
  isPromoShowcase?: boolean;
  includesDrink?: string;
  accentColor?: string;
  imagePosition?: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
  imagePosition?: string;
  productId?: string;
  targetTab?: 'inicio' | 'menu' | 'promos' | 'canasta';
  filterCategory?: string;
}

export interface CartItem {
  cartId: string;
  productId: string;
  name: string;
  image: string;
  category: ProductCategory;
  size?: PizzaSize;
  unitPrice: number;
  quantity: number;
  note?: string;
  selectedFlavors?: string[];
}

export type PaymentMethod = 'Yape' | 'Efectivo';

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
  reference: string;
  district: string;
  mapsLink: string;
  paymentMethod: PaymentMethod;
}

export interface FlyingPizzaState {
  id: number;
  image: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

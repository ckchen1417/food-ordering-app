export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  popular?: boolean;
  vegetarian?: boolean;
}

export type Category = 'starter' | 'main' | 'side' | 'beverage';

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface OrderDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  details: OrderDetails;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered';
  createdAt: Date;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  starter: 'Starters',
  main: 'Main Courses',
  side: 'Side Dishes',
  beverage: 'Beverages',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  starter: '🥗',
  main: '🍽️',
  side: '🍟',
  beverage: '🥤',
};
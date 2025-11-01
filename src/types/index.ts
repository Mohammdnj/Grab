export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  restaurant: Restaurant;
  videoUrl: string;
  thumbnailUrl: string;
  likes: number;
}

export interface CartItem {
  foodItem: FoodItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  deliveryAddress: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered';
}

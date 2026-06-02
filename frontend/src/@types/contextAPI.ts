
export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image_url: string;
  stock?: number;
};
export type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  updateQty: (id: string, qty: number) => void;
  totalPrice: number;
};
 
export type OrderItem = {
  order_item_id: string;
  name: string;
  price: string;
  quantity: number;
  image_url: string;
};
 
export type Order = {
  order_id: string;
  total_amount: string;
  status: string;
  created_at: string;
  items: OrderItem[];
};
 
export type OrdersResponse = {
  order: Order[];
};
 
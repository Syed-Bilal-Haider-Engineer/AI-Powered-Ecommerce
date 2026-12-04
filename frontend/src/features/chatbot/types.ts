export type ChatRole = "user" | "assistant";

export interface ProductSuggestion {
  id: string;
  name: string;
  price: number;
  currency: string;
  imageUrl: string;
  href: string;
  stock?: number;
}

export type CartActionName = "add" | "update" | "remove" | "clear";
export type CartActionStatus = "pending" | "approved" | "rejected";

export interface PendingCartAction {
  id: string;
  action: CartActionName;
  status: CartActionStatus;
  summary: string;
  productId: string | null;
  name: string | null;
  qty: number;
  price: number | null;
  currency: "€";
  imageUrl: string | null;
  stock: number | null;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  products?: ProductSuggestion[];
  pendingAction?: PendingCartAction | null;
}

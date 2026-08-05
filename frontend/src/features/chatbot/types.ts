export type ChatRole = "user" | "assistant";

export interface ProductSuggestion {
  id: string;
  name: string;
  price: number;
  currency: string;
  imageUrl: string;
  href: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  products?: ProductSuggestion[];
}

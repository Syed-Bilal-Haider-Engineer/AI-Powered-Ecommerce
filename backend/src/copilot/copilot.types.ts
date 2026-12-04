export type CartActionName = 'add' | 'update' | 'remove' | 'clear';

export type CartActionStatus = 'pending' | 'approved' | 'rejected';

export type CatalogueProduct = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string | null;
};

export type ProductCard = {
  id: string;
  name: string;
  price: number;
  currency: '€';
  imageUrl: string;
  href: string;
  stock: number;
};

export type PendingCartAction = {
  id: string;
  action: CartActionName;
  status: CartActionStatus;
  summary: string;
  productId: string | null;
  name: string | null;
  qty: number;
  price: number | null;
  currency: '€';
  imageUrl: string | null;
  stock: number | null;
};

export type CopilotMessageDto = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  products: ProductCard[];
  pendingAction: PendingCartAction | null;
};

export type CartMutationItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image_url: string;
  stock: number;
};

export type CartMutation = {
  operation: CartActionName;
  item: CartMutationItem | null;
};

export const FALLBACK_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1517705008128-361805f42e86';

export const toProductCard = (product: CatalogueProduct): ProductCard => ({
  id: String(product.id),
  name: product.name,
  price: product.price,
  currency: '€',
  imageUrl: product.imageUrl || FALLBACK_PRODUCT_IMAGE,
  href: `/products/${product.id}`,
  stock: product.stock,
});

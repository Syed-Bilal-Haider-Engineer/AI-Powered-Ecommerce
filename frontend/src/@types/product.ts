export type Product = {
  id:string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url?: string;
  compact?: boolean;
};

export type ProductsResponse = {
  products: Product[];
};

export type ProductResponse = {
  product: Product;
};
 
export type ProductFormData = Omit<Product, "id">;
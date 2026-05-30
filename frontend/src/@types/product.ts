export type Product = {
  id:string;
  name: string;
  description: string;
  price: string;
  stock: number;
  image_url: string;
  compact?: boolean;
};

export type ProductsResponse = {
  products: Product[];
};

export type ProductResponse = {
  product: Product;
};
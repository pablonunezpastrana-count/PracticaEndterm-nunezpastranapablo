export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://dummyjson.com').replace(/\/$/, '');

export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  description: string;
  thumbnail: string;
  images: string[];
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type EditableFields = Pick<Product, 'title' | 'price' | 'stock' | 'description'>;

const priceFormat = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
});

export function formatPrice(price: number) {
  return priceFormat.format(price);
}

export function formatCategory(category: string) {
  return category.replaceAll('-', ' ');
}

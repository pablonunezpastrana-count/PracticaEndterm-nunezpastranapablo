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

export async function changeProduct(id: number, token: string, method: 'PUT' | 'DELETE', fields?: EditableFields) {
  const headers = new Headers({ Authorization: `Bearer ${token}` });

  if (fields) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_URL}/products/${id}`, {
    method,
    headers,
    body: fields ? JSON.stringify(fields) : undefined,
  });

  if (!response.ok) {
    throw new Error('No se pudo cambiar el producto.');
  }

  return (await response.json()) as Product;
}

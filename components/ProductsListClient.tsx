'use client';

import { useContext, useEffect, useMemo, useState } from 'react';
import { API_URL, changeProduct } from '../lib/products';
import type { Product, ProductsResponse } from '../lib/products';
import { AuthContext } from './AuthContext';
import ProductCard from './ProductCard';
import { ProductChangesContext } from './ProductChangesContext';
import ProductFilters from './ProductFilters';
import type { Filters } from './ProductFilters';

const emptyFilters: Filters = { search: '', category: '', minPrice: '', maxPrice: '' };

export default function ProductsListClient({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [categories, setCategories] = useState(() => [...new Set(initialProducts.map((product) => product.category))].sort());
  const [filters, setFilters] = useState(emptyFilters);
  const [filtersChanged, setFiltersChanged] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState('');

  const { state } = useContext(AuthContext);
  const { changes, setProductChange } = useContext(ProductChangesContext);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const response = await fetch(`${API_URL}/products/category-list`, { signal: controller.signal });
        if (!response.ok) return;

        const list: string[] = await response.json();
        if (!controller.signal.aborted) setCategories(list.sort());
      } catch {
        // Si falla, el selector conserva las categorías de la carga inicial.
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!filtersChanged) return;

    const controller = new AbortController();
    const hasFilters = filters.search.trim() || filters.category || filters.minPrice || filters.maxPrice;
    const limit = hasFilters ? 0 : 30;

    async function loadProducts() {
      try {
        const response = await fetch(`${API_URL}/products?limit=${limit}`, { signal: controller.signal });
        if (!response.ok) throw new Error('No se pudieron cargar los productos.');

        const data: ProductsResponse = await response.json();
        if (!controller.signal.aborted) setProducts(data.products);
      } catch {
        if (!controller.signal.aborted) setError('No se han podido actualizar los productos.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    // Espera un poco para no pedir datos por cada letra que se escribe.
    const timer = window.setTimeout(loadProducts, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [filters, filtersChanged]);

  const filteredProducts = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    const minPrice = filters.minPrice === '' ? 0 : Number(filters.minPrice);
    const maxPrice = filters.maxPrice === '' ? Infinity : Number(filters.maxPrice);
    const matches: Product[] = [];

    for (const original of products) {
      const change = changes[original.id];
      if (change === null) continue;

      const product = change ?? original;
      if (filters.category && product.category !== filters.category) continue;
      if (product.price < minPrice || product.price > maxPrice) continue;
      if (!product.title.toLowerCase().includes(search)) continue;

      matches.push(product);
    }

    return matches;
  }, [products, filters, changes]);

  function applyFilters(nextFilters: Filters) {
    setFilters(nextFilters);
    setFiltersChanged(true);
    setLoading(true);
    setError('');
  }

  async function deleteFromList(product: Product) {
    if (!state.token || !window.confirm(`¿Eliminar ${product.title}?`)) return;

    setDeletingId(product.id);
    setDeleteError('');

    try {
      await changeProduct(product.id, state.token, 'DELETE');
      setProductChange(product.id, null);
    } catch {
      setDeleteError('No se ha podido eliminar el producto.');
    } finally {
      setDeletingId(null);
    }
  }

  const count = filteredProducts.length;
  const productLabel = count === 1 ? 'producto' : 'productos';
  const resultsText = loading ? 'Actualizando productos…' : `${count} ${productLabel}`;

  return (
    <>
      <ProductFilters
        filters={filters}
        categories={categories}
        onChange={applyFilters}
        onClear={() => applyFilters({ ...emptyFilters })}
      />

      <p className="results muted" role="status">{resultsText}</p>
      {error && (
        <p className="message error" role="alert">{error} Puedes volver a aplicar los filtros.</p>
      )}
      {deleteError && <p className="message error" role="alert">{deleteError}</p>}
      {!loading && count === 0 && <p>No hay productos que coincidan con los filtros.</p>}

      <div className="product-grid" aria-busy={loading}>
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            deletingId={deletingId}
            onDelete={state.isAuthenticated ? deleteFromList : undefined}
          />
        ))}
      </div>
    </>
  );
}

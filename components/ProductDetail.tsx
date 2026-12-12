'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useContext, useState } from 'react';
import { changeProduct, formatCategory, formatPrice } from '../lib/products';
import type { EditableFields, Product } from '../lib/products';
import { AuthContext } from './AuthContext';
import { ProductChangesContext } from './ProductChangesContext';
import ProductEditForm from './ProductEditForm';

export default function ProductDetail({ initialProduct }: { initialProduct: Product }) {
  const { state } = useContext(AuthContext);
  const { changes, setProductChange } = useContext(ProductChangesContext);
  const router = useRouter();

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const change = changes[initialProduct.id];
  const product = change ?? initialProduct;

  function startEditing() {
    setEditing(true);
    setSaved(false);
    setError('');
  }

  function cancelEditing() {
    setEditing(false);
    setError('');
  }

  async function saveProduct(fields: EditableFields) {
    if (!state.token) return;

    if (!fields.title || !fields.description) {
      setError('Escribe un nombre y una descripción.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const updatedProduct = await changeProduct(product.id, state.token, 'PUT', fields);
      setProductChange(product.id, { ...product, ...updatedProduct });
      setEditing(false);
      setSaved(true);
    } catch {
      setError('No se ha podido guardar el producto.');
    } finally {
      setLoading(false);
    }
  }

  async function deleteProduct() {
    if (!state.token || !window.confirm(`¿Eliminar ${product.title}?`)) return;

    setError('');
    setSaved(false);
    setLoading(true);
    try {
      await changeProduct(product.id, state.token, 'DELETE');
      setProductChange(product.id, null);
      router.replace('/');
    } catch {
      setError('No se ha podido eliminar el producto.');
    } finally {
      setLoading(false);
    }
  }

  const backLink = <Link className="back-link" href="/">Volver al catálogo</Link>;

  if (change === null) {
    return (
      <>
        {backLink}
        <h1>Producto eliminado</h1>
      </>
    );
  }

  return (
    <>
      {backLink}

      <article className="detail panel">
        <div className="detail-photo">
          <Image
            src={product.images[0] || product.thumbnail}
            alt={product.title}
            width={420}
            height={360}
            unoptimized
          />
        </div>

        <div>
          <p className="category">{formatCategory(product.category)}</p>
          <h1>{product.title}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <dl className="product-data">
            <div>
              <dt>Valoración</dt>
              <dd>{product.rating.toFixed(1)} / 5</dd>
            </div>
            <div>
              <dt>Stock</dt>
              <dd>{product.stock} unidades</dd>
            </div>
          </dl>
        </div>
      </article>

      {state.isAuthenticated && (
        <section className="panel edit-panel">
          <h2>Gestionar producto</h2>
          {saved && <p className="message success" role="status">Cambios guardados en esta visita.</p>}
          {error && <p className="message error" role="alert">{error}</p>}

          {editing ? (
            <ProductEditForm
              product={product}
              saving={loading}
              onSave={saveProduct}
              onCancel={cancelEditing}
            />
          ) : (
            <div className="actions">
              <button type="button" className="button" disabled={loading} onClick={startEditing}>
                Editar producto
              </button>
              <button type="button" className="button danger" disabled={loading} onClick={deleteProduct}>
                {loading ? 'Eliminando…' : 'Eliminar producto'}
              </button>
            </div>
          )}
        </section>
      )}
    </>
  );
}

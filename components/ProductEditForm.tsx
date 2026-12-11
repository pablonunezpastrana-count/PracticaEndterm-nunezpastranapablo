import { useState } from 'react';
import type { FormEvent } from 'react';
import type { EditableFields, Product } from '../lib/products';

type ProductEditFormProps = {
  product: Product;
  saving: boolean;
  onSave: (fields: EditableFields) => void;
  onCancel: () => void;
};

export default function ProductEditForm({ product, saving, onSave, onCancel }: ProductEditFormProps) {
  const [title, setTitle] = useState(product.title);
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [description, setDescription] = useState(product.description);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({
      title: title.trim(),
      price: Number(price),
      stock: Number(stock),
      description: description.trim(),
    });
  }

  return (
    <form className="form" onSubmit={submitForm}>
      <label>
        Nombre
        <input required value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>

      <div className="form-row">
        <label>
          Precio
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>
        <label>
          Stock
          <input
            required
            type="number"
            min="0"
            step="1"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
          />
        </label>
      </div>

      <label>
        Descripción
        <textarea required rows={3} value={description} onChange={(event) => setDescription(event.target.value)} />
      </label>

      <div className="actions">
        <button type="submit" className="button" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </button>
        <button type="button" className="button secondary" disabled={saving} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

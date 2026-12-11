'use client';

import { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Product } from '../lib/products';

type ProductChanges = {
  [productId: number]: Product | null | undefined;
};

export const ProductChangesContext = createContext<{
  changes: ProductChanges;
  setProductChange: (id: number, product: Product | null) => void;
}>({ changes: {}, setProductChange: () => {} });

export function ProductChangesProvider({ children }: { children: ReactNode }) {
  const [changes, setChanges] = useState<ProductChanges>({});

  // DummyJSON simula los cambios. Un null significa que se ha eliminado el producto.
  function setProductChange(id: number, product: Product | null) {
    setChanges((previous) => ({ ...previous, [id]: product }));
  }

  return (
    <ProductChangesContext.Provider value={{ changes, setProductChange }}>
      {children}
    </ProductChangesContext.Provider>
  );
}

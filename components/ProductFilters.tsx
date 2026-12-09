import { formatCategory } from '../lib/products';

export type Filters = {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
};

type ProductFiltersProps = {
  filters: Filters;
  categories: string[];
  onChange: (filters: Filters) => void;
  onClear: () => void;
};

export default function ProductFilters({ filters, categories, onChange, onClear }: ProductFiltersProps) {
  function updateFilter(field: keyof Filters, value: string) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <div className="filters panel" aria-label="Filtros del catálogo">
      <label>
        Buscar por nombre
        <input
          type="search"
          placeholder="Ej. mascara"
          value={filters.search}
          onChange={(event) => updateFilter('search', event.target.value)}
        />
      </label>

      <label>
        Categoría
        <select value={filters.category} onChange={(event) => updateFilter('category', event.target.value)}>
          <option value="">Todas</option>
          {categories.map((category) => (
            <option key={category} value={category}>{formatCategory(category)}</option>
          ))}
        </select>
      </label>

      <label>
        Precio mínimo
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="0"
          value={filters.minPrice}
          onChange={(event) => updateFilter('minPrice', event.target.value)}
        />
      </label>

      <label>
        Precio máximo
        <input
          type="number"
          min="0"
          step="0.01"
          value={filters.maxPrice}
          onChange={(event) => updateFilter('maxPrice', event.target.value)}
        />
      </label>

      <button type="button" className="button secondary" onClick={onClear}>Limpiar</button>
    </div>
  );
}

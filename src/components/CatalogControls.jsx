export default function CatalogControls({
  products,
  filters,
  onChange,
  onReset,
}) {
  const categories = new Map(products.map((p) => [p.category, p.model]));
  return (
    <aside className="catalog-sidebar">
      <details open>
        <summary>Фильтры и сортировка</summary>
        <div id="filters">
          <label htmlFor="query">Поиск по названию</label>
          <input
            id="query"
            type="search"
            placeholder="Например, Max"
            value={filters.query}
            onChange={(e) => onChange('query', e.target.value)}
          />
          <label htmlFor="category">Категория</label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => onChange('category', e.target.value)}
          >
            <option value="">Все модели</option>
            {[...categories].map(([key, title]) => (
              <option key={key} value={key}>
                {title}
              </option>
            ))}
          </select>
          <label htmlFor="sort">Сортировка</label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => onChange('sort', e.target.value)}
          >
            <option value="">По умолчанию</option>
            <option value="asc">Сначала дешевле</option>
            <option value="desc">Сначала дороже</option>
            <option value="title">По названию</option>
          </select>
          <label className="consent-field">
            <input
              type="checkbox"
              checked={filters.available}
              onChange={(e) => onChange('available', e.target.checked)}
            />
            В наличии
          </label>
          <button className="button button--outline" onClick={onReset}>
            Сбросить
          </button>
        </div>
      </details>
    </aside>
  );
}

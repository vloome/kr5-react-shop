export default function CatalogControls({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  resultCount,
  onReset,
}) {
  return (
    <section className="catalog-controls" aria-label="Поиск и фильтры каталога">
      <div className="control-field control-field--search">
        <label htmlFor="catalog-search">Поиск по названию</label>
        <input
          id="catalog-search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Например, ноутбук"
        />
      </div>
      <div className="control-field">
        <label htmlFor="catalog-category">Категория</label>
        <select id="catalog-category" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">Все категории</option>
          <option value="computers">Компьютеры</option>
          <option value="audio">Аудио</option>
          <option value="accessories">Аксессуары</option>
        </select>
      </div>
      <div className="control-field">
        <label htmlFor="catalog-sort">Сортировка</label>
        <select id="catalog-sort" value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
          <option value="title">По названию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
        </select>
      </div>
      <div className="catalog-controls__bottom">
        <p className="results-count" aria-live="polite">Найдено товаров: {resultCount}</p>
        <button className="text-button" type="button" onClick={onReset}>Сбросить фильтры</button>
      </div>
    </section>
  );
}

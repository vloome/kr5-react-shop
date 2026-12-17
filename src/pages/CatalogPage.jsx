import { useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import useProducts from '../hooks/useProducts.js';
import { getVisibleProducts } from '../utils/productUtils.js';

export default function CatalogPage() {
  const { products, isLoading, error, retry } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const visibleProducts = getVisibleProducts(products, searchQuery, category, sortBy);

  function resetFilters() {
    setSearchQuery('');
    setCategory('all');
    setSortBy('title');
  }

  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">ShopProject</p>
        <h1>Каталог товаров</h1>
        <p>Ищите товары по названию, выберите категорию и настройте порядок показа.</p>
      </header>
      <CatalogControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={isLoading || error ? 0 : visibleProducts.length}
        onReset={resetFilters}
      />
      {error ? (
        <StatusPanel type="error" title="Не удалось загрузить каталог" message={error} actionLabel="Повторить загрузку" onAction={retry} />
      ) : isLoading ? (
        <StatusPanel message="Загружаем каталог…" />
      ) : (
        <ProductList products={visibleProducts} />
      )}
    </>
  );
}

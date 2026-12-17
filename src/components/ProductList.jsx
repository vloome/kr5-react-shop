import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, emptyMessage = 'По выбранным условиям товары не найдены.' }) {
  if (products.length === 0) {
    return <p className="empty-state" role="status">{emptyMessage}</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import useProducts from '../hooks/useProducts.js';

export default function HomePage() {
  const { products, isLoading, error, retry } = useProducts();
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Учебный интернет-магазин</p>
          <h1>Технологии для учёбы и повседневных задач</h1>
          <p className="hero-copy">
            ShopProject продолжает ваш магазин из предыдущих контрольных работ и показывает его как React SPA.
          </p>
          <Link className="button" to="/catalog">Перейти в каталог</Link>
        </div>
        <div className="hero-note" aria-label="Возможности магазина">
          <span aria-hidden="true">🛍️</span>
          <strong>Каталог, корзина и заявка</strong>
          <p>Все разделы связаны маршрутами внутри приложения.</p>
        </div>
      </section>

      <section className="section-block" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Подборка</p>
            <h2 id="featured-heading">Товары магазина</h2>
          </div>
          <Link className="text-link" to="/catalog">Весь каталог →</Link>
        </div>
        {error ? (
          <StatusPanel type="error" title="Не удалось загрузить товары" message={error} actionLabel="Повторить" onAction={retry} />
        ) : isLoading ? (
          <StatusPanel message="Загружаем товары…" />
        ) : (
          <ProductList products={featuredProducts} />
        )}
      </section>
    </>
  );
}

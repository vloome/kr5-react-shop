import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import StatusPanel from '../components/StatusPanel.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, getDiscountedPrice } from '../utils/productUtils.js';

export default function ProductPage() {
  const { productId } = useParams();
  const { addProduct } = useCart();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadNumber, setReloadNumber] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setProduct(null);
    setError('');
    setIsLoading(true);

    getProductById(productId, { signal: controller.signal })
      .then(setProduct)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Не удалось загрузить товар.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [productId, reloadNumber]);

  if (error) {
    return <StatusPanel type="error" title="Ошибка загрузки" message={error} actionLabel="Повторить" onAction={() => setReloadNumber((current) => current + 1)} />;
  }
  if (isLoading) return <StatusPanel message="Загружаем товар…" />;
  if (!product) {
    return (
      <section className="not-found-block">
        <p className="eyebrow">Каталог</p>
        <h1>Товар не найден</h1>
        <p>Проверьте адрес страницы или вернитесь к списку товаров.</p>
        <Link className="button" to="/catalog">Вернуться в каталог</Link>
      </section>
    );
  }

  const discountedPrice = getDiscountedPrice(product);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Вы находитесь здесь">
        <Link to="/">Главная</Link><span aria-hidden="true">/</span><Link to="/catalog">Каталог</Link><span aria-hidden="true">/</span><span>{product.title}</span>
      </nav>
      <article className="product-detail">
        <div className="product-detail__visual" aria-hidden="true">{product.icon}</div>
        <div className="product-detail__content">
          <p className="product-category">{product.categoryName}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <dl className="product-specs">
            <div><dt>Рейтинг</dt><dd>★ {product.rating} из 5</dd></div>
            <div><dt>Наличие</dt><dd>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</dd></div>
            <div><dt>Категория</dt><dd>{product.categoryName}</dd></div>
          </dl>
          <div className="detail-price">
            <strong>{formatPrice(discountedPrice)}</strong>
            {product.discountPercent > 0 && <span>{formatPrice(product.price)} · скидка {product.discountPercent}%</span>}
          </div>
          <div className="button-row">
            <button className="button" type="button" disabled={!product.isAvailable} onClick={() => addProduct(product)}>
              Добавить в корзину
            </button>
            <Link className="button button--secondary" to={`/order?product=${encodeURIComponent(product.title)}`}>
              Оставить заявку
            </Link>
          </div>
        </div>
      </article>
      <Link className="text-link" to="/catalog">← Назад к каталогу</Link>
    </>
  );
}

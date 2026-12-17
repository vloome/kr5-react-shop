import { Link } from 'react-router-dom';
import StatusPanel from '../components/StatusPanel.jsx';
import useProducts from '../hooks/useProducts.js';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, formatProductCount, getDiscountedPrice } from '../utils/productUtils.js';

export default function CartPage() {
  const { products, isLoading, error, retry } = useProducts();
  const { items, setQuantity, removeProduct, clearCart } = useCart();

  if (error) {
    return <StatusPanel type="error" title="Не удалось загрузить товары корзины" message={error} actionLabel="Повторить" onAction={retry} />;
  }
  if (isLoading) return <StatusPanel message="Загружаем корзину…" />;

  const cartItems = Object.entries(items)
    .map(([id, quantity]) => ({
      product: products.find((product) => String(product.id) === id),
      quantity,
    }))
    .filter((item) => item.product);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => (
    sum + getDiscountedPrice(item.product) * item.quantity
  ), 0);

  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Ваш заказ</p>
        <h1>Корзина</h1>
        <p>В корзине {formatProductCount(totalQuantity)}</p>
      </header>
      {cartItems.length === 0 ? (
        <section className="empty-state empty-cart">
          <h2>Корзина пока пуста</h2>
          <p>Добавьте товары из каталога, чтобы увидеть здесь состав и сумму заказа.</p>
          <Link className="button" to="/catalog">Открыть каталог</Link>
        </section>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map(({ product, quantity }) => (
              <article className="cart-row" key={product.id}>
                <div className="cart-row__icon" aria-hidden="true">{product.icon}</div>
                <div className="cart-row__info">
                  <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                  <span>{formatPrice(getDiscountedPrice(product))} за шт.</span>
                </div>
                <div className="quantity-control" aria-label={`Количество товара «${product.title}»`}>
                  <button type="button" aria-label={`Уменьшить количество: ${product.title}`} onClick={() => setQuantity(product.id, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button type="button" aria-label={`Увеличить количество: ${product.title}`} onClick={() => setQuantity(product.id, quantity + 1)}>+</button>
                </div>
                <strong className="cart-row__sum">{formatPrice(getDiscountedPrice(product) * quantity)}</strong>
                <button className="text-button remove-button" type="button" onClick={() => removeProduct(product.id)}>Удалить</button>
              </article>
            ))}
          </div>
          <section className="cart-summary" aria-label="Итог заказа">
            <p>Сумма заказа <strong>{formatPrice(totalPrice)}</strong></p>
            <div className="button-row">
              <button className="button button--secondary" type="button" onClick={clearCart}>Очистить корзину</button>
              <Link className="button" to="/order">Оформить заявку</Link>
            </div>
          </section>
        </>
      )}
    </>
  );
}

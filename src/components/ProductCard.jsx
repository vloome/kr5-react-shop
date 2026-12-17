import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice, getDiscountedPrice } from '../utils/productUtils.js';

export default function ProductCard({ product }) {
  const { addProduct } = useCart();
  const discountedPrice = getDiscountedPrice(product);

  return (
    <article className="product-card">
      <Link className="product-visual" to={`/catalog/${product.id}`} aria-label={`Подробнее: ${product.title}`}>
        <span aria-hidden="true">{product.icon}</span>
      </Link>
      <div className="product-card__body">
        <p className="product-category">{product.categoryName}</p>
        <h2 className="product-title"><Link to={`/catalog/${product.id}`}>{product.title}</Link></h2>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <span className={`availability${product.isAvailable ? '' : ' availability--out'}`}>
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </span>
          <span aria-label={`Рейтинг ${product.rating} из 5`}>★ {product.rating}</span>
        </div>
        <div className="product-card__bottom">
          <div className="price-block">
            <strong>{formatPrice(discountedPrice)}</strong>
            {product.discountPercent > 0 && (
              <span className="old-price">{formatPrice(product.price)} · −{product.discountPercent}%</span>
            )}
          </div>
          <button
            className="button button--small"
            type="button"
            disabled={!product.isAvailable}
            onClick={() => addProduct(product)}
          >
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}

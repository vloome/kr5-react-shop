import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found-block">
      <p className="eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <p>Такого адреса нет в ShopProject. Перейдите на главную или откройте каталог.</p>
      <div className="button-row">
        <Link className="button" to="/">На главную</Link>
        <Link className="button button--secondary" to="/catalog">В каталог</Link>
      </div>
    </section>
  );
}

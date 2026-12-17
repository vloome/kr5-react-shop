import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { validateOrderForm } from '../utils/formValidation.js';

const FORM_STORAGE_KEY = 'shop-project-order-draft';

function emptyForm(product = '') {
  return { name: '', email: '', phone: '', product, comment: '', consent: false };
}

function readDraft(defaultProduct) {
  try {
    const savedDraft = JSON.parse(localStorage.getItem(FORM_STORAGE_KEY) || 'null');
    if (!savedDraft || typeof savedDraft !== 'object') return emptyForm(defaultProduct);
    return { ...emptyForm(defaultProduct), ...savedDraft, consent: Boolean(savedDraft.consent) };
  } catch {
    return emptyForm(defaultProduct);
  }
}

function hasDraft(formData) {
  return Object.entries(formData).some(([key, value]) => key === 'consent' ? value : String(value).trim());
}

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const defaultProduct = searchParams.get('product') || '';
  const [formData, setFormData] = useState(() => readDraft(defaultProduct));
  const [errors, setErrors] = useState({});
  const [isPrepared, setIsPrepared] = useState(false);

  useEffect(() => {
    try {
      if (hasDraft(formData)) localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(formData));
      else localStorage.removeItem(FORM_STORAGE_KEY);
    } catch {
      // Форма остаётся доступной, даже если браузерное хранилище выключено.
    }
  }, [formData]);

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
    setIsPrepared(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateOrderForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsPrepared(false);
      return;
    }

    setFormData(emptyForm());
    setErrors({});
    setIsPrepared(true);
  }

  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Свяжитесь с нами</p>
        <h1>Заявка</h1>
        <p>Заполните форму — перед подготовкой заявки поля будут проверены.</p>
      </header>
      <div className="form-layout">
        <form className="order-form" onSubmit={handleSubmit} noValidate>
          {isPrepared && (
            <p className="form-status" role="status">
              Заявка подготовлена. Отправка на сервер в учебном проекте не подключена.
            </p>
          )}
          {Object.values(errors).some(Boolean) && (
            <p className="form-error-summary" role="alert">Проверьте отмеченные поля и отправьте форму ещё раз.</p>
          )}
          <div className="form-grid">
            <FormField
              id="order-name"
              label="Имя"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ваше имя"
              required
              error={errors.name}
            />
            <FormField
              id="order-email"
              label="Электронная почта"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
              error={errors.email}
            />
            <FormField
              id="order-phone"
              label="Телефон"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+7 900 000-00-00"
              required
              error={errors.phone}
              hint="Допустимы пробелы, скобки, дефисы и знак +."
            />
            <FormField
              id="order-product"
              label="Товар или тема заявки"
              name="product"
              value={formData.product}
              onChange={handleChange}
              placeholder="Например, Ноутбук StudyBook 14"
              required
              error={errors.product}
            />
            <div className="form-field form-field--full">
              <FormField
                id="order-comment"
                label="Комментарий"
                name="comment"
                type="textarea"
                value={formData.comment}
                onChange={handleChange}
                placeholder="Дополнительная информация"
                error={errors.comment}
                hint="Не более 500 символов."
                rows={5}
              />
            </div>
          </div>
          <div className="consent-field">
            <input
              id="order-consent"
              name="consent"
              type="checkbox"
              checked={formData.consent}
              onChange={handleChange}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'order-consent-error' : undefined}
            />
            <label htmlFor="order-consent">Согласен на обработку данных</label>
          </div>
          {errors.consent && <p className="field-error" id="order-consent-error">{errors.consent}</p>}
          <button className="button" type="submit">Подготовить заявку</button>
        </form>
        <aside className="form-aside">
          <h2>Черновик сохраняется</h2>
          <p>Введённые данные остаются в браузере, если закрыть или перезагрузить страницу. После успешной проверки форма очищается.</p>
          <Link className="text-link" to="/catalog">Вернуться к каталогу →</Link>
        </aside>
      </div>
    </>
  );
}

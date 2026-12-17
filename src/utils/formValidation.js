export function validateOrderForm(formData) {
  const errors = {};
  const trimmedName = formData.name.trim();
  const email = formData.email.trim();
  const digitsInPhone = formData.phone.replace(/\D/g, '');

  if (trimmedName.length < 2) errors.name = 'Укажите имя (не менее двух символов).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный адрес электронной почты.';
  }
  if (digitsInPhone.length < 10 || digitsInPhone.length > 15) {
    errors.phone = 'Введите номер телефона, содержащий от 10 до 15 цифр.';
  }
  if (!formData.product.trim()) errors.product = 'Укажите товар или тему заявки.';
  if (formData.comment.length > 500) errors.comment = 'Комментарий должен быть не длиннее 500 символов.';
  if (!formData.consent) errors.consent = 'Необходимо согласиться на обработку данных.';

  return errors;
}

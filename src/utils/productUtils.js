const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function formatProductCount(count) {
  const lastTwoDigits = count % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${count} товаров`;
  if (count % 10 === 1) return `${count} товар`;
  if (count % 10 >= 2 && count % 10 <= 4) return `${count} товара`;
  return `${count} товаров`;
}

export function getDiscountedPrice(product) {
  return Math.round(product.price * (1 - (product.discountPercent || 0) / 100));
}

export function getVisibleProducts(products, searchQuery, category, sortBy) {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ru-RU');
  const filteredProducts = products.filter((product) => {
    const matchesName = product.title.toLocaleLowerCase('ru-RU').includes(normalizedQuery);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesName && matchesCategory;
  });

  return filteredProducts.sort((first, second) => {
    if (sortBy === 'price-asc') return first.price - second.price;
    if (sortBy === 'price-desc') return second.price - first.price;
    return first.title.localeCompare(second.title, 'ru');
  });
}

async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить данные (${response.status}).`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error('Файл с товарами содержит некорректный JSON.');
  }
}

export async function getProducts({ signal } = {}) {
  const products = await requestJson('/products.json', { signal });

  if (!Array.isArray(products)) {
    throw new Error('Ожидался список товаров.');
  }

  return products;
}

export async function getProductById(productId, { signal } = {}) {
  const products = await getProducts({ signal });
  return products.find((product) => String(product.id) === String(productId)) ?? null;
}

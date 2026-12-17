import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi.js';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadNumber, setReloadNumber] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError('');

    getProducts({ signal: controller.signal })
      .then(setProducts)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Не удалось загрузить товары.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [reloadNumber]);

  function retry() {
    setReloadNumber((currentNumber) => currentNumber + 1);
  }

  return { products, isLoading, error, retry };
}

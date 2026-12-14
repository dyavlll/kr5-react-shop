const endpoint = import.meta.env.BASE_URL + 'products.json';
export async function getProducts(signal) {
  const response = await fetch(endpoint, { signal });
  if (!response.ok)
    throw new Error('Ошибка загрузки каталога: ' + response.status);
  const data = await response.json();
  if (
    !Array.isArray(data) ||
    data.some(
      (p) =>
        !Number.isInteger(p?.id) ||
        !Number.isFinite(p.price) ||
        typeof p.title !== 'string' ||
        typeof p.category !== 'string' ||
        typeof p.isAvailable !== 'boolean',
    ) ||
    new Set(data.map((p) => p.id)).size !== data.length
  )
    throw new Error('Неверный формат каталога');
  return data;
}
// Загруженный список позволяет обойтись без повторного сетевого запроса.
export async function getProductById(productId, cachedProducts) {
  const products = cachedProducts ?? (await getProducts());
  return products.find((p) => String(p.id) === String(productId)) ?? null;
}

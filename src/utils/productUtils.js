export const money = (n) => n.toLocaleString('ru-RU') + ' ₽';
export function selectProducts(products, { query, category, sort, available }) {
  const result = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!category || p.category === category) &&
      (!available || p.isAvailable),
  );
  if (sort === 'title')
    result.sort((a, b) =>
      a.title.localeCompare(b.title, 'ru', { numeric: true }),
    );
  if (sort === 'asc' || sort === 'desc')
    result.sort((a, b) => (a.price - b.price) * (sort === 'asc' ? 1 : -1));
  return result;
}
export function cartTotals(lines, promo) {
  const subtotal = lines.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  return { subtotal, discount, total: subtotal - discount };
}

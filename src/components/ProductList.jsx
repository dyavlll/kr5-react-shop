import ProductCard from './ProductCard';
export default function ProductList({ items, catalog = false }) {
  return (
    <div className={'product-list' + (catalog ? ' product-list--catalog' : '')}>
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

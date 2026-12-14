import { createContext, useContext } from 'react';
import { useStored } from '../utils/useStored';
import { cartTotals } from '../utils/productUtils';
const Shop = createContext(null);
export const useShop = () => useContext(Shop);
const empty = { ids: [], promo: false };
const idsValid = (ids) => Array.isArray(ids) && ids.every(Number.isInteger);
export function ShopProvider({ products, children }) {
  const [cart, setCart] = useStored(
    'cart',
    empty,
    (v) => idsValid(v?.ids) && typeof v.promo === 'boolean',
  );
  const [favorites, setFavorites] = useStored('favorites', [], idsValid);
  const lines = products
    .filter((p) => p.isAvailable && cart.ids.includes(p.id))
    .map((p) => ({
      ...p,
      quantity: cart.ids.filter((id) => id === p.id).length,
    }));
  const count = lines.reduce((n, p) => n + p.quantity, 0);
  const totals = cartTotals(lines, cart.promo);
  function change(id, action) {
    setCart((current) => {
      let ids = current.ids.slice();
      if (
        action === 'add' &&
        products.some((p) => p.id === id && p.isAvailable)
      )
        ids.push(id);
      if (action === 'minus' && ids.includes(id))
        ids.splice(ids.indexOf(id), 1);
      if (action === 'remove') ids = ids.filter((i) => i !== id);
      if (action === 'clear') ids = [];
      return { ids, promo: ids.length > 0 && current.promo };
    });
  }
  function toggle(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  }
  function setPromo(promo) {
    setCart((prev) => ({ ...prev, promo }));
  }
  return (
    <Shop.Provider
      value={{
        products,
        lines,
        count,
        totals,
        change,
        promo: cart.promo,
        setPromo,
        favorites,
        toggle,
      }}
    >
      {children}
    </Shop.Provider>
  );
}

import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getProducts } from './api/productsApi';
import { ShopProvider } from './components/Shop';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    getProducts(controller.signal)
      .then(setProducts)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [attempt]);
  if (error)
    return (
      <main className="section">
        <h1>Не удалось загрузить каталог</h1>
        <button
          className="button"
          onClick={() => {
            setError(false);
            setAttempt((n) => n + 1);
          }}
        >
          Повторить загрузку
        </button>
      </main>
    );
  if (!products)
    return (
      <main className="section" role="status">
        <p className="loader">Загрузка каталога…</p>
      </main>
    );
  return (
    <ShopProvider products={products}>
      <a className="skip" href="#main">
        К содержанию
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="site-footer__top">
          <strong>TeLIphone © 2026</strong>
          <span>Учебный магазин · Цены и характеристики условные</span>
        </div>
      </footer>
    </ShopProvider>
  );
}

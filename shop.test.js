import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cartTotals, selectProducts } from './src/utils/productUtils.js';
import { validate } from './src/utils/formValidation.js';
const products = JSON.parse(
  readFileSync(new URL('./public/products.json', import.meta.url), 'utf8'),
);
test('Поиск и категория работают вместе, сортировка сохраняет исходный массив', () => {
  const ids = products.map((p) => p.id);
  const matches = selectProducts(products, {
    query: ' MAX ',
    category: 'max',
    sort: 'desc',
  });
  assert.deepEqual(
    matches.map((p) => p.id),
    [8, 5, 2],
  );
  assert.deepEqual(
    products.map((p) => p.id),
    ids,
  );
  assert.equal(
    selectProducts(products, { query: 'max', category: '17e' }).length,
    0,
  );
});
test('Отбор по наличию исключает недоступную комплектацию', () => {
  assert.equal(
    selectProducts(products, { query: '', available: true }).length,
    8,
  );
});
test('Корзина учитывает количество и скидку', () => {
  assert.deepEqual(
    cartTotals(
      [
        { quantity: 2, price: 149990 },
        { quantity: 1, price: 189990 },
      ],
      true,
    ),
    { subtotal: 489970, discount: 48997, total: 440973 },
  );
  assert.equal(cartTotals([], false).total, 0);
});
test('Проверка полей заявки', () => {
  const form = {
    name: 'Иван',
    email: 'test@example.org',
    phone: '+7 (999) 123-45-67',
    topic: 'help',
    consent: true,
  };
  assert.deepEqual(validate(form), {});
  for (const [key, value] of Object.entries({
    name: ' ',
    phone: '123',
    email: 'a@b',
    topic: '',
    consent: false,
  })) {
    assert.deepEqual(Object.keys(validate({ ...form, [key]: value })), [key]);
  }
});

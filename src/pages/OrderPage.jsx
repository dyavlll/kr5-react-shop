import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../components/Shop';
import FormField from '../components/FormField';
import { useStored } from '../utils/useStored';
import { validate } from '../utils/formValidation';
import { money } from '../utils/productUtils';
const empty = { name: '', phone: '', email: '', topic: '', comment: '' };
export default function OrderPage() {
  const { products, count, totals, lines } = useShop();
  const [params] = useSearchParams();
  const [draft, setDraft] = useStored('draft', empty, (v) =>
    Object.keys(empty).every((k) => typeof v?.[k] === 'string'),
  );
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const timer = useRef();
  const sending = status === 'sending';
  useEffect(() => {
    const id = params.get('product');
    if (params.get('cart') && count)
      setDraft((prev) => ({ ...prev, topic: 'cart' }));
    else if (products.some((p) => String(p.id) === id))
      setDraft((prev) => ({ ...prev, topic: id }));
    else if (!count && draft.topic === 'cart')
      setDraft((prev) => ({ ...prev, topic: '' }));
    return () => clearTimeout(timer.current);
  }, [params]);
  function edit(key, value) {
    if (key === 'consent') setConsent(value);
    else setDraft((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
    setStatus('');
  }
  function reset() {
    setDraft(empty);
    setConsent(false);
    setErrors({});
    setStatus('');
  }
  function submit(e) {
    e.preventDefault();
    const problems = validate({ ...draft, consent });
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      e.currentTarget.elements.namedItem(first).focus();
      return;
    }
    setStatus('sending');
    timer.current = setTimeout(() => {
      reset();
      setStatus('done');
    }, 600);
  }
  const field = (id) => ({
    id,
    value: draft[id],
    error: errors[id],
    onChange: edit,
    disabled: sending,
  });
  return (
    <div className="order-layout section">
      <div>
        <p className="eyebrow">TeLIphone</p>
        <h1>Заявка</h1>
        <p className="product-detail__description">
          Черновик хранится в этом браузере до очистки или завершения заявки.
          Для проверки подходят вымышленные данные.
        </p>
        {draft.topic === 'cart' && (
          <>
            <ul>
              {lines.map((p) => (
                <li key={p.id}>
                  {p.title} × {p.quantity}
                </li>
              ))}
            </ul>
            <strong>Итого {money(totals.total)}</strong>
          </>
        )}
      </div>
      <form className="order-form" noValidate onSubmit={submit}>
        <div className="form-row">
          <FormField
            {...field('name')}
            label="Имя"
            autoComplete="name"
            required
          />
          <FormField
            {...field('email')}
            type="email"
            label="Электронная почта"
            autoComplete="email"
            required
          />
        </div>
        <FormField
          {...field('phone')}
          type="tel"
          label="Телефон"
          autoComplete="tel"
          placeholder="+7 999 123-45-67"
          required
        />
        <FormField {...field('topic')} label="Товар или тема" required>
          <option value="">Выбери тему</option>
          <option value="help">Помощь с выбором</option>
          {count > 0 && <option value="cart">Корзина · {count} шт.</option>}
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </FormField>
        <FormField
          {...field('comment')}
          type="textarea"
          label="Комментарий (необязательно)"
          rows={3}
          maxLength={1000}
        />
        <label className="consent-field">
          <input
            name="consent"
            type="checkbox"
            checked={consent}
            disabled={sending}
            required
            aria-invalid={!!errors.consent}
            aria-describedby="consent-error"
            onChange={(e) => edit('consent', e.target.checked)}
          />
          Согласен на обработку данных
        </label>
        <small id="consent-error" className="error">
          {errors.consent}
        </small>
        <button type="submit" className="button" disabled={sending}>
          {sending ? 'Подготовка…' : 'Подготовить заявку'}
        </button>
        <button
          type="button"
          className="button button--outline"
          disabled={sending}
          onClick={reset}
        >
          Очистить черновик
        </button>
        <p role="status">
          {status === 'done'
            ? 'Заявка подготовлена. Данные не отправлены.'
            : ''}
        </p>
      </form>
    </div>
  );
}

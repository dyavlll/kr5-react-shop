export function validate(data) {
  const errors = {};
  if (
    (data.name.match(/\p{L}/gu) ?? []).length < 2 ||
    !/^[\p{L}][\p{L}\p{M} ’'-]{1,59}$/u.test(data.name.trim())
  )
    errors.name = 'Укажи имя из двух или более букв.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'Нужен адрес в формате name@example.ru.';
  if (
    !/^\+?[\d ()-]+$/.test(data.phone.trim()) ||
    !/^\d{10,15}$/.test(data.phone.replace(/\D/g, ''))
  )
    errors.phone = 'Телефон должен содержать от 10 до 15 цифр.';
  if (!data.topic) errors.topic = 'Выбери товар или тему.';
  if (!data.consent) errors.consent = 'Необходимо согласие.';
  return errors;
}

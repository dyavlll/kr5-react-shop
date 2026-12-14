import { useState, useEffect } from 'react';
export function useStored(name, initial, valid) {
  const key = 'teliphone.kr5.' + name;
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (valid(saved)) return saved;
    } catch {}
    return initial;
  });
  useEffect(() => {
    try {
      if (JSON.stringify(value) === JSON.stringify(initial))
        localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* При блокировке хранилища доступно состояние текущей вкладки. */
    }
  }, [key, value, initial]);
  return [value, setValue];
}

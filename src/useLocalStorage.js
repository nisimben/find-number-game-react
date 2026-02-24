import { useState, useEffect } from 'react';

export function useLocalStorageState(key, defaultValue) {
  const [value, setValue] = useState(() => {
     return localStorage.getItem(key) || null;
  });

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [key, value]);

  const remove = () => {
    localStorage.removeItem(key);
    setValue(defaultValue);
  };

  return { value, setValue, remove };
}

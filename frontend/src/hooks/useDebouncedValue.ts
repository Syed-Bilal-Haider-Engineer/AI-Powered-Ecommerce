import { useState, useEffect } from "react";

export function useDebouncedValue(value: string, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const id = setTimeout(() => {
      setDebounced(value);
      setLoading(false);
    }, delay);

    return () => clearTimeout(id);
  }, [value, delay]);

  return { debounced, loading };
}
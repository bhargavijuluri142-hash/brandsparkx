import { useState, useCallback } from "react";

const STORAGE_KEY = "brandsparkx_history";

export function useLocalHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const add = useCallback((entry) => {
    setHistory((prev) => {
      const next = [
        { id: crypto.randomUUID(), createdAt: Date.now(), ...entry },
        ...prev,
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(0, 200)));
      return next;
    });
  }, []);

  const remove = useCallback((id) => {
    setHistory((prev) => {
      const next = prev.filter((h) => h.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  }, []);

  return { history, add, remove, clear };
}

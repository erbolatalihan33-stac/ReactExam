import { useEffect, useState } from "react";

export type Note = {
  id: number;
  text: string;
};

function useLocalStorage(key: string, initialValue: Note[]) {
  const [value, setValue] = useState<Note[]>(() => {
    const savedValue = localStorage.getItem(key);

    if (savedValue !== null) {
      return JSON.parse(savedValue) as Note[];
    }

    return initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return { value, setValue };
}

export default useLocalStorage;
import { useState, useEffect } from 'react';
import initialTasks from '../data/tasks.json';

const getInitialValue = (key) => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing localStorage key:', key, e);
        // Fallback to initial data if parsing fails for tasks
        return key === 'tasks' ? initialTasks : [];
      }
    }
  }
  // Return initial data if no saved data (only for 'tasks' key)
  return key === 'tasks' ? initialTasks : [];
};

export const useLocalStorage = (key) => {
  const [value, setValue] = useState(() => getInitialValue(key));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};
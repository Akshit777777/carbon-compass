import { useState, useEffect, useCallback } from 'react';
import { safeGetStorage, safeSetStorage, safeRemoveStorage } from '../lib/storage';
import { AppStorage } from '../schemas/storage.schema';

export function useLocalStorage() {
  const [isClient, setIsClient] = useState(false);
  
  // Default to empty/null state initially (safe for SSR)
  const [data, setData] = useState<AppStorage>({
    snapshots: [],
    latestInput: null,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
    
    const loadFromStorage = () => {
      const stored = safeGetStorage();
      if (stored) {
        setData(stored);
      } else {
        setData({ snapshots: [], latestInput: null });
      }
    };

    loadFromStorage();

    window.addEventListener('carbon_compass_update', loadFromStorage);
    return () => window.removeEventListener('carbon_compass_update', loadFromStorage);
  }, []);

  const save = useCallback((newData: AppStorage | ((prev: AppStorage) => AppStorage)) => {
    setData((prev) => {
      const nextData = typeof newData === 'function' ? newData(prev) : newData;
      safeSetStorage(nextData);
      return nextData;
    });
  }, []);

  const clear = useCallback(() => {
    const emptyState = { snapshots: [], latestInput: null };
    setData(emptyState);
    safeRemoveStorage();
  }, []);

  return {
    isClient,
    data,
    save,
    clear,
  };
}

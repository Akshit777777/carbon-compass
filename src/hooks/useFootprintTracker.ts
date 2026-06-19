import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { footprintInputSchema } from '../schemas/footprint.schema';
import { calculateFootprint } from '../lib/calculations';
import { getFootprintInputErrors } from '../lib/validation';
import { Snapshot } from '../schemas/storage.schema';

export function useFootprintTracker() {
  const { isClient, data, save, clear } = useLocalStorage();
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const submitInput = useCallback((input: unknown): Snapshot | null => {
    const validationErrors = getFootprintInputErrors(input);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return null;
    }
    
    setErrors({});
    
    // Parse valid data
    const validData = footprintInputSchema.parse(input);
    const results = calculateFootprint(validData);
    
    const newSnapshot: Snapshot = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      inputs: validData,
      results,
    };
    
    save((prevData) => {
      // Limit history to 50 entries to avoid bloat
      const newSnapshots = [newSnapshot, ...prevData.snapshots].slice(0, 50);
      return {
        snapshots: newSnapshots,
        latestInput: validData,
      };
    });
    
    return newSnapshot;
  }, [save]);

  return {
    isReady: isClient,
    latestInput: data.latestInput,
    latestSnapshot: data.snapshots[0] || null,
    history: data.snapshots,
    errors,
    submitInput,
    clearHistory: clear,
  };
}

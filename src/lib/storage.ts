import { AppStorage } from '../schemas/storage.schema';
import { validateAppStorage } from './validation';

const STORAGE_KEY = 'carbon_compass_data';

const isBrowser = typeof window !== 'undefined';

/**
 * Safely reads the application storage from localStorage.
 * Validates the data using Zod. Returns null if invalid, corrupted, or unavailable.
 */
export function safeGetStorage(): AppStorage | null {
  if (!isBrowser) return null;

  try {
    const rawData = window.localStorage.getItem(STORAGE_KEY);
    if (!rawData) return null;

    const parsed = JSON.parse(rawData);
    return validateAppStorage(parsed);
  } catch {
    // Fails closed on any error (disabled storage, private browsing, bad JSON)
    return null;
  }
}

/**
 * Safely writes the application storage to localStorage.
 * Does not throw on quota exceeded or disabled storage.
 */
export function safeSetStorage(data: AppStorage): void {
  if (!isBrowser) return;

  try {
    // Ensure we are saving valid data
    const validData = validateAppStorage(data);
    if (!validData) return;
    
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(validData));
    window.dispatchEvent(new Event('carbon_compass_update'));
  } catch {
    // Swallow quota errors and disabled storage exceptions silently
  }
}

/**
 * Safely removes the application storage from localStorage.
 */
export function safeRemoveStorage(): void {
  if (!isBrowser) return;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('carbon_compass_update'));
  } catch {
    // Swallow disabled storage exceptions silently
  }
}

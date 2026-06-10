import { FootprintInput, footprintInputSchema } from '../schemas/footprint.schema';
import { AppStorage, storageSchema } from '../schemas/storage.schema';

/**
 * Validates a raw input object against the footprint schema.
 * Returns the parsed data if valid, or null if invalid.
 */
export function validateFootprintInput(data: unknown): FootprintInput | null {
  const result = footprintInputSchema.safeParse(data);
  return result.success ? result.data : null;
}

/**
 * Validates a raw storage object against the app storage schema.
 * Returns the parsed data if valid, or null if invalid.
 */
export function validateAppStorage(data: unknown): AppStorage | null {
  const result = storageSchema.safeParse(data);
  return result.success ? result.data : null;
}

/**
 * Extracts validation error messages from a footprint input validation attempt.
 * Returns a record of field-specific error messages.
 */
export function getFootprintInputErrors(data: unknown): Record<string, string> {
  const result = footprintInputSchema.safeParse(data);
  if (result.success) return {};
  
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const path = issue.path.join('.');
    if (!errors[path]) {
      errors[path] = issue.message;
    }
  }
  return errors;
}

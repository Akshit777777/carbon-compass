/**
 * Formats a given weight in kg to a readable string (kg or tons).
 */
export function formatKgToTons(kg: number): string {
  if (kg < 1000) {
    return `${Math.round(kg)} kg`;
  }
  const tons = kg / 1000;
  return `${tons.toFixed(1)} tons`;
}

/**
 * Maps internal category keys to human-friendly labels.
 */
export function formatCategoryLabel(category: string): string {
  const map: Record<string, string> = {
    transport: 'Transport',
    electricity: 'Electricity',
    gas: 'Home Gas',
    diet: 'Diet',
    waste: 'Waste',
    general: 'General',
  };
  return map[category] || category;
}

/**
 * Formats a generic number with thousands separators.
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(num));
}

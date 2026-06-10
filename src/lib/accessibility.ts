export function cx(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Returns properties to link an input to its description or error message for screen readers.
 * Automatically handles multiple IDs.
 */
export function a11yDescribedBy(errorId?: string, descriptionId?: string) {
  const ids = [errorId, descriptionId].filter(Boolean);
  if (ids.length === 0) return {};
  return { 'aria-describedby': ids.join(' ') };
}

/**
 * Provides standard ARIA attributes for elements that should act as interactive buttons
 * but are not native <button> elements (if ever needed).
 */
export function a11yButtonRole() {
  return {
    role: 'button',
    tabIndex: 0,
  };
}

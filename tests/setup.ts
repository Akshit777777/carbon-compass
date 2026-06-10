import '@testing-library/jest-dom/vitest';

if (typeof window !== 'undefined' && !window.crypto) {
  // @ts-expect-error: mocking crypto for jsdom
  window.crypto = {
    randomUUID: () => '12345678-1234-1234-1234-123456789012'
  };
} else if (typeof window !== 'undefined' && !window.crypto.randomUUID) {
  window.crypto.randomUUID = () => '12345678-1234-1234-1234-123456789012';
}

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CalculatorPage from '../../src/app/calculator/page';

// Mock Next.js router used by the calculator page's onSuccess callback
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe('Calculator Page — Form Flow Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('calculates footprint and persists to localStorage', async () => {
    render(<CalculatorPage />);

    // Heading and form should be present
    expect(screen.getByRole('heading', { name: /Carbon Calculator/i })).toBeInTheDocument();

    // Fill out form
    fireEvent.change(screen.getByLabelText(/Primary Transport/i), { target: { value: 'car' } });
    fireEvent.change(screen.getByLabelText(/Weekly Travel Distance/i), { target: { value: '100' } });
    fireEvent.change(screen.getByLabelText(/Monthly Electricity/i), { target: { value: '500' } });
    fireEvent.change(screen.getByLabelText(/Monthly Gas/i), { target: { value: '50' } });
    fireEvent.change(screen.getByLabelText(/Dietary Preference/i), { target: { value: 'average' } });
    fireEvent.change(screen.getByLabelText(/Waste & Recycling Habit/i), { target: { value: 'average' } });

    // Submit
    fireEvent.click(screen.getByRole('button', { name: /Calculate Impact/i }));

    // Check local storage persistence
    const savedData = JSON.parse(localStorage.getItem('carbon_compass_data') || '{}');
    expect(savedData.snapshots.length).toBe(1);
    expect(savedData.snapshots[0].results.totalEmissionsKg).toBe(10760);
  });
});

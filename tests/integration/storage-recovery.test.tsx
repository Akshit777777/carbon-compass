import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import CalculatorPage from '../../src/app/calculator/page';

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe('Storage Recovery Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders safely with corrupted local storage', () => {
    // Inject bad data
    localStorage.setItem('carbon_compass_data', '{"invalid": "json", "snapshots": "not an array"}');

    // The calculator page should render without crashing
    render(<CalculatorPage />);

    // Form should still appear
    expect(screen.getByRole('heading', { name: /Carbon Calculator/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Calculate Impact/i })).toBeInTheDocument();

    // Results should not be shown (they live on the dashboard)
    expect(screen.queryByText(/Your Annual Footprint/i)).not.toBeInTheDocument();
  });

  it('renders safely when local storage throws on read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Access denied');
    });

    render(<CalculatorPage />);

    expect(screen.getByRole('heading', { name: /Carbon Calculator/i })).toBeInTheDocument();
  });
});

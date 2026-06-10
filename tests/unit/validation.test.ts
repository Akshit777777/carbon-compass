import { describe, it, expect } from 'vitest';
import { validateFootprintInput, getFootprintInputErrors } from '../../src/lib/validation';

describe('Validation Helpers', () => {
  const validInput = {
    transport: 'car',
    electricityMonthlyKwh: 500,
    gasMonthlyTherms: 50,
    diet: 'average',
    waste: 'average',
    weeklyTravelFrequency: 100,
  };

  it('validates correct input successfully', () => {
    const result = validateFootprintInput(validInput);
    expect(result).not.toBeNull();
    expect(result?.transport).toBe('car');
  });

  it('returns null on missing required fields', () => {
    const invalidInput = { ...validInput };
    // @ts-expect-error: testing missing required field
    delete invalidInput.transport;
    const result = validateFootprintInput(invalidInput);
    expect(result).toBeNull();
  });

  it('fails on negative numbers for energy', () => {
    const invalidInput = { ...validInput, electricityMonthlyKwh: -10 };
    const result = validateFootprintInput(invalidInput);
    expect(result).toBeNull();
    
    const errors = getFootprintInputErrors(invalidInput);
    expect(errors.electricityMonthlyKwh).toBeDefined();
  });

  it('returns correct error messages', () => {
    const errors = getFootprintInputErrors({
      ...validInput,
      diet: 'pizza', // invalid enum
    });
    expect(errors.diet).toBeDefined();
  });
});

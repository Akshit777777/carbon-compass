import { describe, it, expect } from 'vitest';
import { calculateFootprint, calculatePotentialSavings } from '../../src/lib/calculations';
import { FootprintInput } from '../../src/schemas/footprint.schema';

describe('Calculations Engine', () => {
  const baseInput: FootprintInput = {
    transport: 'walking_biking',
    electricityMonthlyKwh: 0,
    gasMonthlyTherms: 0,
    diet: 'vegan',
    waste: 'low',
    weeklyTravelFrequency: 0,
  };

  it('calculates minimum footprint for vegan, zero waste, zero energy, zero transport', () => {
    const result = calculateFootprint(baseInput);
    // Vegan diet = 1500, Low waste = 200 => total 1700
    expect(result.totalEmissionsKg).toBe(1700);
  });

  it('calculates average footprint correctly', () => {
    const input: FootprintInput = {
      transport: 'car',
      electricityMonthlyKwh: 500,
      gasMonthlyTherms: 50,
      diet: 'average',
      waste: 'average',
      weeklyTravelFrequency: 100, // 100 miles/week
    };

    const result = calculateFootprint(input);
    
    // Transport: 100 * 0.4 * 52 = 2080
    // Electricity: 500 * 0.4 * 12 = 2400
    // Gas: 50 * 5.3 * 12 = 3180
    // Diet: 2500
    // Waste: 600
    // Total: 10760

    expect(result.breakdown.transport).toBe(2080);
    expect(result.breakdown.electricity).toBe(2400);
    expect(result.breakdown.gas).toBe(3180);
    expect(result.breakdown.diet).toBe(2500);
    expect(result.breakdown.waste).toBe(600);
    expect(result.totalEmissionsKg).toBe(10760);
    
    // Top drivers: Gas (3180), Diet (2500), Electricity (2400)
    expect(result.topDrivers).toEqual(['gas', 'diet', 'electricity']);
  });

  it('calculates potential savings', () => {
    const input: FootprintInput = {
      ...baseInput,
      transport: 'car',
      weeklyTravelFrequency: 100,
    };
    
    const savings = calculatePotentialSavings(input);
    expect(savings.transport).toBe(2080); // Moving from car to zero emissions
  });
});

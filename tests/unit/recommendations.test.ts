import { describe, it, expect } from 'vitest';
import { generateRecommendations } from '../../src/lib/recommendations';
import { FootprintInput } from '../../src/schemas/footprint.schema';

describe('Recommendations Engine', () => {
  it('recommends meatless days for meat-heavy diets', () => {
    const input: FootprintInput = {
      transport: 'walking_biking',
      electricityMonthlyKwh: 0,
      gasMonthlyTherms: 0,
      diet: 'meat_heavy',
      waste: 'low',
    };
    const recs = generateRecommendations(input);
    expect(recs.some(r => r.id === 'diet_meatless_days')).toBe(true);
  });

  it('recommends public transit for heavy car users', () => {
    const input: FootprintInput = {
      transport: 'car',
      electricityMonthlyKwh: 0,
      gasMonthlyTherms: 0,
      weeklyTravelFrequency: 100, // > 20
      diet: 'vegan',
      waste: 'low',
    };
    const recs = generateRecommendations(input);
    expect(recs.some(r => r.id === 'transport_public')).toBe(true);
  });

  it('limits to top 4 recommendations', () => {
    const heavyInput: FootprintInput = {
      transport: 'car',
      weeklyTravelFrequency: 200,
      electricityMonthlyKwh: 1000,
      gasMonthlyTherms: 100,
      diet: 'meat_heavy',
      waste: 'high',
    };
    const recs = generateRecommendations(heavyInput);
    expect(recs.length).toBeLessThanOrEqual(4);
  });

  it('provides generic fallback if no other recommendations apply', () => {
    const perfectInput: FootprintInput = {
      transport: 'walking_biking',
      weeklyTravelFrequency: 0,
      electricityMonthlyKwh: 0,
      gasMonthlyTherms: 0,
      diet: 'vegan',
      waste: 'low',
    };
    const recs = generateRecommendations(perfectInput);
    expect(recs.some(r => r.id === 'general_buy_less')).toBe(true);
  });
});

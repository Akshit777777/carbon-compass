export const EMISSION_FACTORS = {
  // Transport (kg CO2e per mile)
  transport: {
    car: 0.4,
    public_transit: 0.14,
    walking_biking: 0,
  },
  
  // Home Energy
  electricityPerKwh: 0.4, // kg CO2e
  gasPerTherm: 5.3,       // kg CO2e

  // Diet (Annual kg CO2e)
  diet: {
    meat_heavy: 3300,
    average: 2500,
    vegetarian: 1700,
    vegan: 1500,
  },

  // Waste (Annual kg CO2e)
  waste: {
    high: 1000,
    average: 600,
    low: 200,
  }
} as const;

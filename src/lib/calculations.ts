import { FootprintInput } from '../schemas/footprint.schema';
import { CalculationResult } from '../schemas/storage.schema';
import { EMISSION_FACTORS } from './constants';

const WEEKS_IN_YEAR = 52;
const MONTHS_IN_YEAR = 12;

export function calculateFootprint(input: FootprintInput): CalculationResult {
  // Transport (Annualized)
  const weeklyMiles = input.weeklyTravelFrequency || 0;
  const transportFactor = EMISSION_FACTORS.transport[input.transport];
  const transportEmissions = weeklyMiles * transportFactor * WEEKS_IN_YEAR;

  // Home Energy (Annualized)
  const electricityEmissions = (input.electricityMonthlyKwh || 0) * EMISSION_FACTORS.electricityPerKwh * MONTHS_IN_YEAR;
  const gasEmissions = (input.gasMonthlyTherms || 0) * EMISSION_FACTORS.gasPerTherm * MONTHS_IN_YEAR;

  // Diet & Waste (Already annualized)
  const dietEmissions = EMISSION_FACTORS.diet[input.diet];
  const wasteEmissions = EMISSION_FACTORS.waste[input.waste];

  const totalEmissionsKg = 
    transportEmissions + 
    electricityEmissions + 
    gasEmissions + 
    dietEmissions + 
    wasteEmissions;

  const breakdown = {
    transport: transportEmissions,
    electricity: electricityEmissions,
    gas: gasEmissions,
    diet: dietEmissions,
    waste: wasteEmissions,
  };

  // Determine top drivers
  const topDrivers = Object.entries(breakdown)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([key]) => key);

  return {
    totalEmissionsKg,
    breakdown,
    topDrivers,
  };
}

/**
 * Calculates potential savings if the user adopted the best practices.
 */
export function calculatePotentialSavings(
  input: FootprintInput,
  currentBreakdown?: Record<string, number>
): Record<string, number> {
  const current = currentBreakdown || calculateFootprint(input).breakdown;
  const savings: Record<string, number> = {};

  // Potential savings for transport: switch to walking/biking
  savings.transport = current.transport - 0;

  // Electricity: Assume 20% reduction through efficiency
  savings.electricity = current.electricity * 0.2;

  // Gas: Assume 20% reduction
  savings.gas = current.gas * 0.2;

  // Diet: Switch to vegan
  savings.diet = current.diet - EMISSION_FACTORS.diet.vegan;

  // Waste: Switch to low waste
  savings.waste = current.waste - EMISSION_FACTORS.waste.low;

  return savings;
}

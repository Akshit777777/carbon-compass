import { FootprintInput } from '../schemas/footprint.schema';
import { calculatePotentialSavings, calculateFootprint } from './calculations';

export interface Recommendation {
  id: string;
  category: string;
  title: string;
  description: string;
  potentialSavingsKg: number;
}

export function generateRecommendations(input: FootprintInput): Recommendation[] {
  const result = calculateFootprint(input);
  const savings = calculatePotentialSavings(input, result.breakdown);
  
  const allRecommendations: Recommendation[] = [];

  // Diet
  if (input.diet === 'meat_heavy' || input.diet === 'average') {
    allRecommendations.push({
      id: 'diet_meatless_days',
      category: 'diet',
      title: 'Swap 3 meals to plant-based this week',
      description: 'Replacing beef or lamb with plant-based proteins for just a few meals has an outsized impact on land and water use.',
      potentialSavingsKg: (savings.diet || 0) * 0.4,
    });
  }

  // Transport
  if (input.transport === 'car' && (input.weeklyTravelFrequency || 0) > 20) {
    allRecommendations.push({
      id: 'transport_public',
      category: 'transport',
      title: 'Swap 2 Car Trips for Transit',
      description: 'Taking the bus or train just twice a week reduces tailpipe emissions and reduces traffic.',
      potentialSavingsKg: (savings.transport || 0) * 0.3,
    });
  }

  // Electricity
  if ((input.electricityMonthlyKwh || 0) > 600) {
    allRecommendations.push({
      id: 'energy_vampires',
      category: 'energy',
      title: 'Slay Energy Vampires',
      description: 'Unplug devices when not in use. Standby power can account for up to 10% of home electricity.',
      potentialSavingsKg: (savings.electricity || 0) * 0.1,
    });
    allRecommendations.push({
      id: 'energy_led',
      category: 'energy',
      title: 'Upgrade to LED',
      description: 'Replacing your 5 most used bulbs with LEDs can noticeably lower your monthly energy draw.',
      potentialSavingsKg: (savings.electricity || 0) * 0.15,
    });
  }

  // Gas
  if ((input.gasMonthlyTherms || 0) > 40) {
    allRecommendations.push({
      id: 'gas_thermostat',
      category: 'energy',
      title: 'Adjust Your Thermostat',
      description: 'Lowering your thermostat by just 2 degrees in winter saves significant heating energy.',
      potentialSavingsKg: (savings.gas || 0) * 0.1,
    });
  }

  // Waste
  if (input.waste === 'high' || input.waste === 'average') {
    allRecommendations.push({
      id: 'waste_compost',
      category: 'general',
      title: 'Start a Small Compost',
      description: 'Composting food scraps keeps methane-producing organic waste out of landfills.',
      potentialSavingsKg: (savings.waste || 0) * 0.5,
    });
  }

  // General fallbacks if input is already super low
  allRecommendations.push({
    id: 'general_buy_less',
    category: 'general',
    title: 'Delay one non-essential purchase',
    description: 'Manufacturing and shipping new goods creates hidden emissions. Borrowing or buying second-hand eliminates them.',
    potentialSavingsKg: 50,
  });

  // Focus primarily on the top 3 drivers
  const topDriversSet = new Set(result.topDrivers);
  const prioritized = allRecommendations.filter(
    (r) => topDriversSet.has(r.category) || r.category === 'general'
  );

  // Rank by highest impact, take top 4
  return prioritized
    .sort((a, b) => b.potentialSavingsKg - a.potentialSavingsKg)
    .slice(0, 4);
}

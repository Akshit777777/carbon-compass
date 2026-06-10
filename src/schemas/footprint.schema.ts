import { z } from 'zod';

export const TRANSPORT_MODES = ['car', 'public_transit', 'walking_biking'] as const;
export const DIET_TYPES = ['meat_heavy', 'average', 'vegetarian', 'vegan'] as const;
export const WASTE_LEVELS = ['high', 'average', 'low'] as const;

export const footprintInputSchema = z.object({
  transport: z.enum(TRANSPORT_MODES, {
    message: 'Please select a primary mode of transport.',
  }),
  electricityMonthlyKwh: z.number({
    message: 'Please provide a valid number.',
  })
    .min(0, 'Cannot be negative.')
    .max(20000, 'Value exceeds realistic limits.'),
  gasMonthlyTherms: z.number({
    message: 'Please provide a valid number.',
  })
    .min(0, 'Cannot be negative.')
    .max(5000, 'Value exceeds realistic limits.'),
  diet: z.enum(DIET_TYPES, {
    message: 'Please select a dietary preference.',
  }),
  waste: z.enum(WASTE_LEVELS, {
    message: 'Please select a waste habit.',
  }),
  weeklyTravelFrequency: z.number({
    message: 'Please provide a valid number.',
  })
    .min(0, 'Cannot be negative.')
    .max(1000, 'Value exceeds realistic limits.')
    .optional(),
});

export type FootprintInput = z.infer<typeof footprintInputSchema>;

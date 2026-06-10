import { z } from 'zod';
import { footprintInputSchema } from './footprint.schema';

export const calculationResultSchema = z.object({
  totalEmissionsKg: z.number().nonnegative(),
  breakdown: z.object({
    transport: z.number().nonnegative(),
    electricity: z.number().nonnegative(),
    gas: z.number().nonnegative(),
    diet: z.number().nonnegative(),
    waste: z.number().nonnegative(),
  }),
  topDrivers: z.array(z.string()).max(3),
});

export const snapshotSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  inputs: footprintInputSchema,
  results: calculationResultSchema,
});

export const storageSchema = z.object({
  snapshots: z.array(snapshotSchema).default([]),
  latestInput: footprintInputSchema.nullable().default(null),
});

export type Snapshot = z.infer<typeof snapshotSchema>;
export type CalculationResult = z.infer<typeof calculationResultSchema>;
export type AppStorage = z.infer<typeof storageSchema>;

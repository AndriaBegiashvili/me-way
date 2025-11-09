import { z } from "zod";

export const CarSchema = z.object({
  id: z.string(),
  make: z.string(),
  model: z.string(),
  year: z.number().int().gte(1980).lte(2100),
  seats: z.number().int().gte(1).lte(9),
  transmission: z.enum(["manual", "automatic"]),
  dailyPrice: z.number().nonnegative(),
  imageUrl: z.string().url().optional(),
  fuel: z.enum(["petrol", "diesel", "hybrid", "electric"]).default("petrol"),
  available: z.boolean().default(true),
});

export type Car = z.infer<typeof CarSchema>;

export const CarFilterSchema = z.object({
  q: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  seats: z.number().int().optional(),
  transmission: z.enum(["manual", "automatic"]).optional(),
});
export type CarFilter = z.infer<typeof CarFilterSchema>;

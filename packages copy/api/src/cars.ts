import { http } from "./http";
import { Car, CarFilter, CarFilterSchema, CarSchema } from "@car/utils";
import { z } from "zod";

const CarsResponseSchema = z.object({
  items: z.array(CarSchema),
  total: z.number(),
});

export type CarsResponse = z.infer<typeof CarsResponseSchema>;

// Example: GET /cars?seats=4&minPrice=20
export async function listCars(filter: CarFilter = {}): Promise<CarsResponse> {
  // Validate filter shape
  const parsed = CarFilterSchema.partial().parse(filter);

  const data = await http<unknown>("/cars", {
    search: {
      q: parsed.q,
      seats: parsed.seats,
      minPrice: parsed.minPrice,
      maxPrice: parsed.maxPrice,
      transmission: parsed.transmission,
    },
  });

  return CarsResponseSchema.parse(data);
}

// Example: GET /cars/:id
export async function getCar(id: string): Promise<Car> {
  const data = await http<unknown>(`/cars/${id}`);
  return CarSchema.parse(data);
}

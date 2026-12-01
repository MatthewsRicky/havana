import { z } from "zod";

export const reservationSchema = z.object({
  location: z.enum(["Nairobi", "Diani"]),
  date: z.string().min(1, "Please select a date."),
  time: z.string().min(1, "Please select a time."),
  guests: z.number().int().min(1).max(30),
  occasion: z.string().max(100).optional(),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.union([z.string().email(), z.literal("")]).optional(),
  requests: z.string().max(1000).optional(),
  website: z.string().optional(), // Honeypot field for basic bot filtering
});

export type ReservationInput = z.infer<typeof reservationSchema>;

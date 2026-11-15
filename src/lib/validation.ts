import { z } from "zod";
import { isWithinCostSharingCap } from "./pricing";

function isAtLeast18(dob: Date): boolean {
  const today = new Date();
  const age = new Date(today.getTime() - dob.getTime()).getUTCFullYear() - 1970;
  return age >= 18;
}

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(100),
    email: z.string().trim().toLowerCase().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    dateOfBirth: z.coerce.date({ message: "Please enter a valid date of birth" }),
    phone: z.string().trim().max(30).optional().or(z.literal("")),
  })
  .refine((data) => isAtLeast18(data.dateOfBirth), {
    message: "You must be at least 18 years old to register",
    path: ["dateOfBirth"],
  });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1, "Password is required"),
});

export const tripSchema = z
  .object({
    origin: z.string().trim().min(2, "Please enter a departure location").max(120),
    destination: z.string().trim().min(2, "Please enter a destination").max(120),
    departureAt: z.coerce.date({ message: "Please enter a valid date and time" }),
    isRecurring: z.coerce.boolean().default(false),
    recurrenceDays: z.array(z.number().min(0).max(6)).optional(),
    seatsTotal: z.coerce.number().int().min(1, "At least 1 seat is required").max(8),
    estimatedTripCost: z.coerce
      .number()
      .min(0.5, "Please enter the estimated cost of the trip (fuel, tolls, etc.)"),
    pricePerSeat: z.coerce.number().min(0, "Price per seat cannot be negative"),
    notes: z.string().trim().max(500).optional().or(z.literal("")),
    licenceConfirmed: z.coerce.boolean(),
    insuranceConfirmed: z.coerce.boolean(),
  })
  .refine((data) => data.departureAt.getTime() > Date.now() - 5 * 60 * 1000, {
    message: "Departure time must be in the future",
    path: ["departureAt"],
  })
  .refine(
    (data) => isWithinCostSharingCap(data.pricePerSeat, data.seatsTotal, data.estimatedTripCost),
    {
      message:
        "The total you'd collect from passengers can't be more than the trip's estimated cost. " +
        "Charging more would turn this into a licensed passenger service — see Safety & Regulation.",
      path: ["pricePerSeat"],
    }
  )
  .refine((data) => data.licenceConfirmed, {
    message: "You must confirm you hold a valid full driving licence",
    path: ["licenceConfirmed"],
  })
  .refine((data) => data.insuranceConfirmed, {
    message: "You must confirm your motor insurance covers carrying passengers for cost-sharing",
    path: ["insuranceConfirmed"],
  });

export const bookingSchema = z.object({
  tripId: z.string().min(1),
  seats: z.coerce.number().int().min(1).max(8),
});

export const messageSchema = z.object({
  tripId: z.string().min(1),
  body: z.string().trim().min(1, "Message cannot be empty").max(2000),
});

export const reviewSchema = z.object({
  tripId: z.string().min(1),
  rateeId: z.string().min(1),
  score: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const reportSchema = z.object({
  targetType: z.enum(["TRIP", "USER"]),
  tripId: z.string().optional(),
  targetUserId: z.string().optional(),
  reason: z.string().trim().min(3, "Please tell us what's wrong").max(200),
  details: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const cookieConsentSchema = z.object({
  necessary: z.literal(true),
  analytics: z.boolean(),
  marketing: z.boolean(),
});

import { z } from "zod";

const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;

export const reservationSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be under 60 characters")
    .trim(),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit phone number")
    .max(15, "Phone number is too long")
    .refine((val) => phoneRegex.test(val.replace(/\s+/g, "")), {
      message: "Please enter a valid Indian mobile number (e.g., 9820012345)",
    }),
  email: z
    .string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  date: z.string().min(1, "Please select a date for your visit"),
  time: z.string().min(1, "Please select your preferred time slot"),
  guests: z
    .number({ invalid_type_error: "Please select number of guests" })
    .min(1, "Minimum 1 guest required")
    .max(20, "For parties larger than 20, please call our events desk directly"),
  seatingArea: z.enum(["any", "indoor", "terrace", "bar"], {
    errorMap: () => ({ message: "Please choose a seating area" }),
  }).default("any"),
  occasion: z.string().optional(),
  message: z.string().max(500, "Message must be under 500 characters").optional(),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type ReservationFormData = z.infer<typeof reservationSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be under 60 characters")
    .trim(),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit phone number")
    .refine((val) => phoneRegex.test(val.replace(/\s+/g, "")), {
      message: "Please enter a valid Indian mobile number",
    }),
  email: z.string().email("Please enter a valid email address").trim(),
  subject: z
    .string()
    .min(3, "Please enter a subject")
    .max(100, "Subject too long"),
  message: z
    .string()
    .min(10, "Please enter at least 10 characters")
    .max(1000, "Message must be under 1000 characters"),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

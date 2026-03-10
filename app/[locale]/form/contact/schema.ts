import { z } from "zod";

export const contactSchema = z.object({
  // Personal info
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone_number: z
    .string()
    .optional()
    .refine((val) => !val || /^\+?[\d\s\-().]{10,}$/.test(val), {
      message: "Invalid phone number",
    }),
  preferred_contact: z.enum(["email", "phone", "text"]),
  church_member: z.enum(["yes", "no"]).optional(),

  // Request
  reason: z.enum([
    "confession",
    "pastoral_counseling",
    "prayer_request",
    "sick_visit",
    "marriage_inquiry",
    "baptism_inquiry",
    "general_question",
    "other",
  ]),
  is_urgent: z.enum(["yes", "no"]).optional(),
  message: z.string().min(10, "Please provide at least a brief message (10 characters minimum)"),

  // Availability (optional)
  preferred_day: z.enum(["weekdays", "weekends", "any"]).optional(),
  preferred_time: z.enum(["morning", "afternoon", "evening", "any"]).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type ContactFormErrors = Partial<Record<keyof ContactFormData, string[]>>;

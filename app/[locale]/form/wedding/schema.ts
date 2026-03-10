import { z } from "zod";

export const weddingSchema = z.object({
  // Groom
  groom_first_name: z.string().min(1, "Groom's first name is required"),
  groom_last_name: z.string().min(1, "Groom's last name is required"),
  groom_date_of_birth: z
    .string()
    .min(1, "Groom's date of birth is required")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(val) < today;
    }, { message: "Date of birth cannot be in the future" }),
  groom_place_of_birth: z.string().optional(),
  groom_church_member: z.enum(["yes", "no"]).optional(),

  // Bride
  bride_first_name: z.string().min(1, "Bride's first name is required"),
  bride_last_name: z.string().min(1, "Bride's last name is required"),
  bride_date_of_birth: z
    .string()
    .min(1, "Bride's date of birth is required")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(val) < today;
    }, { message: "Date of birth cannot be in the future" }),
  bride_place_of_birth: z.string().optional(),
  bride_church_member: z.enum(["yes", "no"]).optional(),

  // Wedding details
  expected_wedding_date: z
    .string()
    .min(1, "Expected wedding date is required")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(val) >= today;
    }, { message: "Wedding date cannot be in the past" }),
  ceremony_type: z.enum(["church", "civil", "both"]),

  // Sponsors / witnesses (optional)
  sponsor1_first_name: z.string().optional(),
  sponsor1_last_name: z.string().optional(),
  sponsor2_first_name: z.string().optional(),
  sponsor2_last_name: z.string().optional(),

  // Contact (primary — one person for the couple)
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone_number: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\+?[\d\s\-().]{10,}$/, "Invalid phone number"),
  preferred_contact: z.enum(["email", "phone", "text"]),

  // Address (optional)
  street_address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zip_code: z
    .string()
    .optional()
    .refine((val) => !val || /^\d{5}(-\d{4})?$/.test(val), {
      message: "Invalid zip code",
    }),
  country: z.string().optional(),

  // Notes
  additional_note: z.string().optional(),
});

export type WeddingFormData = z.infer<typeof weddingSchema>;
export type WeddingFormErrors = Partial<Record<keyof WeddingFormData, string[]>>;

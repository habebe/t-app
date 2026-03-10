import { z } from "zod";

export const baptismSchema = z.object({
  // Child
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  date_of_birth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(val) < today;
    }, { message: "Date of birth cannot be in the future" }),
  place_of_birth: z.string().optional(),

  // Baptism
  expected_date_of_baptism: z
    .string()
    .min(1, "Expected baptism date is required")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(val) >= today;
    }, { message: "Expected baptism date cannot be in the past" }),

  // Father
  father_first_name: z.string().min(1, "Father's first name is required"),
  father_last_name: z.string().min(1, "Father's last name is required"),

  // Mother
  mother_first_name: z.string().min(1, "Mother's first name is required"),
  mother_last_name: z.string().min(1, "Mother's last name is required"),

  // Godparents (optional)
  godfather_first_name: z.string().optional(),
  godfather_last_name: z.string().optional(),
  godmother_first_name: z.string().optional(),
  godmother_last_name: z.string().optional(),

  // Contact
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

  // Membership
  church_member: z.enum(["yes", "no"]).optional(),

  // Notes
  additional_note: z.string().optional(),
});

export type BaptismFormData = z.infer<typeof baptismSchema>;
export type BaptismFormErrors = Partial<Record<keyof BaptismFormData, string[]>>;

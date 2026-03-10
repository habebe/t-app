import { z } from "zod";

export const childSchema = z.object({
  first_name: z.string().min(1, "Child's first name is required"),
  last_name: z.string().min(1, "Child's last name is required"),
  date_of_birth: z
    .string()
    .min(1, "Child's date of birth is required")
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(val) < today;
    }, { message: "Date of birth cannot be in the future" })
    .refine((val) => {
      const dob = new Date(val);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
      }
      return age < 18;
    }, { message: "Child must be under 18 years old" }),
});

export type ChildData = z.infer<typeof childSchema>;
export type ChildErrors = Partial<Record<keyof ChildData, string[]>>;

export const memberRegistrationSchema = z
  .object({
    // Primary member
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
    gender: z.enum(["male", "female"]),

    // Marital status
    is_married: z.enum(["yes", "no"]),

    // Spouse (conditionally required when is_married === "yes")
    spouse_first_name: z.string().optional(),
    spouse_last_name: z.string().optional(),
    spouse_date_of_birth: z.string().optional(),
    spouse_gender: z.enum(["male", "female"]).optional(),

    // Contact
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    phone_number: z
      .string()
      .min(1, "Phone number is required")
      .regex(/^\+?[\d\s\-().]{10,}$/, "Invalid phone number"),
    preferred_contact: z.enum(["email", "phone", "text"]),

    // Address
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

    // Children — serialized as JSON from hidden input
    children_json: z.string().optional(),

    // Notes
    additional_note: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.is_married === "yes") {
      if (!data.spouse_first_name?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Spouse's first name is required",
          path: ["spouse_first_name"],
        });
      }
      if (!data.spouse_last_name?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Spouse's last name is required",
          path: ["spouse_last_name"],
        });
      }
    }

    if (data.children_json && data.children_json !== "[]") {
      try {
        const children = JSON.parse(data.children_json) as unknown[];
        children.forEach((child, index) => {
          const result = childSchema.safeParse(child);
          if (!result.success) {
            result.error.issues.forEach((issue) => {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: issue.message,
                path: [`children[${index}].${String(issue.path[0])}`],
              });
            });
          }
        });
      } catch {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid children data",
          path: ["children_json"],
        });
      }
    }
  });

export type MemberRegistrationFormData = z.infer<typeof memberRegistrationSchema>;
export type MemberRegistrationFormErrors = Partial<
  Record<keyof MemberRegistrationFormData | string, string[]>
>;

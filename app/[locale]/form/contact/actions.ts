"use server";

import { headers } from "next/headers";
import { contactSchema, ContactFormErrors } from "./schema";

export type FormState = {
  errors: ContactFormErrors;
  success: boolean;
  values?: Record<string, string>;
};

async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0].trim() ??
    h.get("x-real-ip") ??
    "unknown"
  );
}

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

  const result = contactSchema.safeParse(raw);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors as ContactFormErrors,
      success: false,
      values: raw,
    };
  }

  const submittedIp = await getClientIp();

  // TODO: persist result.data + submittedIp to database / send email to priest
  console.log("Contact form submitted:", { ...result.data, submittedIp });

  return { errors: {}, success: true };
}

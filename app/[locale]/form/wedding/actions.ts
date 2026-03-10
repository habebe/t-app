"use server";

import { headers } from "next/headers";
import { weddingSchema, WeddingFormErrors } from "./schema";

async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0].trim() ??
    h.get("x-real-ip") ??
    "unknown"
  );
}

export type FormState = {
  errors: WeddingFormErrors;
  success: boolean;
};

export async function submitWeddingForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

  const result = weddingSchema.safeParse(raw);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors as WeddingFormErrors,
      success: false,
    };
  }

  const submittedIp = await getClientIp();

  // TODO: persist result.data + submittedIp to database
  console.log("Wedding form submitted:", { ...result.data, submittedIp });

  return { errors: {}, success: true };
}

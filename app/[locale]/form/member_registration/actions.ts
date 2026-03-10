"use server";

import { headers } from "next/headers";
import { memberRegistrationSchema, MemberRegistrationFormErrors } from "./schema";

async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0].trim() ??
    h.get("x-real-ip") ??
    "unknown"
  );
}

export type FormState = {
  errors: MemberRegistrationFormErrors;
  success: boolean;
};

export async function submitMemberRegistrationForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

  const result = memberRegistrationSchema.safeParse(raw);

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors as MemberRegistrationFormErrors;
    // Also capture nested path errors (e.g. children[0].first_name)
    result.error.issues.forEach((issue) => {
      const path = issue.path.join(".");
      if (path && !fieldErrors[path as keyof MemberRegistrationFormErrors]) {
        (fieldErrors as Record<string, string[]>)[path] = [issue.message];
      }
    });
    return { errors: fieldErrors, success: false };
  }

  const submittedIp = await getClientIp();

  // TODO: persist result.data + submittedIp to database
  console.log("Member registration submitted:", { ...result.data, submittedIp });

  return { errors: {}, success: true };
}

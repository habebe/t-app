"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { submitBaptismForm } from "./actions";
import { baptismSchema, BaptismFormErrors } from "./schema";

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
  "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

function inputClass(hasError: boolean) {
  return `block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 ${
    hasError ? "outline-red-500" : "outline-white/10"
  } placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6`;
}

const SELECT =
  "col-start-1 row-start-1 w-full appearance-none rounded-md bg-white/5 py-1.5 pr-8 pl-3 text-base text-white outline-1 -outline-offset-1 outline-white/10 *:bg-gray-800 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6";

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="border-b border-white/10 pb-3">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
        {title}
      </h2>
    </div>
  );
}

function Label({ htmlFor, text, required }: { htmlFor: string; text: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm/6 font-medium text-white">
      {text}
      {required && <span className="ml-1 text-red-400">*</span>}
    </label>
  );
}

function FieldError({ errors, field }: { errors: BaptismFormErrors; field: keyof BaptismFormErrors }) {
  const msg = errors[field]?.[0];
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-400">{msg}</p>;
}

export default function BaptismForm() {
  const tForm = useTranslations("form");
  const tFormBaptism = useTranslations("form_baptism");

  const [errors, setErrors] = useState<BaptismFormErrors>({});
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());

    // Client-side validation — form values are preserved on error
    const result = baptismSchema.safeParse(raw);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors as BaptismFormErrors);
      return;
    }

    setErrors({});
    startTransition(async () => {
      const state = await submitBaptismForm({ errors: {}, success: false }, formData);
      if (state.success) {
        setSuccess(true);
      } else {
        setErrors(state.errors);
      }
    });
  }

  const e = errors;

  if (success) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
        <div className="text-center">
          <CheckCircleIcon className="mx-auto h-16 w-16 text-green-400" />
          <h2 className="mt-4 text-xl font-bold text-white">Request Submitted</h2>
          <p className="mt-2 text-sm text-gray-400">
            We have received your baptism request. We will be in touch soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white">{tFormBaptism("baptism")}</h1>
          <p className="mt-1 text-xs text-gray-400">{tForm("required_fields_note")}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-10">

          {/* ── Child's Information ── */}
          <div className="space-y-6">
            <SectionHeading title={tFormBaptism("childs_information")} />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="first_name" text={tForm("first_name")} required />
                <div className="mt-2">
                  <input id="first_name" name="first_name" type="text" autoComplete="given-name" className={inputClass(!!e.first_name)} />
                </div>
                <FieldError errors={e} field="first_name" />
              </div>
              <div>
                <Label htmlFor="last_name" text={tForm("last_name")} required />
                <div className="mt-2">
                  <input id="last_name" name="last_name" type="text" autoComplete="family-name" className={inputClass(!!e.last_name)} />
                </div>
                <FieldError errors={e} field="last_name" />
              </div>
              <div>
                <Label htmlFor="date_of_birth" text={tForm("date_of_birth")} required />
                <div className="mt-2">
                  <input id="date_of_birth" name="date_of_birth" type="date" autoComplete="bday" className={inputClass(!!e.date_of_birth)} />
                </div>
                <FieldError errors={e} field="date_of_birth" />
              </div>
              <div>
                <Label htmlFor="place_of_birth" text={tForm("place_of_birth")} />
                <div className="mt-2">
                  <input id="place_of_birth" name="place_of_birth" type="text" placeholder="City, Country" className={inputClass(false)} />
                </div>
              </div>
            </div>
          </div>

          {/* ── Baptism Details ── */}
          <div className="space-y-6">
            <SectionHeading title={tFormBaptism("baptism_details")} />
            <div className="max-w-xs">
              <Label htmlFor="expected_date_of_baptism" text={tFormBaptism("expected_date_of_baptism")} required />
              <div className="mt-2">
                <input id="expected_date_of_baptism" name="expected_date_of_baptism" type="date" className={inputClass(!!e.expected_date_of_baptism)} />
              </div>
              <FieldError errors={e} field="expected_date_of_baptism" />
            </div>
          </div>

          {/* ── Parents' Information ── */}
          <div className="space-y-6">
            <SectionHeading title={tFormBaptism("parents_information")} />
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">{tForm("father")}</p>
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="father_first_name" text={tForm("first_name")} required />
                  <div className="mt-2">
                    <input id="father_first_name" name="father_first_name" type="text" className={inputClass(!!e.father_first_name)} />
                  </div>
                  <FieldError errors={e} field="father_first_name" />
                </div>
                <div>
                  <Label htmlFor="father_last_name" text={tForm("last_name")} required />
                  <div className="mt-2">
                    <input id="father_last_name" name="father_last_name" type="text" className={inputClass(!!e.father_last_name)} />
                  </div>
                  <FieldError errors={e} field="father_last_name" />
                </div>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">{tForm("mother")}</p>
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="mother_first_name" text={tForm("first_name")} required />
                  <div className="mt-2">
                    <input id="mother_first_name" name="mother_first_name" type="text" className={inputClass(!!e.mother_first_name)} />
                  </div>
                  <FieldError errors={e} field="mother_first_name" />
                </div>
                <div>
                  <Label htmlFor="mother_last_name" text={tForm("last_name")} required />
                  <div className="mt-2">
                    <input id="mother_last_name" name="mother_last_name" type="text" className={inputClass(!!e.mother_last_name)} />
                  </div>
                  <FieldError errors={e} field="mother_last_name" />
                </div>
              </div>
            </div>
          </div>

          {/* ── Godparents ── */}
          <div className="space-y-6">
            <SectionHeading title={tFormBaptism("godparents")} />
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">{tFormBaptism("godfather")}</p>
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="godfather_first_name" text={tForm("first_name")} />
                  <div className="mt-2">
                    <input id="godfather_first_name" name="godfather_first_name" type="text" className={inputClass(false)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="godfather_last_name" text={tForm("last_name")} />
                  <div className="mt-2">
                    <input id="godfather_last_name" name="godfather_last_name" type="text" className={inputClass(false)} />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">{tFormBaptism("godmother")}</p>
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="godmother_first_name" text={tForm("first_name")} />
                  <div className="mt-2">
                    <input id="godmother_first_name" name="godmother_first_name" type="text" className={inputClass(false)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="godmother_last_name" text={tForm("last_name")} />
                  <div className="mt-2">
                    <input id="godmother_last_name" name="godmother_last_name" type="text" className={inputClass(false)} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Contact & Address ── */}
          <div className="space-y-6">
            <SectionHeading title={tFormBaptism("contact_address")} />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="email" text={tForm("email")} required />
                <div className="mt-2">
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="name@example.com" className={inputClass(!!e.email)} />
                </div>
                <FieldError errors={e} field="email" />
              </div>
              <div>
                <Label htmlFor="phone_number" text={tForm("phone_number")} required />
                <div className="mt-2">
                  <input id="phone_number" name="phone_number" type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={inputClass(!!e.phone_number)} />
                </div>
                <FieldError errors={e} field="phone_number" />
              </div>
            </div>

            <div>
              <p className="text-sm/6 font-medium text-white">{tForm("preferred_contact")}</p>
              <div className="mt-3 flex flex-wrap gap-6">
                {(["email", "phone", "text"] as const).map((value) => (
                  <div key={value} className="flex items-center gap-x-2">
                    <input
                      id={`contact-${value}`}
                      name="preferred_contact"
                      type="radio"
                      value={value}
                      defaultChecked={value === "email"}
                      className="relative size-5 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    />
                    <label htmlFor={`contact-${value}`} className="text-sm text-white">
                      {tForm(`preferred_contact_${value}` as any)}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="street_address" text={tForm("street_address")} />
              <div className="mt-2">
                <input id="street_address" name="street_address" type="text" autoComplete="street-address" className={inputClass(false)} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
              <div>
                <Label htmlFor="city" text={tForm("city")} />
                <div className="mt-2">
                  <input id="city" name="city" type="text" autoComplete="address-level2" className={inputClass(false)} />
                </div>
              </div>
              <div>
                <Label htmlFor="state" text={tForm("state")} />
                <div className="mt-2 grid grid-cols-1">
                  <select id="state" name="state" autoComplete="address-level1" className={SELECT}>
                    <option value="">— Select —</option>
                    {US_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDownIcon aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400" />
                </div>
              </div>
              <div>
                <Label htmlFor="zip_code" text={tForm("zip_code")} />
                <div className="mt-2">
                  <input id="zip_code" name="zip_code" type="text" autoComplete="postal-code" placeholder="75041" className={inputClass(!!e.zip_code)} />
                </div>
                <FieldError errors={e} field="zip_code" />
              </div>
            </div>

            <div className="sm:max-w-xs">
              <Label htmlFor="country" text={tForm("country")} />
              <div className="mt-2 grid grid-cols-1">
                <select id="country" name="country" autoComplete="country-name" className={SELECT}>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="MX">Mexico</option>
                  <option value="ET">Ethiopia</option>
                  <option value="ER">Eritrea</option>
                </select>
                <ChevronDownIcon aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400" />
              </div>
            </div>
          </div>

          {/* ── Church Membership ── */}
          <div className="space-y-6">
            <SectionHeading title={tFormBaptism("church_membership")} />
            <div>
              <p className="text-sm/6 font-medium text-white">{tForm("church_member")}</p>
              <div className="mt-3 flex gap-6">
                {(["yes", "no"] as const).map((value) => (
                  <div key={value} className="flex items-center gap-x-2">
                    <input
                      id={`member-${value}`}
                      name="church_member"
                      type="radio"
                      value={value}
                      className="relative size-5 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    />
                    <label htmlFor={`member-${value}`} className="text-sm text-white">
                      {tForm(value)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Additional Notes ── */}
          <div className="space-y-6">
            <SectionHeading title={tForm("additional_note")} />
            <textarea
              id="additional_note"
              name="additional_note"
              rows={4}
              placeholder={tForm("anything_we_should_know")}
              className={`${inputClass(false)} resize-none`}
            />
          </div>

          {/* ── Buttons ── */}
          <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              className="w-full rounded-md px-4 py-2.5 text-sm font-semibold text-gray-300 ring-1 ring-white/10 hover:bg-white/5 transition-colors sm:w-auto"
            >
              {tForm("cancel")}
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-md bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto"
            >
              {isPending ? "Submitting…" : tForm("submit")}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { submitWeddingForm } from "./actions";
import { weddingSchema, WeddingFormErrors } from "./schema";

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

function SubHeading({ title }: { title: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{title}</p>
  );
}

function Label({
  htmlFor,
  text,
  required,
}: {
  htmlFor: string;
  text: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm/6 font-medium text-white">
      {text}
      {required && <span className="ml-1 text-red-400">*</span>}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-red-400">{message}</p>;
}

export default function WeddingForm() {
  const tForm = useTranslations("form");
  const tW = useTranslations("form_wedding");

  const [errors, setErrors] = useState<WeddingFormErrors>({});
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());

    const result = weddingSchema.safeParse(raw);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors as WeddingFormErrors);
      return;
    }

    setErrors({});
    startTransition(async () => {
      const state = await submitWeddingForm({ errors: {}, success: false }, formData);
      if (state.success) {
        setSuccess(true);
      } else {
        setErrors(state.errors);
      }
    });
  }

  const err = errors;

  if (success) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
        <div className="text-center">
          <CheckCircleIcon className="mx-auto h-16 w-16 text-green-400" />
          <h2 className="mt-4 text-xl font-bold text-white">{tW("confirmation_title")}</h2>
          <p className="mt-2 text-sm text-gray-400">{tW("confirmation_message")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white">{tW("wedding_application")}</h1>
          <p className="mt-2 text-sm text-gray-400">{tW("wedding_note")}</p>
          <p className="mt-1 text-xs text-gray-500">{tForm("required_fields_note")}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-10">

          {/* ── Groom ── */}
          <div className="space-y-6">
            <SectionHeading title={tW("groom")} />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="groom_first_name" text={tForm("first_name")} required />
                <div className="mt-2">
                  <input
                    id="groom_first_name"
                    name="groom_first_name"
                    type="text"
                    className={inputClass(!!err.groom_first_name)}
                  />
                </div>
                <FieldError message={err.groom_first_name?.[0]} />
              </div>
              <div>
                <Label htmlFor="groom_last_name" text={tForm("last_name")} required />
                <div className="mt-2">
                  <input
                    id="groom_last_name"
                    name="groom_last_name"
                    type="text"
                    className={inputClass(!!err.groom_last_name)}
                  />
                </div>
                <FieldError message={err.groom_last_name?.[0]} />
              </div>
              <div>
                <Label htmlFor="groom_date_of_birth" text={tForm("date_of_birth")} required />
                <div className="mt-2">
                  <input
                    id="groom_date_of_birth"
                    name="groom_date_of_birth"
                    type="date"
                    className={inputClass(!!err.groom_date_of_birth)}
                  />
                </div>
                <FieldError message={err.groom_date_of_birth?.[0]} />
              </div>
              <div>
                <Label htmlFor="groom_place_of_birth" text={tForm("place_of_birth")} />
                <div className="mt-2">
                  <input
                    id="groom_place_of_birth"
                    name="groom_place_of_birth"
                    type="text"
                    placeholder="City, Country"
                    className={inputClass(false)}
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm/6 font-medium text-white">{tForm("church_member")}</p>
              <div className="mt-3 flex gap-6">
                {(["yes", "no"] as const).map((value) => (
                  <div key={value} className="flex items-center gap-x-2">
                    <input
                      id={`groom-member-${value}`}
                      name="groom_church_member"
                      type="radio"
                      value={value}
                      className="relative size-5 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    />
                    <label htmlFor={`groom-member-${value}`} className="text-sm text-white">
                      {tForm(value)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Bride ── */}
          <div className="space-y-6">
            <SectionHeading title={tW("bride")} />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="bride_first_name" text={tForm("first_name")} required />
                <div className="mt-2">
                  <input
                    id="bride_first_name"
                    name="bride_first_name"
                    type="text"
                    className={inputClass(!!err.bride_first_name)}
                  />
                </div>
                <FieldError message={err.bride_first_name?.[0]} />
              </div>
              <div>
                <Label htmlFor="bride_last_name" text={tForm("last_name")} required />
                <div className="mt-2">
                  <input
                    id="bride_last_name"
                    name="bride_last_name"
                    type="text"
                    className={inputClass(!!err.bride_last_name)}
                  />
                </div>
                <FieldError message={err.bride_last_name?.[0]} />
              </div>
              <div>
                <Label htmlFor="bride_date_of_birth" text={tForm("date_of_birth")} required />
                <div className="mt-2">
                  <input
                    id="bride_date_of_birth"
                    name="bride_date_of_birth"
                    type="date"
                    className={inputClass(!!err.bride_date_of_birth)}
                  />
                </div>
                <FieldError message={err.bride_date_of_birth?.[0]} />
              </div>
              <div>
                <Label htmlFor="bride_place_of_birth" text={tForm("place_of_birth")} />
                <div className="mt-2">
                  <input
                    id="bride_place_of_birth"
                    name="bride_place_of_birth"
                    type="text"
                    placeholder="City, Country"
                    className={inputClass(false)}
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm/6 font-medium text-white">{tForm("church_member")}</p>
              <div className="mt-3 flex gap-6">
                {(["yes", "no"] as const).map((value) => (
                  <div key={value} className="flex items-center gap-x-2">
                    <input
                      id={`bride-member-${value}`}
                      name="bride_church_member"
                      type="radio"
                      value={value}
                      className="relative size-5 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    />
                    <label htmlFor={`bride-member-${value}`} className="text-sm text-white">
                      {tForm(value)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Wedding Details ── */}
          <div className="space-y-6">
            <SectionHeading title={tW("wedding_details")} />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="expected_wedding_date" text={tW("expected_wedding_date")} required />
                <div className="mt-2">
                  <input
                    id="expected_wedding_date"
                    name="expected_wedding_date"
                    type="date"
                    className={inputClass(!!err.expected_wedding_date)}
                  />
                </div>
                <FieldError message={err.expected_wedding_date?.[0]} />
              </div>
              <div>
                <Label htmlFor="ceremony_type" text={tW("ceremony_type")} required />
                <div className="mt-2 grid grid-cols-1">
                  <select
                    id="ceremony_type"
                    name="ceremony_type"
                    className={SELECT}
                  >
                    <option value="">— Select —</option>
                    <option value="church">{tW("ceremony_church")}</option>
                    <option value="civil">{tW("ceremony_civil")}</option>
                    <option value="both">{tW("ceremony_both")}</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
                  />
                </div>
                <FieldError message={err.ceremony_type?.[0]} />
              </div>
            </div>
          </div>

          {/* ── Sponsors / Witnesses ── */}
          <div className="space-y-6">
            <SectionHeading title={tW("sponsors")} />
            <p className="text-sm text-gray-400">{tW("sponsors_note")}</p>
            <div className="space-y-4">
              {([1, 2] as const).map((n) => (
                <div key={n}>
                  <SubHeading title={`${tW("sponsor")} ${n}`} />
                  <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor={`sponsor${n}_first_name`} text={tForm("first_name")} />
                      <div className="mt-2">
                        <input
                          id={`sponsor${n}_first_name`}
                          name={`sponsor${n}_first_name`}
                          type="text"
                          className={inputClass(false)}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor={`sponsor${n}_last_name`} text={tForm("last_name")} />
                      <div className="mt-2">
                        <input
                          id={`sponsor${n}_last_name`}
                          name={`sponsor${n}_last_name`}
                          type="text"
                          className={inputClass(false)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Contact & Address ── */}
          <div className="space-y-6">
            <SectionHeading title="Contact &amp; Address" />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="email" text={tForm("email")} required />
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    className={inputClass(!!err.email)}
                  />
                </div>
                <FieldError message={err.email?.[0]} />
              </div>
              <div>
                <Label htmlFor="phone_number" text={tForm("phone_number")} required />
                <div className="mt-2">
                  <input
                    id="phone_number"
                    name="phone_number"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(555) 000-0000"
                    className={inputClass(!!err.phone_number)}
                  />
                </div>
                <FieldError message={err.phone_number?.[0]} />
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
                      {tForm(`preferred_contact_${value}` as Parameters<typeof tForm>[0])}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="street_address" text={tForm("street_address")} />
              <div className="mt-2">
                <input
                  id="street_address"
                  name="street_address"
                  type="text"
                  autoComplete="street-address"
                  className={inputClass(false)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3">
              <div>
                <Label htmlFor="city" text={tForm("city")} />
                <div className="mt-2">
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    className={inputClass(false)}
                  />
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
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="zip_code" text={tForm("zip_code")} />
                <div className="mt-2">
                  <input
                    id="zip_code"
                    name="zip_code"
                    type="text"
                    autoComplete="postal-code"
                    placeholder="75041"
                    className={inputClass(!!err.zip_code)}
                  />
                </div>
                <FieldError message={err.zip_code?.[0]} />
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
                <ChevronDownIcon
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
                />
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

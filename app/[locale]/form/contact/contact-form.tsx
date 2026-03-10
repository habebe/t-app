"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { submitContactForm } from "./actions";
import { contactSchema, ContactFormErrors } from "./schema";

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

function FieldError({
  errors,
  field,
}: {
  errors: ContactFormErrors;
  field: keyof ContactFormErrors;
}) {
  const msg = errors[field]?.[0];
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-400">{msg}</p>;
}

export default function ContactForm() {
  const tForm = useTranslations("form");
  const tContact = useTranslations("form_contact");

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());

    const result = contactSchema.safeParse(raw);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors as ContactFormErrors);
      return;
    }

    setErrors({});
    startTransition(async () => {
      const state = await submitContactForm(
        { errors: {}, success: false },
        formData
      );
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
          <h2 className="mt-4 text-xl font-bold text-white">
            {tContact("confirmation_title")}
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            {tContact("confirmation_message")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white">
            {tContact("contact_a_priest")}
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {tContact("contact_note")}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {tForm("required_fields_note")}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-10">

          {/* ── Your Information ── */}
          <div className="space-y-6">
            <SectionHeading title={tContact("your_information")} />
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="first_name" text={tForm("first_name")} required />
                <div className="mt-2">
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    autoComplete="given-name"
                    className={inputClass(!!err.first_name)}
                  />
                </div>
                <FieldError errors={err} field="first_name" />
              </div>
              <div>
                <Label htmlFor="last_name" text={tForm("last_name")} required />
                <div className="mt-2">
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    autoComplete="family-name"
                    className={inputClass(!!err.last_name)}
                  />
                </div>
                <FieldError errors={err} field="last_name" />
              </div>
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
                <FieldError errors={err} field="email" />
              </div>
              <div>
                <Label htmlFor="phone_number" text={tForm("phone_number")} />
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
                <FieldError errors={err} field="phone_number" />
              </div>
            </div>

            {/* Preferred contact */}
            <div>
              <p className="text-sm/6 font-medium text-white">
                {tForm("preferred_contact")}
                <span className="ml-1 text-red-400">*</span>
              </p>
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
                    <label
                      htmlFor={`contact-${value}`}
                      className="text-sm text-white"
                    >
                      {tForm(`preferred_contact_${value}` as any)}
                    </label>
                  </div>
                ))}
              </div>
              <FieldError errors={err} field="preferred_contact" />
            </div>

            {/* Church member */}
            <div>
              <p className="text-sm/6 font-medium text-white">
                {tForm("church_member")}
              </p>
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
                    <label
                      htmlFor={`member-${value}`}
                      className="text-sm text-white"
                    >
                      {tForm(value)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Nature of Request ── */}
          <div className="space-y-6">
            <SectionHeading title={tContact("nature_of_request")} />

            {/* Reason */}
            <div>
              <Label htmlFor="reason" text={tContact("reason")} required />
              <div className="mt-2 grid grid-cols-1">
                <select
                  id="reason"
                  name="reason"
                  className={`${SELECT} ${err.reason ? "outline-red-500" : ""}`}
                >
                  <option value="">— {tContact("select_reason")} —</option>
                  {(
                    [
                      "confession",
                      "pastoral_counseling",
                      "prayer_request",
                      "sick_visit",
                      "marriage_inquiry",
                      "baptism_inquiry",
                      "general_question",
                      "other",
                    ] as const
                  ).map((r) => (
                    <option key={r} value={r}>
                      {tContact(`reason_${r}` as any)}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
                />
              </div>
              <FieldError errors={err} field="reason" />
            </div>

            {/* Urgency */}
            <div>
              <p className="text-sm/6 font-medium text-white">
                {tContact("is_urgent")}
              </p>
              <div className="mt-3 flex gap-6">
                {(["yes", "no"] as const).map((value) => (
                  <div key={value} className="flex items-center gap-x-2">
                    <input
                      id={`urgent-${value}`}
                      name="is_urgent"
                      type="radio"
                      value={value}
                      className="relative size-5 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    />
                    <label
                      htmlFor={`urgent-${value}`}
                      className="text-sm text-white"
                    >
                      {tForm(value)}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" text={tContact("message")} required />
              <div className="mt-2">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder={tContact("message_placeholder")}
                  className={`${inputClass(!!err.message)} resize-none`}
                />
              </div>
              <FieldError errors={err} field="message" />
            </div>
          </div>

          {/* ── Availability (optional) ── */}
          <div className="space-y-6">
            <SectionHeading title={tContact("availability")} />
            <p className="text-xs text-gray-500">{tContact("availability_note")}</p>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {/* Preferred day */}
              <div>
                <Label htmlFor="preferred_day" text={tContact("preferred_day")} />
                <div className="mt-2 grid grid-cols-1">
                  <select id="preferred_day" name="preferred_day" className={SELECT}>
                    <option value="">— {tContact("no_preference")} —</option>
                    <option value="weekdays">{tContact("day_weekdays")}</option>
                    <option value="weekends">{tContact("day_weekends")}</option>
                    <option value="any">{tContact("day_any")}</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
                  />
                </div>
              </div>

              {/* Preferred time */}
              <div>
                <Label htmlFor="preferred_time" text={tContact("preferred_time")} />
                <div className="mt-2 grid grid-cols-1">
                  <select id="preferred_time" name="preferred_time" className={SELECT}>
                    <option value="">— {tContact("no_preference")} —</option>
                    <option value="morning">{tContact("time_morning")}</option>
                    <option value="afternoon">{tContact("time_afternoon")}</option>
                    <option value="evening">{tContact("time_evening")}</option>
                    <option value="any">{tContact("time_any")}</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
                  />
                </div>
              </div>
            </div>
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

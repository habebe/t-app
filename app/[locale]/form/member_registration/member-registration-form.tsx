"use client";

import { useState, useTransition, useId } from "react";
import { useTranslations } from "next-intl";
import { ChevronDownIcon, PlusIcon, TrashIcon } from "@heroicons/react/16/solid";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { submitMemberRegistrationForm } from "./actions";
import { memberRegistrationSchema, MemberRegistrationFormErrors, ChildData } from "./schema";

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

function GenderSelect({
  id,
  name,
  tForm,
}: {
  id: string;
  name: string;
  tForm: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="grid grid-cols-1">
      <select id={id} name={name} className={SELECT}>
        <option value="">— {tForm("gender")} —</option>
        <option value="male">{tForm("male")}</option>
        <option value="female">{tForm("female")}</option>
      </select>
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none col-start-1 row-start-1 mr-2 size-4 self-center justify-self-end text-gray-400"
      />
    </div>
  );
}

type ChildRow = ChildData & { _id: string };

export default function MemberRegistrationForm() {
  const tForm = useTranslations("form");
  const tMR = useTranslations("form_member_registration");
  const uid = useId();

  const [isMarried, setIsMarried] = useState(false);
  const [children, setChildren] = useState<ChildRow[]>([]);
  const [errors, setErrors] = useState<MemberRegistrationFormErrors>({});
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  function addChild() {
    setChildren((prev) => [
      ...prev,
      { _id: `${uid}-${Date.now()}`, first_name: "", last_name: "", date_of_birth: "" },
    ]);
  }

  function removeChild(id: string) {
    setChildren((prev) => prev.filter((c) => c._id !== id));
  }

  function updateChild(id: string, field: keyof ChildData, value: string) {
    setChildren((prev) =>
      prev.map((c) => (c._id === id ? { ...c, [field]: value } : c))
    );
  }

  function childError(index: number, field: keyof ChildData): string | undefined {
    return (errors as Record<string, string[]>)[`children[${index}].${field}`]?.[0];
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Attach serialized children
    const childPayload = children.map(({ first_name, last_name, date_of_birth }) => ({
      first_name,
      last_name,
      date_of_birth,
    }));
    formData.set("children_json", JSON.stringify(childPayload));

    const raw = Object.fromEntries(formData.entries());

    const result = memberRegistrationSchema.safeParse(raw);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors as MemberRegistrationFormErrors;
      // Capture superRefine path errors (e.g. children[0].first_name)
      result.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        if (path && !(fieldErrors as Record<string, string[]>)[path]) {
          (fieldErrors as Record<string, string[]>)[path] = [issue.message];
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    startTransition(async () => {
      const state = await submitMemberRegistrationForm({ errors: {}, success: false }, formData);
      if (state.success) {
        setSuccess(true);
      } else {
        setErrors(state.errors);
      }
    });
  }

  const err = errors as Record<string, string[] | undefined>;

  if (success) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
        <div className="text-center">
          <CheckCircleIcon className="mx-auto h-16 w-16 text-green-400" />
          <h2 className="mt-4 text-xl font-bold text-white">{tMR("confirmation_title")}</h2>
          <p className="mt-2 text-sm text-gray-400">{tMR("confirmation_message")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white">{tMR("member_registration")}</h1>
          <p className="mt-2 text-sm text-gray-400">{tMR("household_note")}</p>
          <p className="mt-1 text-xs text-gray-500">{tForm("required_fields_note")}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-10">

          {/* ── Primary Member ── */}
          <div className="space-y-6">
            <SectionHeading title={tMR("primary_member")} />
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
                <FieldError message={err.first_name?.[0]} />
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
                <FieldError message={err.last_name?.[0]} />
              </div>
              <div>
                <Label htmlFor="date_of_birth" text={tForm("date_of_birth")} required />
                <div className="mt-2">
                  <input
                    id="date_of_birth"
                    name="date_of_birth"
                    type="date"
                    autoComplete="bday"
                    className={inputClass(!!err.date_of_birth)}
                  />
                </div>
                <FieldError message={err.date_of_birth?.[0]} />
              </div>
              <div>
                <Label htmlFor="gender" text={tForm("gender")} required />
                <div className="mt-2">
                  <GenderSelect id="gender" name="gender" tForm={tForm} />
                </div>
              </div>
            </div>
          </div>

          {/* ── Marital Status ── */}
          <div className="space-y-6">
            <SectionHeading title={tMR("marital_status")} />
            <div>
              <p className="text-sm/6 font-medium text-white">
                {tMR("are_you_married")} <span className="text-red-400">*</span>
              </p>
              <div className="mt-3 flex gap-6">
                {(["yes", "no"] as const).map((value) => (
                  <div key={value} className="flex items-center gap-x-2">
                    <input
                      id={`married-${value}`}
                      name="is_married"
                      type="radio"
                      value={value}
                      defaultChecked={value === "no"}
                      onChange={() => setIsMarried(value === "yes")}
                      className="relative size-5 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    />
                    <label htmlFor={`married-${value}`} className="text-sm text-white">
                      {tForm(value)}
                    </label>
                  </div>
                ))}
              </div>
              <FieldError message={err.is_married?.[0]} />
            </div>
          </div>

          {/* ── Spouse Information (conditional) ── */}
          {isMarried && (
            <div className="space-y-6">
              <SectionHeading title={tMR("spouse_information")} />
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="spouse_first_name" text={tForm("first_name")} required />
                  <div className="mt-2">
                    <input
                      id="spouse_first_name"
                      name="spouse_first_name"
                      type="text"
                      autoComplete="given-name"
                      className={inputClass(!!err.spouse_first_name)}
                    />
                  </div>
                  <FieldError message={err.spouse_first_name?.[0]} />
                </div>
                <div>
                  <Label htmlFor="spouse_last_name" text={tForm("last_name")} required />
                  <div className="mt-2">
                    <input
                      id="spouse_last_name"
                      name="spouse_last_name"
                      type="text"
                      autoComplete="family-name"
                      className={inputClass(!!err.spouse_last_name)}
                    />
                  </div>
                  <FieldError message={err.spouse_last_name?.[0]} />
                </div>
                <div>
                  <Label htmlFor="spouse_date_of_birth" text={tForm("date_of_birth")} />
                  <div className="mt-2">
                    <input
                      id="spouse_date_of_birth"
                      name="spouse_date_of_birth"
                      type="date"
                      autoComplete="bday"
                      className={inputClass(false)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="spouse_gender" text={tForm("gender")} />
                  <div className="mt-2">
                    <GenderSelect id="spouse_gender" name="spouse_gender" tForm={tForm} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── Children ── */}
          <div className="space-y-6">
            <SectionHeading title={tMR("children")} />
            <p className="text-sm text-gray-400">{tMR("children_note")}</p>

            {children.length === 0 && (
              <p className="text-sm text-gray-500 italic">{tMR("no_children")}</p>
            )}

            <div className="space-y-6">
              {children.map((child, index) => (
                <div
                  key={child._id}
                  className="rounded-lg border border-white/10 bg-white/5 p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">
                      {tMR("child")} {index + 1}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeChild(child._id)}
                      className="flex items-center gap-1.5 rounded px-3 py-2 text-xs text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                      <TrashIcon className="size-4" />
                      {tMR("remove")}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor={`child-fn-${child._id}`}
                        text={tForm("first_name")}
                        required
                      />
                      <div className="mt-1.5">
                        <input
                          id={`child-fn-${child._id}`}
                          type="text"
                          value={child.first_name}
                          onChange={(e) => updateChild(child._id, "first_name", e.target.value)}
                          className={inputClass(!!childError(index, "first_name"))}
                        />
                      </div>
                      <FieldError message={childError(index, "first_name")} />
                    </div>
                    <div>
                      <Label
                        htmlFor={`child-ln-${child._id}`}
                        text={tForm("last_name")}
                        required
                      />
                      <div className="mt-1.5">
                        <input
                          id={`child-ln-${child._id}`}
                          type="text"
                          value={child.last_name}
                          onChange={(e) => updateChild(child._id, "last_name", e.target.value)}
                          className={inputClass(!!childError(index, "last_name"))}
                        />
                      </div>
                      <FieldError message={childError(index, "last_name")} />
                    </div>
                    <div>
                      <Label
                        htmlFor={`child-dob-${child._id}`}
                        text={tForm("date_of_birth")}
                        required
                      />
                      <div className="mt-1.5">
                        <input
                          id={`child-dob-${child._id}`}
                          type="date"
                          value={child.date_of_birth}
                          onChange={(e) =>
                            updateChild(child._id, "date_of_birth", e.target.value)
                          }
                          className={inputClass(!!childError(index, "date_of_birth"))}
                        />
                      </div>
                      <FieldError message={childError(index, "date_of_birth")} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addChild}
              className="flex items-center gap-2 rounded-md border border-dashed border-white/20 px-4 py-2.5 text-sm text-indigo-400 hover:border-indigo-500 hover:bg-indigo-500/10 transition-colors"
            >
              <PlusIcon className="size-4" />
              {tMR("add_child")}
            </button>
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

            {/* Preferred contact */}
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

            {/* Address */}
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
                  <select
                    id="state"
                    name="state"
                    autoComplete="address-level1"
                    className={SELECT}
                  >
                    <option value="">— Select —</option>
                    {US_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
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
                <select
                  id="country"
                  name="country"
                  autoComplete="country-name"
                  className={SELECT}
                >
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

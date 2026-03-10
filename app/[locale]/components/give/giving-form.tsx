"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SanityFund, GivingSettings, SanityCampaign } from "@/lib/sanity/types";
import PaymentInstructions from "./payment-instructions";
import { CheckCircleIcon } from "@heroicons/react/20/solid";

type Tab = "once" | "recurring";
type Frequency = "weekly" | "monthly" | "yearly";

type Props = {
  funds: SanityFund[];
  settings: GivingSettings | null;
  campaign?: Pick<SanityCampaign, "_id" | "title" | "slug" | "suggested_amounts" | "payment_note">;
  defaultFundId?: string;
};

const FREQUENCIES: { value: Frequency; label: string }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export default function GivingForm({ funds, settings, campaign, defaultFundId }: Props) {
  const t = useTranslations("give");

  const defaultAmounts = campaign?.suggested_amounts?.length
    ? campaign.suggested_amounts
    : settings?.default_suggested_amounts?.length
    ? settings.default_suggested_amounts
    : [25, 50, 100, 250];

  const [tab, setTab] = useState<Tab>("once");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(defaultAmounts[1] ?? 50);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [fundId, setFundId] = useState(defaultFundId ?? funds[0]?._id ?? "");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const amount = selectedAmount ?? (customAmount ? parseFloat(customAmount) : 0);
  const isValidAmount = amount > 0;

  function validate() {
    const e: Record<string, string> = {};
    if (!isValidAmount) e.amount = t("error_amount");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = t("error_email");
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  const selectedFund = funds.find((f) => f._id === fundId);

  if (submitted) {
    const fmt = (n: number) =>
      n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

    return (
      <div className="space-y-6">
        {/* Thank-you banner */}
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center">
          <CheckCircleIcon className="size-12 text-green-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-white mb-1">{t("success_title")}</h2>
          <p className="text-gray-300 text-sm">
            {tab === "once"
              ? t("success_once", { amount: fmt(amount), fund: selectedFund?.title.en ?? "General Fund" })
              : t("success_recurring", {
                  amount: fmt(amount),
                  frequency,
                  fund: selectedFund?.title.en ?? "General Fund",
                })}
          </p>
          {(firstName || email) && (
            <p className="text-gray-400 text-xs mt-2">
              {firstName && `Thank you, ${firstName}. `}
              {email && `A confirmation note has been logged for ${email}.`}
            </p>
          )}
        </div>

        {/* Payment instructions */}
        <div>
          <p className="text-sm font-semibold text-gray-300 mb-3">{t("success_next_step")}</p>
          <PaymentInstructions
            settings={settings}
            campaignNote={campaign?.payment_note}
          />
        </div>

        <button
          onClick={() => {
            setSubmitted(false);
            setSelectedAmount(defaultAmounts[1] ?? 50);
            setCustomAmount("");
            setFirstName("");
            setLastName("");
            setEmail("");
          }}
          className="w-full text-sm text-gray-400 hover:text-white text-center pt-2"
        >
          {t("give_again")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Tab: Once / Recurring */}
      <div className="flex rounded-lg overflow-hidden border border-gray-700">
        {(["once", "recurring"] as Tab[]).map((t2) => (
          <button
            key={t2}
            type="button"
            onClick={() => setTab(t2)}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              tab === t2
                ? "bg-indigo-600 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            {t2 === "once" ? t("tab_once") : t("tab_recurring")}
          </button>
        ))}
      </div>

      {/* Frequency (recurring only) */}
      {tab === "recurring" && (
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {t("frequency")}
          </label>
          <div className="flex rounded-lg overflow-hidden border border-gray-700">
            {FREQUENCIES.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFrequency(f.value)}
                className={`flex-1 py-2 text-sm font-medium transition-colors ${
                  frequency === f.value
                    ? "bg-gray-600 text-white"
                    : "bg-gray-800 text-gray-400 hover:text-white"
                }`}
              >
                {t(`freq_${f.value}` as Parameters<typeof t>[0])}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {t("amount")}
          {tab === "recurring" && (
            <span className="ml-1 text-gray-500 font-normal">
              ({t(`freq_${frequency}` as Parameters<typeof t>[0]).toLowerCase()})
            </span>
          )}
        </label>

        <div className="grid grid-cols-4 gap-2 mb-3">
          {defaultAmounts.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setSelectedAmount(amt);
                setCustomAmount("");
                setErrors((e) => ({ ...e, amount: "" }));
              }}
              className={`py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
                selectedAmount === amt && !customAmount
                  ? "bg-indigo-600 border-indigo-500 text-white"
                  : "bg-gray-800 border-gray-700 text-gray-300 hover:border-indigo-500"
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>

        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium select-none">
            $
          </span>
          <input
            type="number"
            min="1"
            step="1"
            placeholder={t("custom_amount")}
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(null);
              setErrors((err) => ({ ...err, amount: "" }));
            }}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-7 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        {errors.amount && (
          <p className="mt-1 text-xs text-red-400">{errors.amount}</p>
        )}
      </div>

      {/* Fund selector */}
      {funds.length > 0 && (
        <div>
          <label
            htmlFor="fund"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            {t("fund")}
          </label>
          <select
            id="fund"
            value={fundId}
            onChange={(e) => setFundId(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {funds.map((f) => (
              <option key={f._id} value={f._id}>
                {f.title.en}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Optional donor info */}
      <div>
        <p className="text-sm font-medium text-gray-300 mb-2">
          {t("your_info")}{" "}
          <span className="text-gray-500 font-normal">({t("optional")})</span>
        </p>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label htmlFor="first_name" className="sr-only">
              {t("first_name")}
            </label>
            <input
              id="first_name"
              type="text"
              placeholder={t("first_name")}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="last_name" className="sr-only">
              {t("last_name")}
            </label>
            <input
              id="last_name"
              type="text"
              placeholder={t("last_name")}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label htmlFor="email" className="sr-only">
            {t("email")}
          </label>
          <input
            id="email"
            type="email"
            placeholder={t("email")}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((err) => ({ ...err, email: "" }));
            }}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-base font-semibold text-white hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors"
      >
        {tab === "once"
          ? isValidAmount
            ? t("cta_once", {
                amount: amount.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                }),
              })
            : t("cta_once_empty")
          : isValidAmount
          ? t("cta_recurring", {
              amount: amount.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }),
              frequency: t(`freq_${frequency}` as Parameters<typeof t>[0]).toLowerCase(),
            })
          : t("cta_recurring_empty")}
      </button>

      <p className="text-center text-xs text-gray-500">
        {t("no_payment_processed")}
      </p>
    </form>
  );
}

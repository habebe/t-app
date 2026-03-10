import { getTranslations } from "next-intl/server";

type Tradition = {
  key: string;
  title: string;
  body: string;
  scriptureRef?: string;
  scriptureQuote?: string;
  meaning?: string;
  note?: string;
};

export default async function TraditionsPage() {
  const t = await getTranslations("about");

  const traditions: Tradition[] = [
    {
      key: "shoes",
      title: t("traditions_shoes_title"),
      body: t("traditions_shoes_body"),
      scriptureRef: t("traditions_shoes_ref"),
      scriptureQuote: t("traditions_shoes_quote"),
      meaning: t("traditions_shoes_meaning"),
    },
    {
      key: "white",
      title: t("traditions_white_title"),
      body: t("traditions_white_body1"),
      scriptureRef: `${t("traditions_white_rev_ref")} · ${t("traditions_white_eccl_ref")}`,
      scriptureQuote: t("traditions_white_rev_quote"),
      meaning: t("traditions_white_meaning"),
      note: t("traditions_white_body2"),
    },
    {
      key: "seating",
      title: t("traditions_seating_title"),
      body: t("traditions_seating_body"),
      note: t("traditions_seating_note"),
    },
    {
      key: "standing",
      title: t("traditions_standing_title"),
      body: t("traditions_standing_body"),
      note: t("traditions_standing_note"),
    },
    {
      key: "head",
      title: t("traditions_head_title"),
      body: t("traditions_head_body"),
      scriptureRef: t("traditions_head_ref"),
      scriptureQuote: t("traditions_head_quote"),
      meaning: t("traditions_head_meaning"),
    },
    {
      key: "cross",
      title: t("traditions_cross_title"),
      body: t("traditions_cross_body"),
    },
    {
      key: "incense",
      title: t("traditions_incense_title"),
      body: t("traditions_incense_body"),
      scriptureRef: `${t("traditions_incense_ps_ref")} · ${t("traditions_incense_rev_ref")}`,
      scriptureQuote: t("traditions_incense_ps_quote"),
      meaning: t("traditions_incense_meaning"),
    },
    {
      key: "chant",
      title: t("traditions_chant_title"),
      body: t("traditions_chant_body"),
      note: t("traditions_chant_note"),
    },
    {
      key: "fasting",
      title: t("traditions_fasting_title"),
      body: t("traditions_fasting_body"),
    },
  ];

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="bg-[#002147] border-b border-[#1b75bc]/20">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-3">
            {t("traditions_subtitle")}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {t("traditions_title")}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14">
        {/* ── Intro ───────────────────────────────────────────────── */}
        <div className="mb-12 space-y-3">
          <p className="text-lg text-gray-300 leading-relaxed">
            {t("traditions_intro")}
          </p>
          <p className="text-gray-400 leading-relaxed">
            {t("traditions_visitors_note")}
          </p>
        </div>

        {/* ── Tradition Cards ─────────────────────────────────────── */}
        <div className="space-y-6">
          {traditions.map(
            ({ key, title, body, scriptureRef, scriptureQuote, meaning, note }) => (
              <article
                key={key}
                className="bg-gray-800 rounded-xl px-6 py-6 border-l-4 border-[#1b75bc]"
              >
                <h2 className="text-lg font-bold text-white mb-3">{title}</h2>
                <p className="text-gray-300 leading-relaxed mb-3">{body}</p>

                {note && (
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    {note}
                  </p>
                )}

                {scriptureRef && scriptureQuote && (
                  <blockquote className="mt-4 border-l-2 border-[#1b75bc]/50 pl-4 py-1">
                    <cite className="block text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-1 not-italic">
                      {scriptureRef}
                    </cite>
                    <p className="text-sm text-white italic leading-relaxed">
                      {scriptureQuote}
                    </p>
                  </blockquote>
                )}

                {meaning && (
                  <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                    {meaning}
                  </p>
                )}
              </article>
            )
          )}
        </div>

        {/* ── Closing ─────────────────────────────────────────────── */}
        <div className="mt-14 bg-[#002147] rounded-xl border border-[#1b75bc]/30 px-6 py-8">
          <h2 className="text-xl font-bold text-white mb-3">
            {t("traditions_closing_title")}
          </h2>
          <p className="text-gray-300 leading-relaxed mb-3">
            {t("traditions_closing_body")}
          </p>
          <p className="text-[#6aafdf] text-sm font-medium">
            {t("traditions_closing_welcome")}
          </p>
        </div>
      </div>
    </div>
  );
}

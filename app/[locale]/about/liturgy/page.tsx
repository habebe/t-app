import { getTranslations } from "next-intl/server";

export default async function LiturgyPage() {
  const t = await getTranslations("about");

  const sections = [
    {
      key: "preparation",
      number: "01",
      title: t("liturgy_preparation_title"),
      paragraphs: [t("liturgy_preparation_body1"), t("liturgy_preparation_body2")],
      quote: null,
    },
    {
      key: "word",
      number: "02",
      title: t("liturgy_word_title"),
      paragraphs: [
        t("liturgy_word_body"),
        t("liturgy_word_readings_intro"),
        t("liturgy_word_gospel_note"),
        t("liturgy_word_homily"),
      ],
      quote: null,
    },
    {
      key: "prayers",
      number: "03",
      title: t("liturgy_prayers_title"),
      paragraphs: [t("liturgy_prayers_body"), t("liturgy_prayers_note")],
      quote: null,
    },
    {
      key: "faithful",
      number: "04",
      title: t("liturgy_faithful_title"),
      paragraphs: [
        t("liturgy_faithful_body1"),
        t("liturgy_faithful_body2"),
        t("liturgy_faithful_body3"),
      ],
      quote: null,
    },
    {
      key: "communion",
      number: "05",
      title: t("liturgy_communion_title"),
      paragraphs: [t("liturgy_communion_body"), t("liturgy_communion_meaning")],
      quote: {
        text: t("liturgy_communion_quote"),
        ref: t("liturgy_communion_ref"),
      },
    },
    {
      key: "dismissal",
      number: "06",
      title: t("liturgy_dismissal_title"),
      paragraphs: [t("liturgy_dismissal_body1"), t("liturgy_dismissal_body2")],
      quote: null,
    },
  ] as const;

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="bg-[#002147] border-b border-[#1b75bc]/20">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-3">
            Ethiopian Orthodox Tewahedo Church
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {t("liturgy_title")}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14">
        {/* ── Intro ───────────────────────────────────────────────── */}
        <div className="mb-12 space-y-3">
          <p className="text-lg text-gray-300 leading-relaxed">
            {t("liturgy_intro")}
          </p>
          <p className="text-gray-400 leading-relaxed">
            {t("liturgy_history_note")}
          </p>
        </div>

        {/* ── Liturgy Sections ────────────────────────────────────── */}
        <div className="space-y-10">
          {sections.map(({ key, number, title, paragraphs, quote }) => (
            <section key={key} aria-labelledby={`${key}-heading`}>
              <div className="flex items-start gap-5">
                <span className="text-3xl font-bold text-[#1b75bc]/40 tabular-nums leading-none mt-1 select-none">
                  {number}
                </span>
                <div className="flex-1">
                  <h2
                    id={`${key}-heading`}
                    className="text-xl font-bold text-white mb-4"
                  >
                    {title}
                  </h2>
                  <div className="space-y-3 text-gray-300 leading-relaxed">
                    {paragraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  {quote && (
                    <blockquote className="mt-4 border-l-4 border-[#1b75bc] pl-5 py-1">
                      <p className="text-white italic">{quote.text}</p>
                      <cite className="mt-1 block text-sm text-[#6aafdf] not-italic">
                        {quote.ref}
                      </cite>
                    </blockquote>
                  )}
                </div>
              </div>
              <div className="mt-10 border-b border-gray-800 last:border-0" />
            </section>
          ))}
        </div>

        {/* ── Closing ─────────────────────────────────────────────── */}
        <div className="mt-14 bg-[#002147] rounded-xl border border-[#1b75bc]/30 px-6 py-8">
          <h2 className="text-xl font-bold text-white mb-3">
            {t("liturgy_heart_title")}
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {t("liturgy_heart_body")}
          </p>
        </div>
      </div>
    </div>
  );
}

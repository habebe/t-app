import { getTranslations } from "next-intl/server";

export default async function HistoryPage() {
  const t = await getTranslations("about");

  const scripturePassages = [
    {
      key: "ps68",
      ref: t("history_ps68_ref"),
      quote: t("history_ps68_quote"),
      meaning: t("history_ps68_meaning"),
    },
    {
      key: "zeph",
      ref: t("history_zeph_ref"),
      quote: t("history_zeph_quote"),
      meaning: t("history_zeph_meaning"),
    },
    {
      key: "acts",
      ref: t("history_acts_ref"),
      quote: t("history_acts_title"),
      meaning: t("history_acts_meaning"),
    },
    {
      key: "isa18",
      ref: t("history_isa18_ref"),
      quote: t("history_isa18_quote"),
      meaning: t("history_isa18_meaning"),
    },
    {
      key: "jer38",
      ref: t("history_jer38_ref"),
      quote: t("history_jer38_title"),
      meaning: t("history_jer38_meaning"),
    },
    {
      key: "jer39",
      ref: t("history_jer39_ref"),
      quote: t("history_jer39_title"),
      meaning: t("history_jer39_meaning"),
    },
    {
      key: "amos",
      ref: t("history_amos_ref"),
      quote: t("history_amos_quote"),
      meaning: t("history_amos_meaning"),
    },
    {
      key: "gen",
      ref: t("history_gen_ref"),
      quote: t("history_gen_quote"),
      meaning: t("history_gen_meaning"),
    },
  ] as const;

  const orientalFamilyMembers = [
    t("history_oriental_family_coptic"),
    t("history_oriental_family_syriac"),
    t("history_oriental_family_armenian"),
    t("history_oriental_family_ethiopian"),
    t("history_oriental_family_eritrean"),
    t("history_oriental_family_malankara"),
  ];

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="bg-[#002147] border-b border-[#1b75bc]/20">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-3">
            {t("history_subtitle")}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {t("history_title")}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* ── Oriental Orthodox Section ───────────────────────────── */}
        <section aria-labelledby="oriental-heading">
          <h2
            id="oriental-heading"
            className="text-2xl font-bold text-white mb-4"
          >
            {t("history_oriental_title")}
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            {t("history_oriental_body")}
          </p>
          <div className="bg-gray-800 rounded-xl px-6 py-5 mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-4">
              {t("history_oriental_family_intro")}
            </p>
            <ul className="space-y-2">
              {orientalFamilyMembers.map((member) => (
                <li key={member} className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1b75bc] shrink-0" />
                  {member}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-gray-300 leading-relaxed">
            {t("history_oriental_shared_faith")}
          </p>
        </section>

        <hr className="border-gray-700" />

        {/* ── Early Church Section ────────────────────────────────── */}
        <section aria-labelledby="early-church-heading">
          <h2
            id="early-church-heading"
            className="text-2xl font-bold text-white mb-4"
          >
            {t("history_early_church_title")}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>{t("history_early_church_body1")}</p>
            <p>{t("history_early_church_body2")}</p>
            <p>{t("history_early_church_body3")}</p>
          </div>
        </section>

        <hr className="border-gray-700" />

        {/* ── EOTC Section ────────────────────────────────────────── */}
        <section aria-labelledby="eotc-heading">
          <h2
            id="eotc-heading"
            className="text-2xl font-bold text-white mb-4"
          >
            {t("history_eotc_title")}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>{t("history_eotc_body")}</p>
            <div className="bg-gray-800 rounded-xl px-6 py-4 border-l-4 border-[#1b75bc]">
              <p className="text-white font-medium">{t("history_eotc_tewahedo")}</p>
            </div>
            <p>{t("history_eotc_civilization")}</p>
            <p>{t("history_eotc_canon")}</p>
          </div>
        </section>

        <hr className="border-gray-700" />

        {/* ── Christianity in Ethiopia ─────────────────────────────── */}
        <section aria-labelledby="christianity-heading">
          <h2
            id="christianity-heading"
            className="text-2xl font-bold text-white mb-4"
          >
            {t("history_christianity_title")}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>{t("history_christianity_body")}</p>
            <div className="bg-gray-800 rounded-xl px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-2">
                {t("history_eunuch_ref")}
              </p>
              <p className="text-gray-300 mb-3">{t("history_eunuch_body")}</p>
              <p className="text-gray-400 text-sm">{t("history_eunuch_significance")}</p>
            </div>
            <p>{t("history_frumentius")}</p>
          </div>
        </section>

        <hr className="border-gray-700" />

        {/* ── Nine Saints ─────────────────────────────────────────── */}
        <section aria-labelledby="nine-saints-heading">
          <h2
            id="nine-saints-heading"
            className="text-2xl font-bold text-white mb-4"
          >
            {t("history_nine_saints_title")}
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {t("history_nine_saints_body")}
          </p>
        </section>

        <hr className="border-gray-700" />

        {/* ── Ethiopia in Scripture ────────────────────────────────── */}
        <section aria-labelledby="scripture-heading">
          <h2
            id="scripture-heading"
            className="text-2xl font-bold text-white mb-3"
          >
            {t("history_scripture_title")}
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            {t("history_scripture_body")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scripturePassages.map(({ key, ref, quote, meaning }) => (
              <div
                key={key}
                className="bg-gray-800 rounded-xl px-5 py-5 border-t-2 border-[#1b75bc]"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6aafdf] mb-3">
                  {ref}
                </p>
                <p className="text-sm text-white italic mb-3 leading-relaxed">
                  {quote}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed">{meaning}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-gray-700" />

        {/* ── Church Today ─────────────────────────────────────────── */}
        <section aria-labelledby="today-heading">
          <h2
            id="today-heading"
            className="text-2xl font-bold text-white mb-4"
          >
            {t("history_today_title")}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>{t("history_today_body1")}</p>
            <p>{t("history_today_body2")}</p>
            <blockquote className="border-l-4 border-[#1b75bc] pl-5 py-2">
              <p className="text-white italic">{t("history_today_closing")}</p>
            </blockquote>
          </div>
        </section>
      </div>
    </div>
  );
}

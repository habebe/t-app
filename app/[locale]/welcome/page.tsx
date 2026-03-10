import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Welcome() {
  const t = await getTranslations("welcome");

  return (
    <div className="bg-gray-900">
      <div className="relative isolate px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.2%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-full max-w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-linear-to-tr from-indigo-900 to-yellow-700 opacity-20 sm:left-[calc(50%-30rem)] sm:max-w-none sm:w-[72.1875rem]"
          />
        </div>

        <div className="mx-auto max-w-2xl py-16 sm:py-24">
          <div className="text-left">
            <h1 className="text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
              {t("title")}
            </h1>

            <p className="mt-8 text-lg font-semibold text-white sm:text-xl/8">
              {t("saluations")}
            </p>

            {(["body_1", "body_2", "body_3", "body_4", "body_5"] as const).map((key) => (
              <p key={key} className="mt-6 text-base/7 text-gray-300">
                {t(key)}
              </p>
            ))}

            <p className="mt-6 text-base/7 text-gray-400 italic">
              {t("body_6")}
            </p>

            <p className="mt-4 text-base/7 text-gray-400 italic">
              {t("body_7")}
            </p>

            {/* Priest signature */}
            <div className="mt-6 border-l-2 border-indigo-500 pl-4">
              <p className="text-sm font-semibold text-white">Fr. [Parish Priest Name]</p>
              <p className="text-sm text-gray-400">Parish Priest</p>
              <p className="text-sm text-gray-400">Holy Trinity Ethiopian Orthodox Tewahedo Church</p>
              <p className="text-sm text-gray-400">Garland, Texas</p>
            </div>

            <div className="mt-10 flex items-center gap-x-6">
              <Link
                href="/visit"
                className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                {t("visit_us")}
              </Link>
              <Link href="/about" className="text-sm/6 font-semibold text-white">
                {t("learn_more")} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.2%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-full max-w-[36.125rem] -translate-x-1/2 bg-linear-to-tr from-indigo-900 to-yellow-700 opacity-20 sm:left-[calc(50%+36rem)] sm:max-w-none sm:w-[72.1875rem]"
          />
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

import { localizedPath } from "@/i18n/config";
import { notFoundCopy } from "@/i18n/not-found";

export function NotFoundContent() {
  return (
    <div
      dir="ltr"
      className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12 md:px-8 lg:gap-14 lg:py-16"
    >
      <section
        aria-labelledby="not-found-heading"
        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <p className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-700">
            {notFoundCopy.statusLabel}
          </p>
          <div className="space-y-3">
            <h1
              id="not-found-heading"
              className="font-display text-3xl font-bold leading-tight text-brand-800 sm:text-4xl lg:text-4xl xl:text-[2.75rem]"
            >
              {notFoundCopy.heading}
            </h1>
            <p
              dir="rtl"
              lang="ar"
              className="text-right text-lg font-semibold text-ink-700 sm:text-xl"
            >
              {notFoundCopy.arabicHeading}
            </p>
          </div>
          <p className="max-w-prose leading-relaxed text-ink-600">
            {notFoundCopy.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/en"
              hrefLang="en"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/40 transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <FaArrowLeft aria-hidden className="h-4 w-4" />
              {notFoundCopy.homeAction}
            </Link>
            <Link
              href="/en/contact-us"
              hrefLang="en"
              className="inline-flex items-center rounded-lg border border-brand-200 bg-white px-5 py-3 font-semibold text-brand-800 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              {notFoundCopy.contactAction}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-brand-400 bg-brand-600 p-8 text-center shadow-lg sm:min-h-72 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-50">
              {notFoundCopy.brandLabel}
            </p>
            <p
              aria-hidden="true"
              className="font-display text-8xl font-bold leading-none tabular-nums text-accent-300 sm:text-9xl"
            >
              404
            </p>
            <div className="h-0.5 w-16 bg-accent-300/80" />
            <p className="text-xs font-bold uppercase tracking-wider text-brand-50">
              {notFoundCopy.brandTagline}
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="helpful-links-heading"
        className="border-t border-brand-200 pt-8"
      >
        <div className="mb-6 space-y-2">
          <h2
            id="helpful-links-heading"
            className="font-display text-2xl font-bold text-ink-900"
          >
            {notFoundCopy.destinationsHeading}
          </h2>
          <p className="text-ink-600">
            {notFoundCopy.destinationsDescription}
          </p>
        </div>
        <div className="grid items-stretch gap-4 md:grid-cols-3">
          {notFoundCopy.destinations.map((destination) => (
            <Link
              key={destination.title}
              href={localizedPath("en", destination.href)}
              className="group flex h-full flex-col gap-4 rounded-xl border border-brand-200 bg-white p-5 transition-colors hover:border-brand-500 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-semibold text-ink-900 transition-colors group-hover:text-brand-700">
                    {destination.title}
                  </h3>
                  <p className="text-sm text-ink-600">
                    {destination.subtitle}
                  </p>
                </div>
                <FaArrowRight
                  aria-hidden
                  className="mt-1 h-4 w-4 shrink-0 text-brand-700"
                />
              </div>
              <p className="text-sm leading-relaxed text-ink-600">
                {destination.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

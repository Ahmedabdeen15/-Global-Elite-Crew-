import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { NotFoundContent } from "@/components/not-found-content";
import { localizedPath, sitePaths } from "@/i18n/config";
import { en } from "@/i18n/en";

import { cairo, montserrat, outfit } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Global Elite Crew",
};

export default function GlobalNotFound() {
  const { common, home } = en;

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${montserrat.variable} ${outfit.variable} ${cairo.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-70 focus:rounded-full focus:bg-accent-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          {common.skipToContent}
        </a>
        <SiteHeader
          locale="en"
          links={common.nav.links}
          logoAlt={`${home.hero.brandLine1} ${home.hero.brandLine2}`}
          switcherLabel={common.localeSwitcher.targetLabel}
          switcherAria={common.localeSwitcher.ariaLabel}
          menuOpenAria={common.nav.ariaLabel}
          menuCloseAria={common.localeSwitcher.ariaLabel}
        />
        <main id="main-content" className="grow">
          <NotFoundContent />
        </main>
        <footer className="border-t border-brand-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8">
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-brand-800">
                {common.footer.brandLine1} {common.footer.brandLine2}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-600">
                {common.footer.phones.map((phone) => (
                  <span key={phone}>{phone}</span>
                ))}
                <a
                  href={`mailto:${common.footer.email}`}
                  className="underline-offset-4 hover:text-brand-700 hover:underline"
                >
                  {common.footer.email}
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-600">
              <nav aria-label={common.footer.relatedLinksHeading}>
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {common.nav.links
                    .filter((link) => link.href !== sitePaths.contactUs)
                    .map((link) => (
                      <li key={link.href}>
                        <Link
                          href={localizedPath("en", link.href)}
                          className="hover:text-brand-700"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
              <p>
                {common.footer.copyrightPrefix} {new Date().getFullYear()} ·{" "}
                {common.footer.rightsReserved}
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

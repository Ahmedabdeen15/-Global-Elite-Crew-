import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { NotFoundContent } from "@/components/not-found-content";
import { sitePaths } from "@/i18n/config";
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
        <SiteFooter
          locale="en"
          copy={common.footer}
          relatedLinks={common.nav.links.filter(
            (link) => link.href !== sitePaths.contactUs,
          )}
        />
      </body>
    </html>
  );
}

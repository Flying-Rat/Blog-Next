"use client";

import Link from "next/link";
import { useTranslations } from "../../i18n/client";
import { BrandLogo } from "./BrandLogo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

const STUDIO_URL = "https://flying-rat.studio";

export function BlogHeader() {
  const { t } = useTranslations();

  return (
    <header className="site-header glass sticky top-0 z-50 py-3.5">
      <div className="container flex items-center justify-between gap-3">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 min-[400px]:gap-3">
          <BrandLogo width={140} height={35} className="h-7" priority alt={t("brand.logoAlt")} />
          <span className="eyebrow border-l border-line pl-2.5 whitespace-nowrap text-muted min-[400px]:pl-3 transition-colors group-hover:text-ink">
            {t("header.techBlog")}
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={STUDIO_URL}
            className="hidden items-center gap-1 text-sm text-muted transition-colors hover:text-ink sm:flex"
          >
            {t("header.studio")}
            <svg
              className="size-2.5 opacity-60"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path d="M4 2h6v6M10 2 2 10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <div className="flex items-center gap-0.5 min-[400px]:gap-1 sm:border-l sm:border-line sm:pl-4">
            <LanguageToggle />
            <Link
              href="/feed.xml"
              className="icon-btn hidden min-[400px]:inline-flex"
              aria-label={t("header.rssFeed")}
              title={t("header.rssFeed")}
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1Z" />
              </svg>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}

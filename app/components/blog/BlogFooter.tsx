"use client";

import { useTranslations } from "../../i18n/client";
import { BrandLogo } from "./BrandLogo";

export function BlogFooter() {
  const { t } = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] md:pt-12 md:pb-12">
      <div className="container">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-4">
            <BrandLogo
              width={120}
              height={30}
              className="h-7 self-start"
              alt={t("brand.logoAlt")}
            />
            <p className="max-w-xs text-sm text-subtle">{t("footer.cookies")}</p>
          </div>
          <nav className="-my-3 flex gap-6 text-sm text-muted">
            <a href="https://flying-rat.studio" className="py-3 transition-colors hover:text-ink">
              {t("footer.studioSite")}
            </a>
            <a href="/feed.xml" className="py-3 transition-colors hover:text-ink">
              {t("header.rssFeed")}
            </a>
          </nav>
        </div>
        <div className="mt-10 border-t border-line pt-6 font-mono text-[11px] text-subtle">
          © {year} Flying Rat Studio. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}

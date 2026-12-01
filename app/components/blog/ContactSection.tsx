"use client";

import Image from "next/image";
import { useTranslations } from "../../i18n/client";
import { MailIcon, socialLinks } from "../icons/SocialIcons";

export function ContactSection() {
  const { t } = useTranslations();
  const socialLabels: Record<string, string> = {
    github: t("contact.social.github"),
    discord: t("contact.social.discord"),
    x: t("contact.social.x"),
    youtube: t("contact.social.youtube"),
  };

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1fr)_22rem] md:items-end md:gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16">
        <div>
          <h2 className="section-title font-display">{t("contact.title")}</h2>
          <p className="section-subtitle mt-5 max-w-md">{t("contact.subtitle")}</p>
        </div>

        <div className="surface-card w-full max-w-md p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <Image
                src="/images/marty.png"
                alt={t("contact.martyName")}
                width={56}
                height={56}
                className="size-14 rounded-full"
              />
              <span
                className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-surface bg-green-500"
                title={t("contact.available")}
              />
            </div>
            <div className="min-w-0">
              <p className="font-medium">{t("contact.martyName")}</p>
              <a
                href="mailto:marty@flying-rat.studio"
                className="font-mono text-meta text-muted transition-colors hover:text-ink"
              >
                marty@flying-rat.studio
              </a>
            </div>
          </div>

          <a href="mailto:marty@flying-rat.studio" className="btn btn-primary mt-5 w-full">
            <MailIcon className="size-4" />
            {t("contact.emailMarty")}
          </a>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex items-center gap-1">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="icon-btn size-9"
                  title={socialLabels[link.id] ?? link.id}
                  aria-label={socialLabels[link.id] ?? link.id}
                >
                  <link.Icon className="size-4" />
                </a>
              ))}
            </div>
            <a
              href="https://x.com/search?q=%23flyingWithRats"
              target="_blank"
              rel="nofollow noopener noreferrer"
              aria-label={t("contact.hashTagLabel")}
              className="font-mono text-xs text-accent-ink transition-colors hover:text-ink"
            >
              {t("contact.hashTag")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useTranslations } from "../../i18n/client";
import { socialLinks } from "../icons/SocialIcons";
import { MartyAvatar } from "./MartyAvatar";

const FOUNDER_EMAIL = "martin.pernica@flying-rat.studio";
const MARTY_EMAIL = "marty@flying-rat.studio";
const JOBS_URL = "https://flying-rat.studio/jobs";

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

/** A secondary way in, under the founder: Marty for everything else, and the jobs page. */
function ContactRow({
  href,
  lead,
  detail,
  icon,
  last = false,
}: {
  href: string;
  lead: string;
  detail: string;
  icon: React.ReactNode;
  last?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group -mx-5 flex items-center gap-3 border-t border-line px-5 py-4 transition-colors duration-300 hover:bg-surface-light sm:-mx-6 sm:px-6 ${
        last ? "-mb-5 rounded-b-[calc(1rem-1px)] sm:-mb-6" : ""
      }`}
    >
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-snug text-pretty text-muted">{lead}</span>
        <span className="mt-1 block truncate font-mono text-xs text-ink min-[380px]:text-meta">
          {detail}
        </span>
      </span>
      <ArrowRight className="size-4 shrink-0 text-subtle transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-ink" />
    </a>
  );
}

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
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1fr)_22rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16">
        <div className="min-w-0">
          <h2 className="section-title font-display">{t("contact.title")}</h2>
          <p className="section-subtitle mt-5 max-w-md">{t("contact.subtitle")}</p>
        </div>

        <div className="min-w-0 w-full max-w-md">
          <div className="surface-card p-5 sm:p-6">
            <div className="flex items-center gap-3 min-[380px]:gap-4">
              <Image
                src="/images/martin.webp"
                alt={t("contact.founderName")}
                width={56}
                height={56}
                className="size-12 shrink-0 rounded-full object-cover min-[380px]:size-14"
              />
              <div className="min-w-0">
                <p className="flex flex-wrap items-baseline gap-x-2 leading-tight">
                  <span className="font-display text-lg font-semibold">
                    {t("contact.founderName")}
                  </span>
                  <span className="text-sm text-muted">{t("contact.founderRole")}</span>
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-muted">
                  <span className="size-2 shrink-0 rounded-full bg-green-500" />
                  {t("contact.available")}
                </p>
              </div>
            </div>
            <p className="mt-4 truncate font-mono text-xs text-secondary min-[380px]:text-meta">
              {FOUNDER_EMAIL}
            </p>
            <a href={`mailto:${FOUNDER_EMAIL}`} className="btn btn-primary mt-3 mb-5 w-full">
              {t("contact.emailFounder")}
              <ArrowRight className="btn-arrow size-4" />
            </a>

            <ContactRow
              href={`mailto:${MARTY_EMAIL}`}
              lead={t("contact.other")}
              detail={MARTY_EMAIL}
              icon={<MartyAvatar className="size-10" />}
            />
            <ContactRow
              href={JOBS_URL}
              lead={t("contact.jobsLead")}
              detail={t("contact.jobsLink")}
              icon={
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-ink group-hover:text-ink">
                  <svg
                    className="size-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Zm0 4h16"
                    />
                  </svg>
                </span>
              }
              last
            />
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="text-sm text-muted">{t("contact.findUsOn")}</p>
              <a
                href="https://x.com/search?q=%23flyingWithRats"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label={t("contact.hashTagLabel")}
                className="-my-2 py-2 font-mono text-sm text-muted transition-colors hover:text-accent-ink"
              >
                {t("contact.hashTag")}
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="group flex size-10 items-center justify-center rounded-full border border-line transition-colors duration-200 hover:border-ink hover:bg-ink"
                  title={socialLabels[link.id] ?? link.id}
                  aria-label={socialLabels[link.id] ?? link.id}
                >
                  <link.Icon className="size-4 text-muted transition-colors duration-200 group-hover:text-page" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

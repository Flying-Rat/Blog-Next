"use client";

import Link from "next/link";
import { useTranslations } from "../../i18n/client";

export function BackToPostsLink() {
  const { t } = useTranslations();

  return (
    <Link
      href="/"
      className="group eyebrow mb-10 inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
    >
      <svg
        className="size-3.5 transition-transform group-hover:-translate-x-0.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m5-5-5 5 5 5" />
      </svg>
      {t("post.backToAll")}
    </Link>
  );
}

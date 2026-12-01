"use client";

import { useTranslations } from "../../i18n/client";
import { formatDate } from "../../lib/blog-utils";

interface PostMetaProps {
  date: string;
  readingTime: number;
  authors: string[];
}

export function PostMeta({ date, readingTime, authors }: PostMetaProps) {
  const { t } = useTranslations();

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-subtle">
      <time dateTime={date}>{formatDate(date)}</time>
      <span>
        {readingTime} {t("home.minRead")}
      </span>
      {authors.length > 0 && <span className="text-muted">{authors.join(", ")}</span>}
    </div>
  );
}

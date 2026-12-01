"use client";

import { useTranslations } from "../../i18n/client";
import { postLanguage } from "../../i18n/settings";

interface PostLanguageNoteProps {
  /** The note's copy: one wording for a single post, another for the list of them. */
  k: string;
  className?: string;
}

export function PostLanguageNote({ k, className = "" }: PostLanguageNoteProps) {
  const { t, language } = useTranslations();

  if (language === postLanguage) {
    return null;
  }

  return (
    <p className={`flex items-center gap-2.5 font-mono text-xs text-subtle ${className}`}>
      <span className="chip" lang={postLanguage}>
        {postLanguage}
      </span>
      {t(k)}
    </p>
  );
}

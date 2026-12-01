"use client";

import { useTranslations } from "../../i18n/client";
import { languages } from "../../i18n/settings";

export function LanguageToggle() {
  const { t, language, setLanguage } = useTranslations();

  return (
    <fieldset className="mr-1 flex items-center font-mono text-xs">
      <legend className="sr-only">{t("header.toggleLanguage")}</legend>
      {languages.map((lang, index) => (
        <span key={lang} className="flex items-center">
          {index > 0 && (
            <span className="text-subtle" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={language === lang}
            lang={lang}
            className={`cursor-pointer px-1.5 py-1 uppercase transition-colors ${
              language === lang ? "text-ink" : "text-subtle hover:text-ink"
            }`}
          >
            {t(`header.languageLabels.${lang}`)}
          </button>
        </span>
      ))}
    </fieldset>
  );
}

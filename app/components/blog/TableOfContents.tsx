"use client";

import { useTranslations } from "../../i18n/client";
import type { TocItem } from "../../lib/blog-types";

interface TableOfContentsProps {
  items: TocItem[];
}

function TocLinks({ items }: TableOfContentsProps) {
  return (
    <nav className="border-l border-line text-sm">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          data-toc-link
          data-toc-id={item.id}
          className={`toc-link ${item.depth === 3 ? "pl-7 text-subtle" : "text-muted"}`}
        >
          {item.title}
        </a>
      ))}
    </nav>
  );
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const { t } = useTranslations();

  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="lg:sticky lg:top-28">
      <div className="hidden lg:block">
        <p className="eyebrow mb-4">{t("post.onThisPage")}</p>
        <TocLinks items={items} />
      </div>

      <details className="surface-card p-4 lg:hidden">
        <summary className="eyebrow cursor-pointer">{t("post.onThisPage")}</summary>
        <div className="mt-4">
          <TocLinks items={items} />
        </div>
      </details>
    </aside>
  );
}

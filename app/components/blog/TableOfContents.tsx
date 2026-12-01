"use client";

import { useTranslations } from "../../i18n/client";
import type { TocItem } from "../../lib/blog-types";

interface TableOfContentsProps {
  items: TocItem[];
}

interface TableOfContentsViewProps extends TableOfContentsProps {
  /** `inline` sits under the post header on narrow screens; `aside` is the sticky column from md up. */
  variant: "inline" | "aside";
}

function TocLinks({ items }: TableOfContentsProps) {
  return (
    <nav lang="en" className="border-l border-line text-sm">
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

export function TableOfContents({ items, variant }: TableOfContentsViewProps) {
  const { t } = useTranslations();

  if (items.length === 0) {
    return null;
  }

  if (variant === "inline") {
    return (
      <details className="surface-card mb-10 p-4 md:hidden">
        <summary className="eyebrow -m-4 flex min-h-11 cursor-pointer items-center p-4">
          {t("post.onThisPage")}
        </summary>
        <div className="mt-2">
          <TocLinks items={items} />
        </div>
      </details>
    );
  }

  return (
    <aside className="toc-aside sticky top-28 hidden md:block">
      <p className="eyebrow mb-4">{t("post.onThisPage")}</p>
      <TocLinks items={items} />
    </aside>
  );
}

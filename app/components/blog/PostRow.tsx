"use client";

import Link from "next/link";
import { useTranslations } from "../../i18n/client";
import type { PostMeta } from "../../lib/blog-types";
import { formatDate, getAuthors, getFullSlug } from "../../lib/blog-utils";

interface PostRowProps {
  post: PostMeta;
  index: number;
  headingLevel?: "h2" | "h3";
}

export function PostRow({ post, index, headingLevel: Heading = "h3" }: PostRowProps) {
  const { t } = useTranslations();
  const authors = getAuthors(post);

  return (
    <li>
      <Link href={`/${getFullSlug(post)}`} className="post-row group">
        <span className="post-row-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <Heading
            lang="en"
            className="post-row-title font-display text-xl font-semibold leading-tight md:text-2xl"
          >
            {post.title}
          </Heading>
          {post.excerpt && (
            <p lang="en" className="mt-3 line-clamp-2 max-w-2xl text-md leading-relaxed text-muted">
              {post.excerpt}
            </p>
          )}
          {post.categories && post.categories.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.categories.map((category) => (
                <span key={category} className="chip">
                  {category}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="col-start-2 mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-subtle md:col-start-3 md:mt-1 md:flex-col md:items-end md:text-right">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>
            {post.readingTime} {t("home.minRead")}
          </span>
          {authors.length > 0 && <span className="hidden md:block">{authors.join(", ")}</span>}
        </div>
      </Link>
    </li>
  );
}

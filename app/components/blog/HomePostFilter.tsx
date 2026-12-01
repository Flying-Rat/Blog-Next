"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "../../i18n/client";
import type { PostMeta } from "../../lib/blog-types";
import { PostRow } from "./PostRow";

interface HomePostFilterProps {
  posts: PostMeta[];
}

export function HomePostFilter({ posts }: HomePostFilterProps) {
  const { t } = useTranslations();
  const title = t("home.moreArticles");
  const allLabel = t("home.allCategories");
  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      for (const category of post.categories ?? []) {
        set.add(category);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const segments = [allLabel, ...categories];
  const [activeCategory, setActiveCategory] = useState(allLabel);
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    let result = posts;
    if (activeCategory !== allLabel) {
      result = result.filter((post) => post.categories?.includes(activeCategory));
    }
    if (!normalizedQuery) {
      return result;
    }
    return result.filter((post) => {
      const authors = post.authors ?? (post.author ? [post.author] : []);
      const haystack = [
        post.title,
        post.excerpt ?? "",
        ...(post.tags ?? []),
        ...(post.categories ?? []),
        ...authors,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, allLabel, normalizedQuery, posts]);

  return (
    <section className="mt-20 md:mt-28" aria-labelledby="more-articles">
      <div className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <h2 id="more-articles" className="section-title font-display">
          {title}
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <fieldset className="min-w-0">
            <legend className="sr-only">{title}</legend>
            <div className="segments no-scrollbar">
              {segments.map((segment) => (
                <button
                  key={segment}
                  type="button"
                  onClick={() => setActiveCategory(segment)}
                  className="segment"
                  aria-pressed={segment === activeCategory}
                >
                  {segment}
                </button>
              ))}
            </div>
          </fieldset>
          <label htmlFor="post-search" className="sr-only">
            {t("home.searchLabel")}
          </label>
          <input
            id="post-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t("home.searchPlaceholder")}
            className="h-10 w-full rounded-full border border-line bg-transparent px-4 text-sm text-ink placeholder:text-subtle transition-colors hover:border-line-strong sm:w-56"
          />
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <ul className="border-b border-line">
          {filteredPosts.map((post) => (
            <PostRow key={post.slug} post={post} index={posts.indexOf(post) + 2} />
          ))}
        </ul>
      ) : (
        <p className="border-t border-line py-16 text-center text-muted">{t("taxonomy.noPosts")}</p>
      )}
    </section>
  );
}

"use client";

import Link from "next/link";
import { useTranslations } from "../../i18n/client";
import type { PostMeta } from "../../lib/blog-types";
import { formatDate, getAuthors, getFullSlug } from "../../lib/blog-utils";
import { ContactSection } from "./ContactSection";
import { HomePostFilter } from "./HomePostFilter";
import { PostLanguageNote } from "./PostLanguageNote";

interface HomePageContentProps {
  posts: PostMeta[];
}

function Schematic() {
  return (
    <svg
      className="hero-schematic"
      viewBox="0 0 900 420"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M60 70h260l40 40h220" />
        <path d="M120 300h200l40-40h260l40 40h180" />
        <path d="M620 110h200l40 40" />
        <path d="M220 190h140l40 40h140" />
        <path d="M260 360h180l40-40h220" />
        <path d="M580 110v-60h180" />
        <rect x="574" y="104" width="12" height="12" rx="2" />
        <rect x="834" y="294" width="12" height="12" rx="2" />
        <rect x="854" y="144" width="12" height="12" rx="2" />
        <rect x="534" y="224" width="12" height="12" rx="2" />
        <rect x="694" y="314" width="12" height="12" rx="2" />
      </g>
      <g className="node" fill="currentColor">
        <circle cx="60" cy="70" r="4" />
        <circle cx="120" cy="300" r="4" />
        <circle cx="620" cy="110" r="4" />
        <circle cx="220" cy="190" r="3" />
        <circle cx="260" cy="360" r="3" />
        <circle cx="760" cy="50" r="3" />
      </g>
    </svg>
  );
}

export function HomePageContent({ posts }: HomePageContentProps) {
  const { t, language } = useTranslations();
  const [featuredPost, ...otherPosts] = posts;
  const featuredAuthors = featuredPost ? getAuthors(featuredPost) : [];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid" />
          <Schematic />
        </div>
        <div className="container relative pt-20 pb-16 md:pt-28 md:pb-24">
          <p className="eyebrow animate-hero">
            <span className="text-accent-ink">{"//"}</span> {t("header.techBlog")}
          </p>
          <h1 className="page-title font-display mt-6 max-w-3xl animate-hero [--animation-delay:80ms]">
            {t("home.title")}
          </h1>
          <p className="section-subtitle mt-6 max-w-xl animate-hero [--animation-delay:160ms]">
            {t("home.subtitle")}
          </p>
          <PostLanguageNote k="home.inEnglish" className="mt-6" />
        </div>
      </section>

      <div className="container py-16 md:py-24">
        {featuredPost && (
          <Link
            href={`/${getFullSlug(featuredPost)}`}
            className="group surface-card block p-5 transition-colors min-[400px]:p-7 duration-300 hover:border-line-strong md:p-12 animate-hero [--animation-delay:240ms]"
          >
            <article>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-accent-ink">
                  01 <span className="text-subtle">·</span> {t("home.latest")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {featuredPost.categories?.slice(0, 3).map((category) => (
                    <span key={category} className="chip">
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <h2
                lang="en"
                className="section-title font-display mt-8 max-w-4xl transition-colors duration-300 group-hover:text-accent-ink"
              >
                {featuredPost.title}
              </h2>

              {featuredPost.excerpt && (
                <p lang="en" className="section-subtitle mt-5 max-w-3xl">
                  {featuredPost.excerpt}
                </p>
              )}

              <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-subtle">
                  <time dateTime={featuredPost.date}>{formatDate(featuredPost.date)}</time>
                  <span>
                    {featuredPost.readingTime} {t("home.minRead")}
                  </span>
                  {featuredAuthors.length > 0 && <span>{featuredAuthors.join(", ")}</span>}
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium">
                  {t("home.readArticle")}
                  <svg
                    className="btn-arrow size-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
                  </svg>
                </span>
              </div>
            </article>
          </Link>
        )}

        {otherPosts.length > 0 && <HomePostFilter key={language} posts={otherPosts} />}

        {posts.length === 0 && (
          <p className="py-20 text-center text-lg text-muted">{t("home.noPosts")}</p>
        )}
      </div>

      <ContactSection />
    </>
  );
}

import parse from "html-react-parser";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToPostsLink } from "../components/blog/BackToPostsLink";
import { ContactSection } from "../components/blog/ContactSection";
import { CopyCodeButton } from "../components/blog/CopyCodeButton";
import { HeadingLinks } from "../components/blog/HeadingLinks";
import { PostLanguageNote } from "../components/blog/PostLanguageNote";
import { PostMeta } from "../components/blog/PostMeta";
import { TableOfContents } from "../components/blog/TableOfContents";
import { I18nText } from "../i18n/client";
import {
  formatDate,
  getAllFullSlugs,
  getAllPosts,
  getAuthors,
  getFullSlug,
  getPostByPath,
  getRelatedPosts,
} from "../lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = "https://tech.flying-rat.studio";
const DEFAULT_OG_IMAGE = `${SITE_URL}/fr_horizontal_black.png`;

export async function generateStaticParams() {
  const slugs = getAllFullSlugs();
  return slugs.map((slug) => ({ slug }));
}

function resolveOgImage(src: string) {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  if (src.startsWith("//")) {
    return `https:${src}`;
  }
  if (src.startsWith("/")) {
    return `${SITE_URL}${src}`;
  }
  return `${SITE_URL}/${src}`;
}

function extractFirstImage(content: string) {
  const markdownMatch = content.matchAll(/!\[[^\]]*]\(([^)\s]+)(?:\s+"[^"]*")?\)/g).next().value;
  const htmlMatch = content.matchAll(/<img[^>]*\s+src=["']([^"']+)["'][^>]*>/gi).next().value;

  if (markdownMatch && htmlMatch) {
    return markdownMatch.index <= htmlMatch.index ? markdownMatch[1] : htmlMatch[1];
  }

  return markdownMatch?.[1] ?? htmlMatch?.[1] ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostByPath(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  const url = `${SITE_URL}/${getFullSlug(post)}`;
  const image = resolveOgImage(extractFirstImage(post.content) ?? DEFAULT_OG_IMAGE);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      siteName: "Flying Rat Tech Blog",
      locale: "en_US",
      type: "article",
      publishedTime: post.date,
      authors: getAuthors(post),
      tags: post.tags,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostByPath(slug);

  if (!post) {
    notFound();
  }

  const authors = getAuthors(post);
  const relatedPosts = getRelatedPosts(post.slug, 3);
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  return (
    <>
      <article className="container pt-12 pb-20 md:pt-16 md:pb-28">
        <BackToPostsLink />

        <div className="md:grid md:grid-cols-[minmax(0,1fr)_12rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16 xl:gap-24">
          <div className="min-w-0">
            <header className="mb-12 border-b border-line pb-10">
              {post.categories && post.categories.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {post.categories.map((category) => (
                    <Link
                      key={category}
                      href={`/categories/${encodeURIComponent(category.toLowerCase())}`}
                      className="chip"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              )}

              <h1 lang="en" className="post-title font-display mb-8 max-w-4xl">
                {post.title}
              </h1>

              <PostMeta date={post.date} readingTime={post.readingTime} authors={authors} />
              <PostLanguageNote k="post.inEnglish" className="mt-5" />
            </header>

            {post.tocItems.length > 0 && <TableOfContents items={post.tocItems} variant="inline" />}

            <div
              lang="en"
              className="prose prose-lg dark:prose-invert max-w-[68ch]
                prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink
                prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:mt-14 prose-h2:mb-5
                prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-3
                prose-h4:text-lg prose-h4:mt-6 prose-h4:mb-2
                prose-p:text-secondary prose-p:leading-[1.8]
                prose-strong:text-ink
                prose-code:text-[0.875em] prose-code:font-mono prose-code:font-normal
                prose-pre:p-0 prose-pre:border prose-pre:border-line prose-pre:rounded-xl prose-pre:overflow-hidden
                [&_pre_code]:block [&_pre_code]:p-4 [&_pre_code]:overflow-x-auto [&_pre_code]:text-sm
                [&_:not(pre)>code]:text-ink [&_:not(pre)>code]:bg-surface-light [&_:not(pre)>code]:border [&_:not(pre)>code]:border-line [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:before:content-none [&_:not(pre)>code]:after:content-none
                prose-img:rounded-xl prose-img:border prose-img:border-line
                prose-blockquote:border-l-2 prose-blockquote:border-accent prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-muted
                prose-ul:text-secondary prose-ol:text-secondary
                prose-li:marker:text-subtle
                prose-hr:border-line
                prose-table:text-sm prose-table:text-ink
                prose-th:border-b prose-th:border-line-strong prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:font-mono prose-th:text-xs prose-th:font-normal prose-th:uppercase prose-th:tracking-wide prose-th:text-subtle
                prose-td:px-4 prose-td:py-2 prose-td:border-line prose-td:text-secondary"
            >
              {parse(post.contentHtml)}
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}
                    className="chip normal-case"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {(newerPost || olderPost) && (
              <nav className="mt-14 grid border-y border-line md:grid-cols-2">
                {newerPost ? (
                  <Link href={`/${getFullSlug(newerPost)}`} className="group block py-6 md:pr-8">
                    <span className="eyebrow">
                      ← <I18nText k="post.newerPost" />
                    </span>
                    <span
                      lang="en"
                      className="font-display mt-3 block text-lg font-semibold leading-snug transition-colors group-hover:text-accent-ink"
                    >
                      {newerPost.title}
                    </span>
                    <span className="mt-2 block font-mono text-xs text-subtle">
                      {formatDate(newerPost.date)}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden md:block" />
                )}
                {olderPost ? (
                  <Link
                    href={`/${getFullSlug(olderPost)}`}
                    className="group block border-t border-line py-6 md:border-t-0 md:border-l md:pl-8 md:text-right"
                  >
                    <span className="eyebrow">
                      <I18nText k="post.olderPost" /> →
                    </span>
                    <span
                      lang="en"
                      className="font-display mt-3 block text-lg font-semibold leading-snug transition-colors group-hover:text-accent-ink"
                    >
                      {olderPost.title}
                    </span>
                    <span className="mt-2 block font-mono text-xs text-subtle">
                      {formatDate(olderPost.date)}
                    </span>
                  </Link>
                ) : null}
              </nav>
            )}

            <CopyCodeButton />

            {relatedPosts.length > 0 && (
              <section className="mt-20">
                <h2 className="eyebrow mb-6">
                  <I18nText k="post.relatedPosts" />
                </h2>
                <ul className="border-b border-line">
                  {relatedPosts.map((related, index) => (
                    <li key={related.slug}>
                      <a
                        href={`/${getFullSlug(related)}`}
                        className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-line py-5"
                      >
                        <span className="pt-1 font-mono text-xs text-subtle transition-colors group-hover:text-accent-ink">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span
                            lang="en"
                            className="font-display block text-lg font-semibold leading-snug transition-colors group-hover:text-accent-ink"
                          >
                            {related.title}
                          </span>
                          {related.excerpt && (
                            <span
                              lang="en"
                              className="mt-1.5 line-clamp-2 block text-sm text-muted"
                            >
                              {related.excerpt}
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {post.tocItems.length > 0 && (
            <div className="hidden md:block md:pt-1">
              <TableOfContents items={post.tocItems} variant="aside" />
            </div>
          )}
        </div>
        <HeadingLinks />
      </article>
      <ContactSection />
    </>
  );
}

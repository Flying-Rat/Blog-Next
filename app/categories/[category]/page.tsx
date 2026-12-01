import type { Metadata } from "next";
import { BackToPostsLink } from "../../components/blog/BackToPostsLink";
import { BlogFooter } from "../../components/blog/BlogFooter";
import { BlogHeader } from "../../components/blog/BlogHeader";
import { ContactSection } from "../../components/blog/ContactSection";
import { PostRow } from "../../components/blog/PostRow";
import { I18nText } from "../../i18n/client";
import { getAllCategories, getAllPosts, getPostsByCategory } from "../../lib/blog";
import type { PostMeta } from "../../lib/blog-types";

interface PageProps {
  params: Promise<{ category: string }>;
}

function resolveCategoryLabel(posts: PostMeta[], category: string): string {
  const normalized = category.toLowerCase();
  for (const post of posts) {
    for (const item of post.categories ?? []) {
      if (item.toLowerCase() === normalized) {
        return item;
      }
    }
  }
  return category;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const decoded = decodeURIComponent(category);
  const posts = getPostsByCategory(decoded);
  const allPosts = getAllPosts();
  const label = resolveCategoryLabel(allPosts, decoded);
  return {
    title: `${label} | Flying Rat Tech Blog`,
    description: `${posts.length} posts in ${label}. Game development insights from Flying Rat Studio.`,
  };
}

export async function generateStaticParams() {
  return getAllCategories().map((category) => ({ category }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category);
  const posts = getPostsByCategory(decodedCategory);
  const allPosts = getAllPosts();
  const label = resolveCategoryLabel(allPosts, decodedCategory);
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
          <BackToPostsLink />
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-4">
                <span className="text-accent-ink">{"//"}</span>{" "}
                <I18nText k="taxonomy.categoryTitle" />
              </p>
              <h1 lang="en" className="page-title font-display">
                {label}
              </h1>
            </div>
            <p className="font-mono text-xs text-subtle">
              {posts.length} <I18nText k="taxonomy.postCount" />
            </p>
          </div>

          {posts.length === 0 ? (
            <p className="border-t border-line py-16 text-center text-muted">
              <I18nText k="taxonomy.noPosts" />
            </p>
          ) : (
            <ul className="border-b border-line">
              {posts.map((post, index) => (
                <PostRow key={post.slug} post={post} index={index + 1} headingLevel="h2" />
              ))}
            </ul>
          )}
        </section>
      </main>
      <ContactSection />
      <BlogFooter />
    </div>
  );
}

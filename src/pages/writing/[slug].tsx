import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GetStaticProps, GetStaticPaths } from "next";
import {
  createPreviewHtml,
  getAllPosts,
  getPostBySlug,
  getReadingTime,
  markdownToHtml,
} from "@/lib/blog";
import { WritingPreviewSource } from "@/components/writings/WritingPreviewSource";
import type { Post, NavigationPost } from "@/types/blog";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { TableOfContents } from "@/components/writings/toc";
import ThemeToggle from "@/components/ThemeToggle";
import PixelFooter from "@/components/PixelFooter";
import "prismjs/themes/prism-tomorrow.css";
import SEO, { siteUrl } from "@/components/SEO";

interface BlogPostProps {
  post: Post;
  previewHtml: string;
  prevPost: NavigationPost | null;
  nextPost: NavigationPost | null;
}

export default function BlogPost({
  post,
  previewHtml,
  prevPost,
  nextPost,
}: BlogPostProps) {
  const [showButton, setShowButton] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrame: number | null = null;

    const handleScroll = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        progressBarRef.current?.style.setProperty(
          "width",
          `${Math.min(100, Math.max(0, progress))}%`
        );

        const shouldShowButton = scrollTop > 200;
        setShowButton((isVisible) =>
          isVisible === shouldShowButton ? isVisible : shouldShowButton
        );
        animationFrame = null;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const initPrism = async () => {
      try {
        const Prism = (await import("prismjs")).default;
        await import("prismjs/components/prism-javascript" as any);
        await import("prismjs/components/prism-jsx" as any);
        await import("prismjs/components/prism-typescript" as any);
        await import("prismjs/components/prism-bash" as any);

        Prism.highlightAll();
      } catch (error) {
        console.error("Failed to load Prism.js:", error);
      }
    };

    initPrism();
  }, [post.content]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formattedDate = new Date(`${post.date}T00:00:00Z`).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }
  );
  const description = post.excerpt || post.description || "";
  const canonicalPath = `/writing/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author || "Dishant Miyani",
      url: siteUrl,
      sameAs: [
        "https://github.com/Dishant1804",
        "https://www.linkedin.com/in/dishantmiyani/",
        "https://x.com/dishantwt_",
      ],
    },
    mainEntityOfPage: `${siteUrl}${canonicalPath}`,
  };

  return (
    <>
      <SEO
        title={`${post.title} - Dishant Miyani`}
        description={description}
        path={canonicalPath}
        type="article"
        datePublished={post.date}
        dateModified={post.date}
        structuredData={articleSchema}
      />

      {/* Reading progress bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 z-50 h-[2px] bg-[var(--ink-title)] transition-[width] duration-75 ease-out"
        style={{ width: "0%" }}
      />

      <article id="main-content" className="article-shell">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            data-no-popover="true"
            className="group inline-flex items-center gap-1.5 text-sm text-[var(--quiet)] no-underline transition-colors duration-200 hover:text-[var(--ink-title)]"
          >
            <ArrowLeft
              size={13}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>Back</span>
          </Link>
          <ThemeToggle />
        </header>

        <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-8">
          <h1 className="text-balance text-2xl font-medium leading-snug tracking-tight text-[var(--ink-title)] sm:text-3xl">
            {post.title}
          </h1>
          <p className="font-mono text-xs text-[var(--quiet)]">
            <time dateTime={post.date}>{formattedDate}</time> ·{" "}
            {post.readingTime} min read · {post.author || "Dishant Miyani"}
          </p>
        </div>

        <TableOfContents headings={post.headings || []} />

        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
          suppressHydrationWarning
        />

        <div className="writing-popover-source">
          <WritingPreviewSource
            post={post}
            formattedDate={formattedDate}
            previewHtml={previewHtml}
          />
        </div>

        <nav
          aria-label="Article navigation"
          className="border-t border-[var(--border-subtle)] pt-8"
        >
          <div className="flex items-start justify-between gap-6">
            {prevPost ? (
              <Link
                href={`/writing/${prevPost.slug}`}
                className="internal group flex flex-1 flex-col gap-1 no-underline"
              >
                <div className="flex items-center gap-1 font-mono text-xs text-[var(--quiet)] group-hover:text-[var(--ink-title)]">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </div>
                <p
                  data-popover-anchor
                  className="line-clamp-1 text-sm font-normal text-[var(--ink-title)] group-hover:underline group-hover:underline-offset-4"
                >
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {nextPost ? (
              <Link
                href={`/writing/${nextPost.slug}`}
                className="internal group flex flex-1 flex-col items-end gap-1 text-right no-underline"
              >
                <div className="flex items-center justify-end gap-1 font-mono text-xs text-[var(--quiet)] group-hover:text-[var(--ink-title)]">
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
                <p
                  data-popover-anchor
                  className="line-clamp-1 text-sm font-normal text-[var(--ink-title)] group-hover:underline group-hover:underline-offset-4"
                >
                  {nextPost.title}
                </p>
              </Link>
            ) : (
              <div className="flex-1" />
            )}
          </div>
        </nav>

        <PixelFooter />
      </article>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--paper)] text-[var(--quiet)] transition-all duration-200 hover:text-[var(--ink-title)] ${
          showButton
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllPosts();
  return {
    paths: posts.map((post) => ({
      params: {
        slug: post.slug,
      },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<BlogPostProps> = async ({
  params,
}) => {
  const posts = getAllPosts();
  const currentPost = getPostBySlug(params!.slug as string);
  const readingTime = getReadingTime(currentPost.content);
  const { html, headings } = await markdownToHtml(currentPost.content);
  const previewHtml = createPreviewHtml(html, currentPost.excerpt);

  const currentIndex = posts.findIndex((post) => post.slug === params!.slug);
  const prevPost =
    currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

  return {
    props: {
      previewHtml,
      post: {
        ...currentPost,
        content: html,
        headings,
        readingTime,
      },
      prevPost: prevPost
        ? {
            title: prevPost.title,
            slug: prevPost.slug,
          }
        : null,
      nextPost: nextPost
        ? {
            title: nextPost.title,
            slug: nextPost.slug,
          }
        : null,
    },
  };
};

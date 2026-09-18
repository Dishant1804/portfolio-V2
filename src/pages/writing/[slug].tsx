import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GetStaticProps, GetStaticPaths } from "next";
import { Divider } from "@/components/ui/divider";

import {
  createPreviewHtml,
  getAllPosts,
  getPostBySlug,
  getReadingTime,
  markdownToHtml,
} from "@/lib/blog";
import { WritingPreviewSource } from "@/components/writings/WritingPreviewSource";
import type { Post, NavigationPost } from "@/types/blog";

import { ChevronLeft, ChevronRight, ArrowUpLeft } from "lucide-react";

import { TableOfContents } from "@/components/writings/toc";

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
          `${Math.min(100, Math.max(0, progress))}%`,
        );

        const shouldShowButton = scrollTop > 200;
        setShowButton((isVisible) =>
          isVisible === shouldShowButton ? isVisible : shouldShowButton,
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

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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
        title={`${post.title} — Dishant Miyani`}
        description={description}
        path={canonicalPath}
        type="article"
        datePublished={post.date}
        dateModified={post.date}
        structuredData={articleSchema}
      />

      {/* Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 h-1 bg-zinc-900 z-50"
        style={{ width: "0%" }}
      />

      <article className="flex flex-col gap-10 basics-prose mx-auto py-20 border border-t-0 border-b-0 ">
        <div className="px-10 ">
          <Link
            href="/"
            data-no-popover="true"
            className="text-muted-foreground flex items-center gap-1 text-sm underline w-fit"
          >
            <ArrowUpLeft size={12} /> Home
          </Link>
        </div>
        <div className="dark:prose-invert max-w-none flex flex-col gap-2">
          <Divider />

          <div className="flex flex-col gap-4 py-14">
            <h1 className="px-10 text-2xl sm:text-4xl font-semibold text-[var(--blue-color)]">
              {post.title}
            </h1>

            <p className="px-10 text-sm text-muted-foreground">
              <time dateTime={post.date}>{formattedDate}</time> · {post.readingTime} min read · By {post.author || "Dishant Miyani"}
            </p>
          </div>

          <Divider />

          <TableOfContents headings={post.headings || []} />
          <div
            className="prose text-justify max-sm:text-pretty px-10 py-10 max-w-none"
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
        </div>
        {/* blog navigation */}
        <nav className="container mx-auto px-4 py-8 pb-20 border-t">
          <div className="flex justify-between items-center gap-4">
            {prevPost ? (
              <Link
                href={`/writing/${prevPost.slug}`}
                className="internal flex-1 group"
              >
                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary">
                  <ChevronLeft className="h-4 w-4" />
                  <span className="text-sm">Previous</span>
                </div>
                <p
                  data-popover-anchor
                  className="text-lg font-medium mt-1 line-clamp-1"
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
                className="internal flex-1 text-right group"
              >
                <div className="flex items-center justify-end gap-2 text-muted-foreground group-hover:text-primary">
                  <span className="text-sm">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <p
                  data-popover-anchor
                  className="text-lg font-medium mt-1 line-clamp-1"
                >
                  {nextPost.title}
                </p>
              </Link>
            ) : (
              <div className="flex-1" />
            )}
          </div>
        </nav>
      </article>

      {/* scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-4 right-4 w-10 h-10 transition-all duration-300 ease-in-out bg-zinc-900 rounded-full text-white text-center justify-center flex-col items-center flex ${
          showButton
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="m11 7.825l-4.9 4.9q-.3.3-.7.288t-.7-.313q-.275-.3-.288-.7t.288-.7l6.6-6.6q.15-.15.325-.212T12 4.425t.375.063t.325.212l6.6 6.6q.275.275.275.688t-.275.712q-.3.3-.712.3t-.713-.3L13 7.825V19q0 .425-.288.713T12 20t-.712-.288T11 19z"
          />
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

  // Find current post index
  const currentIndex = posts.findIndex((post) => post.slug === params!.slug);

  // Get previous and next posts
  const prevPost =
    currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

  return {
    props: {
      previewHtml,
      post: {
        ...currentPost,
        content: html,
        headings: headings,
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

import Link from "next/link";
import type { Heading } from "@/types/blog";

interface TableOfContentsProps {
  headings?: Heading[];
}

export function TableOfContents({ headings = [] }: TableOfContentsProps) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-8">
      <h2 className="text-sm font-medium tracking-tight text-[var(--ink-title)]">
        Table of Contents
      </h2>
      <nav aria-label="Table of contents" className="flex flex-col gap-1.5">
        {headings.map((heading) => (
          <Link
            key={heading.id}
            href={`#${heading.id}`}
            className={`inline-flex items-baseline gap-2 text-sm leading-5 text-[var(--quiet)] no-underline transition-colors hover:text-[var(--ink-title)] ${
              heading.level === 2
                ? "pl-0"
                : heading.level === 3
                ? "pl-4"
                : heading.level >= 4
                ? "pl-8"
                : ""
            }`}
          >
            <span className="text-[var(--ascii)]" aria-hidden="true">
              {heading.level === 2 ? "•" : "◦"}
            </span>
            <span>{heading.text}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

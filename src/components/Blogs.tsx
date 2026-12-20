"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Post } from "@/types/blog";

const EASE = [0.22, 1, 0.36, 1] as const;

interface BlogsProps {
  posts: Post[];
}

function getPostYear(dateStr: string): string {
  const match = dateStr?.match(/^(\d{4})/);
  return match ? match[1] : "";
}

function formatMonthDay(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function groupPostsByYear(posts: Post[]) {
  const groups: { year: string; posts: Post[] }[] = [];

  for (const post of posts) {
    const year = getPostYear(post.date);
    const existing = groups.find((g) => g.year === year);
    if (existing) {
      existing.posts.push(post);
    } else {
      groups.push({ year, posts: [post] });
    }
  }

  return groups;
}

const Blogs = ({ posts }: BlogsProps) => {
  const grouped = groupPostsByYear(posts ?? []);

  return (
    <motion.section
      id="writings"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.18, ease: EASE }}
      className="flex flex-col gap-6"
    >
      <h2 className="text-sm font-medium leading-5 tracking-tight text-[var(--ink-title)]">
        Writings
      </h2>
      <div className="group/list flex flex-col gap-4">
        {grouped.map((group) => (
          <div
            key={group.year}
            className="grid grid-cols-[4rem_minmax(0,1fr)] items-start sm:grid-cols-[5rem_minmax(0,1fr)]"
          >
            <h3 className="font-mono text-xs font-normal leading-5 tabular-nums text-[var(--quiet)]">
              {group.year}
            </h3>
            <ul className="flex list-none flex-col gap-4 p-0">
              {group.posts.map((post) => (
                <li
                  key={post.slug}
                  className="flex flex-col gap-1 text-balance transition-opacity duration-200 group-hover/list:opacity-50 hover:!opacity-100"
                >
                  <Link
                    href={`/writing/${post.slug}`}
                    className="internal block w-fit text-sm font-normal leading-5 tracking-tight text-[var(--ink-title)] underline decoration-transparent underline-offset-4 transition-all duration-200 hover:decoration-current"
                  >
                    <span data-popover-anchor>{post.title}</span>
                  </Link>
                  <time
                    dateTime={post.date}
                    className="block text-xs leading-5 text-[var(--quiet)]"
                  >
                    {formatMonthDay(post.date)}
                  </time>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Blogs;

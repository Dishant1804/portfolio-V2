import Link from "next/link";
import type { Post } from "@/types/blog";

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
    <section id="writings" className="flex flex-col gap-6">
      <h2 className="text-sm font-medium leading-5 tracking-tight text-[var(--ink-title)]">
        Writings
      </h2>
      <div className="flex flex-col gap-4">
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
                <li key={post.slug} className="flex flex-col gap-1 text-balance">
                  <Link
                    href={`/writing/${post.slug}`}
                    className="internal block text-sm font-normal leading-5 tracking-tight text-[var(--ink-title)] no-underline hover:underline hover:underline-offset-4"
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
    </section>
  );
};

export default Blogs;

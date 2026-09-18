import type { GetServerSideProps } from "next";
import { getAllPosts } from "@/lib/blog";

const SITE_URL = "https://www.dishant.site";

function escapeXml(value: string) {
  return value.replace(
    /[<>&'\"]/g,
    (character) =>
      ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[
        character
      ] || character
  );
}

export default function Sitemap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const posts = getAllPosts();
  const latestPostDate = posts
    .map((post) => new Date(post.date).getTime())
    .filter(Number.isFinite)
    .reduce((latest, date) => Math.max(latest, date), 0);
  const urls = [
    {
      path: "/",
      lastmod: latestPostDate
        ? new Date(latestPostDate).toISOString()
        : undefined,
    },
    ...posts.map((post) => ({
      path: `/writing/${post.slug}`,
      lastmod: new Date(post.date).toISOString(),
    })),
  ];

  const body = urls
    .map(
      ({ path, lastmod }) =>
        `  <url><loc>${escapeXml(`${SITE_URL}${path}`)}</loc>${
          lastmod ? `<lastmod>${lastmod}</lastmod>` : ""
        }</url>`
    )
    .join("\n");

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`
  );
  res.end();

  return { props: {} };
};

import type { GetServerSideProps } from "next";

export default function Robots() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.write(
    "User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://www.dishant.site/sitemap.xml\n"
  );
  res.end();

  return { props: {} };
};

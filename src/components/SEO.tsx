import Head from "next/head";

const SITE_URL = "https://www.dishant.site";
const SITE_NAME = "Dishant Miyani";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  datePublished?: string;
  dateModified?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export const siteUrl = SITE_URL;

export default function SEO({
  title,
  description,
  path = "/",
  type = "website",
  datePublished,
  dateModified,
  structuredData,
}: SEOProps) {
  const url = new URL(path, SITE_URL).toString();
  const schemas = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow" />
      <meta name="author" content="Dishant Miyani" />
      <meta
        name="theme-color"
        content="#fdfdfc"
        media="(prefers-color-scheme: light)"
      />
      <meta
        name="theme-color"
        content="#121213"
        media="(prefers-color-scheme: dark)"
      />
      <meta name="referrer" content="strict-origin-when-cross-origin" />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {type === "article" && datePublished ? (
        <meta property="article:published_time" content={datePublished} />
      ) : null}
      {type === "article" && dateModified ? (
        <meta property="article:modified_time" content={dateModified} />
      ) : null}

      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dishant Miyani",
      alternateName: "Dishant1804",
      jobTitle: "Backend AI Engineer",
      description:
        "Backend AI engineer and SaaS creator building AI products, developer tools, and reliable infrastructure.",
      url: SITE_URL,
      sameAs: [
        "https://github.com/Dishant1804",
        "https://www.linkedin.com/in/dishantmiyani/",
        "https://x.com/dishantwt_",
      ],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#person` },
  };
}

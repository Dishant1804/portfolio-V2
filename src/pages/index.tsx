import { GetStaticProps } from "next";
import { getAllPosts } from "@/lib/blog";
import Header from "@/components/Header";
import Landing from "@/components/Landing";
import type { Post } from "@/types/blog";
import SEO, { personSchema, websiteSchema } from "@/components/SEO";

interface HomeProps {
  posts: Post[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <>
      <SEO
        title="Dishant Miyani - Backend AI Engineer"
        description="Dishant Miyani is a backend AI engineer building AI systems, agents, developer tools, and reliable infrastructure."
        structuredData={[personSchema(), websiteSchema()]}
      />
      <div className="han-shell">
        <Header />
        <Landing posts={posts} />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = getAllPosts();
  return {
    props: {
      posts,
    },
  };
};

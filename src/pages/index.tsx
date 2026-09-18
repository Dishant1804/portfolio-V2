import { GetStaticProps } from "next";

import { getAllPosts } from "@/lib/blog";

import Header from "@/components/Header";

import { motion } from "motion/react";
import Landing from "@/components/Landing";
import type { Post } from "@/types/blog";
import SEO, { personSchema, websiteSchema } from "@/components/SEO";

interface HomeProps {
  posts: Post[];
}

export default function Home({ posts }: HomeProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: {
      filter: "blur(10px)",
      y: 20,
    },
    show: {
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <>
      <SEO
        title="Dishant Miyani — Backend AI Engineer and SaaS Creator"
        description="Dishant Miyani is a backend AI engineer and SaaS creator building AI products, developer tools, and reliable infrastructure."
        structuredData={[personSchema(), websiteSchema()]}
      />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col py-10 basics-prose gap-8 border border-t-0 border-b-0"
      >
        <motion.div variants={itemVariants}>
          <Header />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Landing posts={posts} />
        </motion.div>
      </motion.div>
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

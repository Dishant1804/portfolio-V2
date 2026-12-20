"use client";

import Experience from "./Experience";
import Blogs from "./Blogs";
import PixelFooter from "./PixelFooter";
import type { Post } from "@/types/blog";

interface LandingProps {
  posts: Post[];
}

export default function Landing({ posts }: LandingProps) {
  return (
    <main id="main-content" className="flex flex-col gap-8 text-left">
      <Experience />
      <Blogs posts={posts} />
      <PixelFooter />
    </main>
  );
}

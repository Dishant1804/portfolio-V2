import "../styles/globals.css";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Geist, Geist_Mono } from "next/font/google";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import type { AppProps } from "next/app";
import { PopoverProvider } from "@/components/writings/PopoverProvider";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const isProduction = process.env.NODE_ENV === "production";

const PAGE_EASE = [0.22, 1, 0.36, 1] as const;

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    document.documentElement.classList.add(geist.variable, geistMono.variable);
    return () => {
      document.documentElement.classList.remove(
        geist.variable,
        geistMono.variable
      );
    };
  }, []);

  useEffect(() => {
    if (!isProduction || !posthogKey || posthog.__loaded) return;

    posthog.init(posthogKey, {
      api_host: "/relay",
      ui_host: "https://us.posthog.com",
      person_profiles: "identified_only",
      defaults: "2025-05-24",
      loaded: (ph) => {
        if (process.env.NODE_ENV === "development") ph.debug();
      },
    });
  }, []);

  const content = (
    <MotionConfig reducedMotion="user">
      <div className={`${geist.variable} ${geistMono.variable} font-sans`}>
        <Link href="#main-content" className="sr-only focus:not-sr-only text-sm">
          Skip to main content
        </Link>
        <PopoverProvider>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={router.asPath}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: PAGE_EASE }}
            >
              <Component {...pageProps} />
            </motion.div>
          </AnimatePresence>
        </PopoverProvider>
      </div>
    </MotionConfig>
  );

  if (!isProduction || !posthogKey) return content;

  return <PostHogProvider client={posthog}>{content}</PostHogProvider>;
}

import "../styles/globals.css";

import { useEffect } from "react";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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

export default function App({ Component, pageProps }: AppProps) {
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
    <div className={`${geist.variable} ${geistMono.variable} font-sans`}>
      <Link href="#main-content" className="sr-only focus:not-sr-only text-sm">
        Skip to main content
      </Link>
      <PopoverProvider>
        <Component {...pageProps} />
      </PopoverProvider>
    </div>
  );

  if (!isProduction || !posthogKey) return content;

  return <PostHogProvider client={posthog}>{content}</PostHogProvider>;
}

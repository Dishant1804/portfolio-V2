import "../styles/globals.css";

import { useEffect } from "react";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import type { AppProps } from "next/app";
import { PopoverProvider } from "@/components/writings/PopoverProvider";

const jetBrains_Mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const isProduction = process.env.NODE_ENV === "production";

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (!isProduction || !posthogKey || posthog.__loaded) return;

    posthog.init(posthogKey, {
      api_host: "/relay",
      ui_host: "https://us.posthog.com",
      person_profiles: "identified_only",
      defaults: "2025-05-24",
      loaded: (posthog) => {
        if (process.env.NODE_ENV === "development") posthog.debug();
      },
    });
  }, []);

  const content = (
    <>
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only text-sm"
      >
        Skip to main content
      </Link>
      <PopoverProvider>
        <Component
          {...pageProps}
          className={`${jetBrains_Mono.className} ${jetBrains_Mono.variable}`}
        />
      </PopoverProvider>
    </>
  );

  if (!isProduction || !posthogKey) return content;

  return <PostHogProvider client={posthog}>{content}</PostHogProvider>;
}

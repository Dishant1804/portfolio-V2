"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import ThemeToggle from "./ThemeToggle";

const EASE = [0.22, 1, 0.36, 1] as const;

const Header = () => {
  return (
    <header className="flex flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-3.5 text-xl font-medium leading-none tracking-tight text-[var(--ink-title)] no-underline"
        >
          <Image
            src="/dishant-avatar-v3.png"
            alt="Dishant"
            width={44}
            height={44}
            priority
            className="h-11 w-11 shrink-0 rounded-full border border-[var(--border-subtle)] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          <span className="transition-opacity duration-200 group-hover:opacity-85">
            Dishant
          </span>
        </Link>

        <nav aria-label="Appearance" className="flex items-center">
          <ThemeToggle />
        </nav>
      </motion.div>

      <motion.section
        aria-label="About"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: 0.06, ease: EASE }}
        className="flex flex-col gap-4"
      >
        <p className="text-pretty text-sm leading-relaxed text-[var(--ink)]">
          Hey, I&apos;m Dishant. I&apos;m a backend AI engineer at{" "}
          <Link
            href="https://spotsnow.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            SpotsNow
          </Link>
          , tinkering with models, agents, and the infrastructure around them. I
          try to build things people keep coming back to, where even 1% better
          than the last attempt is a win.
        </p>

        <p className="text-pretty text-sm leading-relaxed text-[var(--ink)]">
          I love espresso, can solve a Rubik&apos;s cube, and when I was 8 I
          genuinely thought perpetual motion was possible with a couple of DC
          motors and magnets.
        </p>

        <nav
          aria-label="Social links"
          className="flex flex-wrap items-center gap-4 text-xs leading-5 text-[var(--quiet)]"
        >
          <Link
            href="https://x.com/dishantwt_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dishant on X"
            className="inline-flex items-center text-[var(--quiet)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--ink-title)]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Link>

          <Link
            href="https://github.com/Dishant1804"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dishant on GitHub"
            className="inline-flex items-center text-[var(--quiet)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--ink-title)]"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
          </Link>

          <Link
            href="https://www.linkedin.com/in/dishantmiyani/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dishant on LinkedIn"
            className="inline-flex items-center text-[var(--quiet)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--ink-title)]"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </Link>

          <Link
            href="mailto:work@dishant.site"
            className="text-[var(--quiet)] underline decoration-transparent underline-offset-4 transition-all duration-200 hover:text-[var(--ink-title)] hover:decoration-current"
          >
            work@dishant.site
          </Link>

          <Link
            href="https://cal.com/dishant-miyani/meet"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--quiet)] underline decoration-transparent underline-offset-4 transition-all duration-200 hover:text-[var(--ink-title)] hover:decoration-current"
          >
            book a call ↗
          </Link>
        </nav>
      </motion.section>
    </header>
  );
};

export default Header;

"use client";

import Link from "next/link";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PixelFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
      className="flex flex-col items-center gap-2 text-[var(--quiet)]"
    >
      <p className="text-balance text-center text-xs leading-5 text-[var(--quiet)]">
        Building something cool, want to work together, or chill over coffee?{" "}
        <Link href="mailto:work@dishant.site" className="inline-link">
          Hit me up
        </Link>
        .
      </p>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="132"
        height="32"
        viewBox="0 0 132 32"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="block text-[var(--quiet)] transition-colors duration-300"
      >
        <g className="hidden dark:inline">
          <rect className="star-twinkle" x="18" y="4" width="1" height="1" opacity="0.5" />
          <rect className="star-twinkle-delay" x="44" y="2" width="1" height="1" opacity="0.4" />
          <rect className="star-twinkle" x="92" y="5" width="1" height="1" opacity="0.5" />
          <rect x="112" y="3" width="2" height="2" opacity="0.45" />
          <rect x="113" y="2" width="1" height="1" opacity="0.25" />
        </g>

        <circle
          cx="96"
          cy="7"
          r="3"
          opacity="0.28"
          className="inline dark:hidden"
        />

        <path
          opacity="0.32"
          d="M0 24V21H8V19H16V17H24V19H34V15H42V18H52V14H62V17H72V13H82V16H94V19H106V17H118V20H132V24Z"
        />

        <path d="M4 24V22H12V20H20V22H28V19H36V21H46V18H50V14H52V18H56V21H64V16H66V11H67V16H69V21H78V19H86V22H98V20H108V18H116V21H128V24Z" />

        <g className="hidden dark:inline" fill="var(--paper)">
          <rect x="48" y="19" width="1" height="1" />
          <rect x="65" y="18" width="1" height="1" />
          <rect x="67" y="20" width="1" height="1" />
          <rect x="110" y="20" width="1" height="1" />
        </g>

        <path
          opacity="0.38"
          d="M6 26h22v1H6zM34 26h18v1H34zM58 26h26v1H58zM92 26h16v1H92zM114 26h12v1h-12zM20 29h12v1H20zM52 29h18v1H52zM84 29h10v1H84z"
        />
      </svg>

      <span className="font-mono text-xs tracking-wide text-[var(--ascii)]">
        dishant.site
      </span>
    </motion.footer>
  );
}

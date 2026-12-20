"use client";

import Link from "next/link";
import { motion } from "motion/react";
import experience from "@/data/experience";
import type { Experience as ExperienceItem } from "@/types/data";

const EASE = [0.22, 1, 0.36, 1] as const;

function extractYear(timeline: string): string {
  const match = timeline.match(/\b(20\d{2})\b/);
  return match ? match[1] : "";
}

function groupByYear(items: ExperienceItem[]) {
  const groups: { year: string; items: ExperienceItem[] }[] = [];

  for (const item of items) {
    const year = extractYear(item.timeline);
    const existing = groups.find((g) => g.year === year);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ year, items: [item] });
    }
  }

  return groups;
}

const Experience = () => {
  const grouped = groupByYear(experience);

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.12, ease: EASE }}
      className="flex flex-col gap-6"
    >
      <h2 className="text-sm font-medium leading-5 tracking-tight text-[var(--ink-title)]">
        Experience
      </h2>
      <div className="group/list flex flex-col gap-4">
        {grouped.map((group) => (
          <div
            key={group.year}
            className="grid grid-cols-[4rem_minmax(0,1fr)] items-start sm:grid-cols-[5rem_minmax(0,1fr)]"
          >
            <h3 className="font-mono text-xs font-normal leading-5 tabular-nums text-[var(--quiet)]">
              {group.year}
            </h3>
            <ul className="flex list-none flex-col gap-4 p-0">
              {group.items.map((exp) => (
                <li
                  key={exp.id}
                  className="flex flex-col gap-1 transition-opacity duration-200 group-hover/list:opacity-50 hover:!opacity-100"
                >
                  <Link
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-fit text-sm font-normal leading-5 tracking-tight text-[var(--ink-title)] underline decoration-transparent underline-offset-4 transition-all duration-200 hover:decoration-current"
                  >
                    {exp.company}
                  </Link>
                  <span className="block text-xs leading-5 text-[var(--quiet)]">
                    {exp.title} · {exp.timeline}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;

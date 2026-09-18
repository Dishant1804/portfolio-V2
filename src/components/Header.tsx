"use client";

import Link from "next/link";
import { Divider } from "./ui/divider";

interface ScrollToProjectParams {
  id: string;
}

const Header = () => {
  const scrollToProject = ({ id }: ScrollToProjectParams) => {
    const projectElement = document.getElementById(id);
    if (projectElement) {
      projectElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="flex flex-col gap-6 text-justify justify-evenly">
        {/* <nav className="flex flex-col md:flex-row gap-4 px-4 md:px-10">
          <h3
            className="underline text-[var(--blue-color)] underline-offset-4 cursor-pointer text-sm md:text-base"
            onClick={() => scrollToProject({ id: "blog" })}
          >
            Blogs
          </h3>
          <span className="hidden md:flex">//</span>
          <h3
            className="underline text-[var(--blue-color)] underline-offset-4 cursor-pointer text-sm md:text-base"
            onClick={() => scrollToProject({ id: "project" })}
          >
            Projects
          </h3>{" "}
          <span className="hidden md:flex">//</span>
          <h3
            className="underline text-[var(--blue-color)] underline-offset-4 cursor-pointer text-sm md:text-base"
            onClick={() => {
              scrollToProject({ id: "contributions" });
            }}
          >
            Contributions
          </h3>
        </nav> */}

        <Divider />

        <div className="flex flex-col gap-4 md:gap-6 px-4 md:px-10">
          <div className="flex flex-col sm:flex-row w-full justify-between items-start sm:items-center gap-4">
            <div className="flex flex-col gap-4 md:gap-6">
              <h2 className="tracking-tight underline text-lg md:text-xl font-semibold">
                About
              </h2>
              <div className="flex flex-col gap-3  tracking-tight text-base leading-7">
                <p>
                  Hey, I&apos;m Dishant,
                  I tinker with models and agents, and try to build things people keep coming back
                  to. I believe that the next attempt should be better than the last one
                  (even 1% better is a win for me), adamant enough to get
                  it done.
                </p>
                <p>
                  I love espresso, can
                  solve a rubik&apos;s cube, when I was 8 y/o, i genuinely thought perpetual motion was possible while playing with couple of dc motors and magnets
                </p>
              </div>
            </div>
          </div>
          <section className="flex flex-col gap-3" aria-label="GitHub contributions">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-sm font-medium tracking-tight">GitHub activity</h3>
              <Link
                className="text-xs text-[var(--blue-color)] underline underline-offset-4"
                href="https://github.com/Dishant1804"
                target="_blank"
              >
                View profile
              </Link>
            </div>
            <Link
              className="contribution-graph block w-full overflow-x-auto border-y border-primary py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue-color)]"
              href="https://github.com/Dishant1804"
              target="_blank"
              aria-label="View Dishant's GitHub contributions"
            >
              {/* The chart service keeps the activity live; cobalt is this portfolio's accent. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="block h-auto min-w-[663px] max-w-none"
                src="https://ghchart.rshah.org/0000CD/Dishant1804"
                alt="Dishant's GitHub contribution graph for the past year"
                width={663}
                height={104}
              />
            </Link>
          </section>
          <div className="flex gap-2 md:gap-4 flex-wrap">
            <Link
              className="underline text-[var(--blue-color)] underline-offset-4 text-sm md:text-base"
              href="https://x.com/dishantwt_"
              target="_blank"
            >
              twitter/x
            </Link>
            <span className="hidden sm:inline">//</span>
            <Link
              className="underline text-[var(--blue-color)] underline-offset-4 text-sm md:text-base"
              href="https://github.com/Dishant1804"
              target="_blank"
            >
              github
            </Link>
            <span className="hidden sm:inline">//</span>
            <Link
              className="underline text-[var(--blue-color)] underline-offset-4 text-sm md:text-base"
              href="https://www.linkedin.com/in/dishantmiyani/"
              target="_blank"
            >
              linkedIn
            </Link>
            <span className="hidden sm:inline">//</span>
            <Link
              className="underline text-[var(--blue-color)] underline-offset-4 text-sm md:text-base"
              href="mailto:hi@dishant.site"
              target="_blank"
            >
              email
            </Link>
          </div>
          <div className="flex flex-wrap">
            <Link
              href="https://cal.com/dishant-miyani/meet"
              target="_blank"
              className="px-3 py-2 md:px-4 border border-primary text-primary w-fit hover:bg-secondary text-sm md:text-base"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

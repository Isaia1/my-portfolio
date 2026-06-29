"use client";

import { socialLinks } from "@/lib/data";
import FadeIn from "@/components/FadeIn";

export default function Hero() {
  return (
    <section className="hero-gradient relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8">
      <div
        aria-hidden="true"
        className="hero-orb pointer-events-none absolute -top-32 left-[10%] hidden h-[28rem] w-[28rem] rounded-full bg-blue-600/25 blur-3xl sm:block"
      />
      <div
        aria-hidden="true"
        className="hero-orb-delayed pointer-events-none absolute -right-24 top-1/4 hidden h-80 w-80 rounded-full bg-purple-600/20 blur-3xl sm:block"
      />
      <div
        aria-hidden="true"
        className="hero-orb pointer-events-none absolute bottom-0 left-1/2 h-48 w-full max-w-xl -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl sm:h-72 sm:max-w-none sm:w-[36rem]"
      />

      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <FadeIn immediate delay={0.1}>
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-light">
            Software Developer
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.2}>
          <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="gradient-text">Isaiah</span>
          </h1>
        </FadeIn>

        <FadeIn immediate delay={0.3}>
          <p className="mx-auto mb-6 max-w-xl text-lg font-medium tracking-tight text-foreground/90 sm:text-xl md:text-2xl">
            Building intelligent web experiences with AI and modern tools.
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.4}>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted sm:mb-10 sm:text-lg md:text-xl">
            I&apos;m a software developer learning to build with AI and Next.js —
            focused on creating fast, thoughtful applications that solve real
            problems.
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.5}>
          <div className="flex w-full max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-border bg-surface/80 px-8 py-3 text-sm font-semibold backdrop-blur-sm transition-all hover:border-accent/40 hover:bg-surface dark:border-white/20 dark:bg-white/5 dark:hover:border-white/40 dark:hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>
        </FadeIn>

        <FadeIn immediate delay={0.6}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:mt-16 sm:gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent-light"
              >
                {link.label}
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      <FadeIn immediate delay={0.8} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <a href="#about" aria-label="Scroll to about section" className="block animate-bounce">
          <svg
            className="h-6 w-6 text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </FadeIn>
    </section>
  );
}

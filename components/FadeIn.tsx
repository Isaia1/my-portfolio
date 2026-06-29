"use client";

import { useEffect, useRef, type ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
};

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animateIn = () => {
      el.style.transition = `opacity 0.65s cubic-bezier(0.21, 0.47, 0.32, 0.98) ${delay}s, transform 0.65s cubic-bezier(0.21, 0.47, 0.32, 0.98) ${delay}s`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    };

    const startHidden = () => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      requestAnimationFrame(() => requestAnimationFrame(animateIn));
    };

    if (immediate) {
      startHidden();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startHidden();
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "-40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, immediate]);

  // Always visible by default — safe if JS fails or during SSR
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

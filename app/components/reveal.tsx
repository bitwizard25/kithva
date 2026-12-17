import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Lightweight GPU-accelerated scroll reveal wrapper.
 * Starts visible on SSR and under reduced motion so content never stays hidden at opacity 0.
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "in">("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setState("in");
      return;
    }

    const isReached = () => element.getBoundingClientRect().top < window.innerHeight * 0.96;

    if (isReached()) {
      setState("in");
      return;
    }

    setState("hidden");

    const revealNow = () => {
      setState("in");
      observer.disconnect();
      window.removeEventListener("scroll", checkOnScroll);
      window.removeEventListener("resize", checkOnScroll);
    };

    const checkOnScroll = () => {
      if (isReached()) {
        revealNow();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || isReached()) {
            revealNow();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" },
    );

    observer.observe(element);
    window.addEventListener("scroll", checkOnScroll, { passive: true });
    window.addEventListener("resize", checkOnScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkOnScroll);
      window.removeEventListener("resize", checkOnScroll);
    };
  }, []);

  const style = delayMs
    ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      className={className ? `reveal-item ${className}` : "reveal-item"}
      data-reveal={state}
      style={style}
    >
      {children}
    </div>
  );
}

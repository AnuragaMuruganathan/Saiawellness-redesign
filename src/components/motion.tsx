"use client";

import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { useRef, type ReactNode } from "react";

// Strong ease-out for entrances (matches --ease-soft in globals.css)
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const VIEWPORT = { once: true, amount: 0.2 } as const;

/** Honour the OS reduced-motion setting: transforms are dropped, opacity stays. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Fade + rise when scrolled into view. */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, transform: `translateY(${y}px)` }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: (gap: number = 0.07) => ({ transition: { staggerChildren: gap } }),
};

const staggerChild: Variants = {
  hidden: { opacity: 0, transform: "translateY(20px)" },
  show: { opacity: 1, transform: "translateY(0px)", transition: { duration: 0.6, ease: EASE_OUT } },
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ul" | "ol" | "dl" | "section";
};

/** Children wrapped in <StaggerItem> enter one after another when the group scrolls in. */
export function Stagger({ children, className, gap = 0.07, as = "div" }: StaggerProps) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} custom={gap} variants={staggerParent}>
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerChild}>
      {children}
    </Tag>
  );
}

/** Image wipes up into view (clip-path) while the photo settles from a slight zoom. */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  // The in-view observer sits on the unclipped wrapper: a fully clipped element
  // has no visible area, so observing it directly would never fire.
  return (
    <motion.div className={`overflow-hidden ${className}`} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1, ease: EASE_OUT, delay } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{
            hidden: { transform: "scale(1.12)" },
            show: { transform: "scale(1)", transition: { duration: 1.4, ease: EASE_OUT, delay } },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-linked parallax for a background image. The layer is oversized so edges never show.
 * `mode="hero"` drifts as the section scrolls away from the top of the page.
 */
export function Parallax({
  children,
  className = "",
  strength = 12,
  mode = "through",
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  mode?: "through" | "hero";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: mode === "hero" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const range = mode === "hero" ? [0, strength] : [-strength / 2, strength / 2];
  const transform = useTransform(scrollYProgress, [0, 1], range, {
    clamp: true,
  });
  const style = useTransform(transform, (v) => `translateY(${v}%) scale(1.15)`);

  return (
    <div ref={ref} className={`absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { transform: style }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Headline that rises in word by word on first paint. Transform-only behind an
 * overflow mask: the server HTML is fully opaque, so text never waits on JS.
 */
export function HeroTitle({
  text,
  className,
  as = "h1",
  delay = 0.15,
  mask = true,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "span";
  delay?: number;
  /** Turn off for script faces: the overflow mask clips their swashes. They rise a short way instead. */
  mask?: boolean;
}) {
  const Tag = motion[as];
  const words = text.split(" ");
  // As a span it's a visual line inside a heading that carries its own accessible text.
  const a11y = as === "span" ? { "aria-hidden": true as const } : { "aria-label": text };
  return (
    <Tag
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
      {...a11y}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className={`inline-block align-bottom ${mask ? "overflow-hidden pb-[0.12em]" : ""}`}>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { transform: mask ? "translateY(60%)" : "translateY(0.3em)" },
              show: { transform: "translateY(0%)", transition: { duration: 0.9, ease: EASE_OUT } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

/** Slow settle from a slight zoom on first paint, for hero photography. */
export function KenBurns({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`absolute inset-0 ${className}`}
      initial={{ transform: "scale(1.12)" }}
      animate={{ transform: "scale(1)" }}
      transition={{ duration: 2.4, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Mount entrance for above-the-fold content (no scroll trigger). Transform-only: never rendered invisible. */
export function FadeUp({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ transform: "translateY(12px)" }}
      animate={{ transform: "translateY(0px)" }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "ghost-light";

const styles: Record<Variant, string> = {
  solid: "bg-espresso text-cream hover:bg-cocoa",
  outline: "border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream",
  light: "bg-peach text-espresso hover:bg-cream",
  "ghost-light": "border-2 border-white text-white hover:bg-white hover:text-espresso",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export default function Button({ href, children, variant = "solid", className = "" }: Props) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 px-6 text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-200 ${styles[variant]} ${className}`;
  const external = href.startsWith("http");

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

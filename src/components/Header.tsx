"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowIcon, InstagramIcon, MenuIcon } from "@/components/icons";
import { EASE_OUT } from "@/components/motion";
import { brand, instagram, nav, studios } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Full-screen menu: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;
  // The home hero is a dark block: until the bar turns solid, it reads light-on-dark.
  const onDark = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-soft ${
        solid
          ? "border-b border-sand/50 bg-cream/80 shadow-[0_10px_30px_-24px_rgba(62,47,43,0.45)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="relative z-10 mx-auto flex h-20 max-w-[110rem] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className={`group flex flex-col leading-none transition-colors duration-300 ${onDark ? "text-cream" : "text-espresso"}`}
          aria-label={`${brand.name}, home`}
        >
          <span className="font-logo text-2xl font-black tracking-[0.3em]">SAIA</span>
          <span
            className={`mt-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
              onDark ? "text-peach" : "text-cocoa"
            }`}
          >
            <span className="h-0.5 w-4 bg-current transition-[width] duration-500 ease-soft group-hover:w-6" />
            {brand.tagline}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block py-2 text-sm font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                      onDark
                        ? active ? "text-peach" : "text-cream hover:text-peach"
                        : active ? "text-cocoa" : "text-espresso hover:text-cocoa"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-current"
                        transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                      />
                    ) : (
                      <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-300 ease-soft group-hover:scale-x-100" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/classes#book"
          className={`group ml-auto hidden min-h-11 items-center gap-3 pl-5 pr-4 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300 sm:inline-flex lg:ml-0 lg:min-h-12 lg:pl-6 lg:pr-5 ${
            onDark ? "bg-peach text-espresso hover:bg-cream" : "bg-espresso text-cream hover:bg-cocoa"
          }`}
        >
          Book a class
          <ArrowIcon className="size-3.5 transition-transform duration-300 ease-soft group-hover:translate-x-0.5" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`-mr-2 grid size-11 place-items-center transition-colors duration-300 lg:hidden ${onDark ? "text-cream" : "text-espresso"}`}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-0 flex flex-col overflow-y-auto bg-cream px-4 pb-8 pt-24 sm:px-6 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-blush blur-3xl" />
            <motion.ul
              aria-label="Mobile"
              role="list"
              className="relative"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
            >
              {nav.map((item, i) => {
                const active = pathname === item.href;
                return (
                  <motion.li
                    key={item.href}
                    className="border-b border-sand/70"
                    variants={{
                      hidden: { opacity: 0, transform: "translateY(14px)" },
                      show: { opacity: 1, transform: "translateY(0px)", transition: { duration: 0.5, ease: EASE_OUT } },
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="w-6 shrink-0 text-xs font-bold tabular-nums text-clay">0{i + 1}</span>
                      <span className="display text-4xl text-espresso">{item.label}</span>
                      {active && (
                        <span className="ml-auto self-center text-xs font-bold uppercase tracking-[0.14em] text-clay">
                          <span aria-hidden="true" className="mr-2 inline-block size-2 rounded-full bg-peach align-middle" />
                          You&rsquo;re here
                        </span>
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div
              className="relative mt-auto pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.5 } }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cocoa">Book at your studio</p>
              <div className="mt-3 grid grid-cols-2 gap-px bg-sand">
                {studios.map((s) => (
                  <a
                    key={s.name}
                    href={s.booking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-between bg-cream px-3 text-xs font-bold uppercase tracking-[0.16em] text-espresso"
                  >
                    {s.name}
                    <ArrowIcon className="size-3.5 -rotate-45 text-clay" />
                    <span className="sr-only"> (opens booking site in a new tab)</span>
                  </a>
                ))}
              </div>
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-espresso"
              >
                <InstagramIcon className="size-4" />
                {instagram.handle}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

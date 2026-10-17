import Link from "next/link";
import { ArrowIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { brand, footerNav, gymWhatsApp, instagram, studios } from "@/data/site";

const heading = "text-xs font-bold uppercase tracking-[0.18em] text-peach";
const link = "inline-flex min-h-10 items-center gap-2 text-sm hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-espresso text-sand">
      {/* Sized in container units so the line always spans the full content width. */}
      <div className="mx-auto max-w-[110rem] px-4 pt-12 sm:px-6 lg:px-10 [container-type:inline-size]">
        <p aria-hidden="true" className="display whitespace-nowrap text-[9cqi] leading-[0.85] text-cream">
          You deserve <span className="text-peach">quality</span>
        </p>
      </div>

      <div className="mx-auto grid max-w-[110rem] gap-8 px-4 pb-8 pt-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="font-logo text-lg font-black uppercase tracking-[0.3em] text-white">{brand.name}</p>
          <p className="mt-2 text-sm">{brand.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <p className={heading}>Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>Book a class</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {studios.map((s) => (
              <li key={s.name}>
                <a href={s.booking} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.name}
                  <ArrowIcon className="size-3.5 -rotate-45 text-peach" />
                  <span className="sr-only"> (opens booking site in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={heading}>Say hello</p>
          <ul className="mt-3">
            <li>
              <a href={instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                <InstagramIcon className="size-4" />
                {instagram.handle}
              </a>
            </li>
            <li>
              <a href={gymWhatsApp} target="_blank" rel="noopener noreferrer" className={link}>
                <WhatsAppIcon className="size-4" />
                Gym WhatsApp
              </a>
            </li>
            <li>
              <Link href="/contact" className={link}>
                All studio contacts
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[110rem] px-4 py-4 text-xs tracking-[0.12em] text-sand/80 sm:px-6 lg:px-10">
          © {new Date().getFullYear()} {brand.name}
        </p>
      </div>
    </footer>
  );
}

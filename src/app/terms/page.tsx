import type { Metadata } from "next";
import { HeroTitle, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { brand, freezeRules, packageTerms } from "@/data/site";

export const metadata: Metadata = { title: "Terms & conditions" };

export default function TermsPage() {
  return (
    // Soft blush wash, drawn in CSS instead of shipping a 1080×1920 PNG.
    <section className="bg-[linear-gradient(160deg,#e4c5c2_0%,#ecc7ad_35%,#e4cab4_60%,#d9d1c3_100%)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10 md:py-20">
        <HeroTitle text="Terms & Conditions" className="display text-[13vw] text-espresso sm:text-6xl md:text-7xl" />

        <Stagger className="mt-10 grid gap-4 md:grid-cols-2" gap={0.12}>
          <StaggerItem className="bg-white/85 p-6 backdrop-blur-sm md:p-8">
            <h2 className="display text-3xl text-espresso">Packages</h2>
            <ul className="mt-4 space-y-3">
              {packageTerms.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-espresso">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-clay" />
                  {t}
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="bg-white/85 p-6 backdrop-blur-sm md:p-8">
            <h2 className="display text-3xl text-espresso">Freeze a Package</h2>
            <p className="mt-4 text-espresso">For travel or sickness, with proof of leave.</p>
            <dl className="mt-3 divide-y divide-sand">
              {freezeRules.map((r) => (
                <div key={r.pkg} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-espresso/80">{r.pkg}</dt>
                  <dd className="font-bold text-espresso">{r.freeze}</dd>
                </div>
              ))}
            </dl>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.3}>
          <p className="mt-8 text-espresso">
            Thank you for your understanding,
            <span className="mt-1 block font-script text-3xl text-cocoa">{brand.name}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

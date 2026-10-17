import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { FadeUp, HeroTitle, ImageReveal, Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { gymWhatsApp, memberships, personalTraining, semiPrivateTraining } from "@/data/site";

export const metadata: Metadata = { title: "Boutique gym in Renon" };

type Row = { label: string; price: string };

function PriceRows({ rows }: { rows: Row[] }) {
  return (
    <dl className="divide-y divide-sand">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-sm text-espresso/80">{r.label}</dt>
          <dd className="font-logo font-black tabular-nums text-espresso">{r.price}</dd>
        </div>
      ))}
    </dl>
  );
}

function PriceCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <StaggerItem className="bg-white p-6 shadow-[0_8px_30px_-12px_rgba(62,47,43,0.18)]">
      <h3 className="display text-3xl text-espresso">{title}</h3>
      <div className="mt-4 space-y-5">{children}</div>
    </StaggerItem>
  );
}

const gallery = [
  { src: "/images/gym-2.webp", alt: "Push your limit wall in the SAIA gym", className: "" },
  { src: "/images/gym-hero.webp", alt: "Client training on the assisted pull-up machine", className: "" },
  // Third photo only where four columns fit; on phones the promo takes the full row instead.
  { src: "/images/gym-1.webp", alt: "Trainer coaching a squat at the rack", className: "hidden lg:block" },
];

export default function GymPage() {
  const dayPass = memberships[0];

  return (
    <>
      {/* Intro */}
      <section className="grid lg:h-[min(calc(100svh-5rem),720px)] lg:grid-cols-2">
        <div className="relative isolate aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto">
          <Parallax mode="hero" strength={10}>
            <Image
              src="/images/gym-3.webp"
              alt="Trainer coaching a client on the cable machine"
              fill
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover object-[center_25%]"
            />
          </Parallax>
        </div>
        <div className="flex flex-col justify-center bg-blush px-4 py-12 sm:px-10 lg:px-16">
          <HeroTitle text="Boutique Gym" className="display text-6xl text-espresso md:text-8xl lg:text-[5.5vw] 2xl:text-8xl" />
          <FadeUp delay={0.35}>
            <p className="mt-6 max-w-md text-lg font-medium leading-relaxed text-espresso">
              Clean, calm and fully equipped with top tier machines, on the same grounds as our Pilates studio and pool in
              Renon.
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-cocoa">
              Day pass from <span className="font-logo text-xl font-black normal-case tracking-normal text-espresso">{dayPass.price}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button href={gymWhatsApp}>
                <WhatsAppIcon className="size-4" /> Book a Session
              </Button>
              <Button href="#pricing" variant="outline">
                See Pricing
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Gallery + promo */}
      <section className="grid grid-cols-2 gap-1 bg-white p-1 lg:grid-cols-4">
        {gallery.map((g, i) => (
          <ImageReveal key={g.src} delay={i * 0.08} className={`relative aspect-[3/4] ${g.className}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
          </ImageReveal>
        ))}
        <a
          href={gymWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative isolate col-span-2 flex aspect-square flex-col justify-end overflow-hidden p-5 sm:aspect-[2/1] md:p-7 lg:col-span-1 lg:aspect-[3/4]"
        >
          <ImageReveal delay={0.24} className="absolute inset-0 -z-10">
            <Image
              src="/images/fitri.webp"
              alt="Fitri, SAIA's new gym instructor"
              fill
              sizes="(min-width:1024px) 25vw, 100vw"
              className="object-cover object-[center_15%] sm:object-[center_35%] lg:object-[center_20%]"
            />
          </ImageReveal>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/90 via-espresso/15 to-transparent" />
          <Reveal delay={0.5} className="flex flex-col">
            <span className="self-start bg-peach px-2.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-espresso">
              New instructor
            </span>
            <p className="mt-3 display text-4xl text-white md:text-5xl">Meet Fitri!</p>
            <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-peach">Promo · 20% off</p>
            <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-white">
              Ask us on WhatsApp
              <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </p>
            <span className="sr-only"> (opens in a new tab)</span>
          </Reveal>
        </a>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 bg-cream">
        <div className="mx-auto max-w-[110rem] px-4 py-12 sm:px-6 lg:px-10 md:py-16">
          <Reveal>
            <h2 className="display max-w-3xl text-5xl text-espresso md:text-6xl">Memberships &amp; Personal Training</h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col gap-4 bg-espresso p-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
              <p className="text-sand">
                <span className="display mr-2 text-2xl text-peach">Booking is a must.</span>
                Every session stays calm and never overbooked.
              </p>
              <Button href={gymWhatsApp} variant="light" className="shrink-0">
                <WhatsAppIcon className="size-4" /> Book on WhatsApp
              </Button>
            </div>
          </Reveal>

          <Stagger className="mt-4 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3" gap={0.1}>
            <PriceCard title="Memberships">
              <PriceRows rows={memberships} />
            </PriceCard>
            <PriceCard title="Personal Training">
              {personalTraining.map((t) => (
                <div key={t.tier}>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cocoa">{t.tier}</p>
                  <PriceRows rows={t.rows} />
                </div>
              ))}
            </PriceCard>
            <PriceCard title="Semi Private">
              {semiPrivateTraining.map((t) => (
                <div key={t.tier}>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cocoa">{t.tier}</p>
                  <PriceRows rows={t.rows} />
                </div>
              ))}
            </PriceCard>
          </Stagger>
        </div>
      </section>
    </>
  );
}

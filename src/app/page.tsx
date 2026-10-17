import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import { ArrowIcon, InstagramIcon } from "@/components/icons";
import { FadeUp, HeroTitle, ImageReveal, KenBurns, Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { hashtags, instagram, studios } from "@/data/site";

const tiles = [
  {
    href: "/classes",
    title: "Classes",
    line: "Private, semi private & group Reformer",
    image: "/images/private.webp",
    position: "object-[center_30%]",
  },
  {
    href: "/gym",
    title: "Boutique Gym",
    line: "Top tier machines in Renon",
    image: "/images/gym-3.webp",
    position: "object-[center_25%]",
  },
  {
    href: "/about",
    title: "Our Story",
    line: "From one Reformer to four studios",
    image: "/images/sari.webp",
    position: "object-[40%_30%]",
  },
];

const heroFacts = [
  { value: "4", unit: "", label: "Studios across Bali" },
  { value: "55", unit: "min", label: "Signature classes" },
  { value: "6–7", unit: "", label: "Reformers per group" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate -mt-20 overflow-hidden bg-espresso pt-20 text-cream">
        <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-1/4 -z-10 size-[40rem] rounded-full bg-cocoa/50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[32rem] rounded-full bg-rose/25 blur-3xl" />

        <div className="mx-auto grid max-w-[110rem] items-center gap-12 px-4 pb-16 pt-6 sm:px-6 md:pb-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:px-10 lg:py-10">
          <div className="pl-4 sm:pl-8 lg:pl-12">
            <h1 className="relative">
              <span className="sr-only">You deserve quality</span>
              <HeroTitle
                as="span"
                text="you deserve"
                delay={0.15}
                mask={false}
                className="block pl-[0.06em] font-script text-[9vw] leading-[1.2] text-peach sm:text-[6.8vw] lg:text-[4.7vw] min-[110rem]:text-[5.6rem]"
              />
              <HeroTitle
                as="span"
                text="QUALITY"
                delay={0.35}
                className="block display text-[16vw] text-cream sm:text-[13vw] lg:text-[9.2vw] min-[110rem]:text-[11rem]"
              />
            </h1>

            <FadeUp delay={0.6}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80 sm:mt-8 lg:text-xl">
                Pilates and Gym in Bali. A calm space to strengthen body and mind, guided by instructors who know you by name.
              </p>
            </FadeUp>

            <FadeUp delay={0.72}>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-9">
                <Button href="/classes#book" variant="light" className="group px-8">
                  Book a class
                  <ArrowIcon className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                </Button>
                <Link
                  href="/gym"
                  className="group inline-flex min-h-12 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cream"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-soft group-hover:bg-[length:100%_2px]">
                    Explore the gym
                  </span>
                  <ArrowIcon className="size-4 text-peach transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                </Link>
              </div>
            </FadeUp>

            {/* Proof points */}
            <FadeUp delay={0.85}>
              <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-cream/15 pt-6 sm:mt-12 sm:pt-8">
                {heroFacts.map((f, i) => (
                  <div key={f.label} className={i > 0 ? "border-l border-cream/15 pl-4 sm:pl-6" : "pr-4"}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block display text-4xl text-peach sm:text-5xl">
                        {f.value}
                        {f.unit && <span className="ml-1 font-sans text-base font-bold normal-case tracking-normal">{f.unit}</span>}
                      </span>
                      <span aria-hidden="true" className="mt-2 block text-[0.7rem] font-bold uppercase leading-snug tracking-[0.14em] text-cream/70 sm:text-xs">
                        {f.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </div>

          {/* Photo pair: main arch with a smaller arch overlapping its left edge */}
          <div className="relative mx-auto w-full max-w-md sm:max-w-xl lg:max-w-none">
            <div className="relative ml-auto w-full sm:w-[78%] lg:w-[min(80%,calc((100svh-11rem)*0.75))]">
              <div aria-hidden="true" className="absolute -inset-3 rounded-t-full border-2 border-peach/50 sm:-inset-4" />
              <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-full bg-cocoa shadow-[0_50px_100px_-40px_rgba(0,0,0,0.7)] lg:aspect-[3/4]">
                <Parallax mode="hero" strength={10}>
                  <KenBurns>
                    <Image
                      src="/images/signature.webp"
                      alt="Instructor smiling through a side stretch with a client on the Reformer"
                      fill
                      priority
                      sizes="(min-width:1024px) 40vw, (min-width:640px) 28rem, 100vw"
                      className="object-cover object-[60%_30%]"
                    />
                  </KenBurns>
                </Parallax>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent" />
              </div>
            </div>

            <FadeUp delay={0.9} className="absolute bottom-[8%] left-0 hidden w-[40%] sm:block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-[6px] border-espresso bg-cocoa shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)]">
                <Image
                  src="/images/contact.webp"
                  alt="Two clients stretching with Pilates rings by the arched studio windows"
                  fill
                  sizes="(min-width:1024px) 18vw, 14rem"
                  className="object-cover object-[45%_60%]"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-blush">
        <div className="mx-auto max-w-[110rem] px-4 py-14 sm:px-6 lg:px-10 md:py-20">
          <Reveal>
            <figure className="max-w-4xl">
              <blockquote className="font-logo text-2xl font-extrabold leading-tight text-espresso md:text-4xl lg:text-5xl">
                &ldquo;Where every stretch feels like a hug! At SAIA, your wellbeing is our priority: both body and mind.
                Come flow with us.&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-bold text-cocoa">
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-espresso hover:text-cocoa"
                >
                  <InstagramIcon />
                  {instagram.handle}
                </a>
                {hashtags.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Explore tiles */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-[110rem] gap-4 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-5 lg:px-10 md:py-16">
          {tiles.map((t, i) => (
            <Link key={t.href} href={t.href} className="group relative isolate block aspect-[4/5] overflow-hidden bg-espresso sm:aspect-[3/2] md:aspect-[4/5]">
              <ImageReveal delay={i * 0.1} className="absolute inset-0 -z-10">
                <Image
                  src={t.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className={`object-cover transition-transform duration-700 ease-soft group-hover:scale-105 ${t.position}`}
                />
              </ImageReveal>
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                <div>
                  <h2 className="display text-4xl text-white lg:text-5xl">{t.title}</h2>
                  <p className="mt-2 text-sm font-medium text-white/90">{t.line}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-peach text-espresso transition-[background-color,transform] duration-200 group-hover:translate-x-1 group-hover:bg-white">
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Studios: the one place to pick a studio on this page */}
      <section className="bg-peach">
        <div className="mx-auto grid max-w-[110rem] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-end lg:px-10 md:py-16">
          <Reveal>
            <h2>
              <span className="block font-script text-4xl text-espresso/80 md:text-5xl">one home,</span>
              <span className="block display text-5xl text-espresso md:text-6xl">Four studios</span>
            </h2>
            <p className="mt-4 max-w-sm text-espresso">Pick your nearest studio to see the live schedule and book.</p>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-0.5 bg-espresso/15 sm:grid-cols-4" gap={0.08}>
            {studios.map((s) => (
              <StaggerItem key={s.name} className="bg-peach">
                <a
                  href={s.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 p-5 transition-colors duration-200 hover:bg-cream md:p-6"
                >
                  <span className="display text-2xl text-espresso md:text-3xl">{s.name}</span>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-espresso">
                    Book
                    <ArrowIcon className="size-4 -rotate-45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="sr-only"> at {s.name} (opens booking site in a new tab)</span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}

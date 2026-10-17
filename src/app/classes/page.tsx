import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import StudioButtons from "@/components/StudioButtons";
import { ArrowIcon } from "@/components/icons";
import { FadeUp, HeroTitle, ImageReveal, Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { classTypes, signatureClasses } from "@/data/site";

export const metadata: Metadata = { title: "Reformer Pilates classes" };

export default function ClassesPage() {
  const signature = signatureClasses.filter((c) => c.name !== "Essentials");
  const essentials = signatureClasses.find((c) => c.name === "Essentials");

  return (
    <>
      {/* Intro: one clear entry point */}
      <section className="bg-espresso">
        <div className="mx-auto grid max-w-[110rem] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-10 md:py-20">
          <div>
            <HeroTitle text="Classes" className="display text-7xl text-white md:text-8xl" />
            <FadeUp delay={0.3}>
              <p className="mt-4 max-w-md text-lg font-medium text-white/90">
                Reformer Pilates, your way: one to one, with a friend, or in a small group.
              </p>
              <Button href="#book" variant="light" className="mt-7">
                Book a class <ArrowIcon />
              </Button>
            </FadeUp>
          </div>
          {/* Portrait source: framed at its own shape instead of stretched into a wide, blurry band. */}
          <div className="relative isolate aspect-[16/10] overflow-hidden">
            <Parallax mode="hero" strength={8}>
              <Image
                src="/images/classes-hero.webp"
                alt="Reformers set up with a ball, ring and hand weights in the studio"
                fill
                priority
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover object-[center_70%]"
              />
            </Parallax>
          </div>
        </div>
      </section>

      {/* Class types */}
      <section className="bg-cream">
        <Stagger className="mx-auto grid max-w-[110rem] gap-4 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:gap-5 lg:px-10 md:py-16" gap={0.1}>
          {classTypes.map((c) => (
            <StaggerItem as="article" key={c.title} className="group flex flex-col bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width:640px) 33vw, 100vw"
                  className="object-cover object-[center_30%] transition-transform duration-700 ease-soft group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="display text-3xl text-espresso">{c.title}</h2>
                {c.lines.map((l) => (
                  <p key={l} className="mt-2 text-sm text-espresso">{l}</p>
                ))}
                <Link
                  href={c.href}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-espresso hover:text-cocoa"
                >
                  {c.note} <ArrowIcon />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Signature group classes */}
      <section className="bg-blush">
        <div className="mx-auto grid max-w-[110rem] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.6fr] lg:items-start lg:px-10 md:py-16">
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <h2 className="display text-5xl text-espresso md:text-6xl">Signature Group Class</h2>
              <p className="mt-4 text-lg font-medium text-espresso">55 minutes of technique, precision and mindful movement.</p>
            </Reveal>
            <ImageReveal delay={0.15} className="relative mt-6 hidden aspect-[4/5] lg:block">
              <Image src="/images/signature.webp" alt="Side stretch on the Reformer in a group class" fill sizes="30vw" className="object-cover" />
            </ImageReveal>
          </div>

          <Stagger className="grid gap-3 sm:grid-cols-2" gap={0.06}>
            {signature.map((c) => (
              <StaggerItem as="article" key={c.name} className="flex flex-col bg-white p-5 transition-shadow duration-200 hover:shadow-[0_10px_30px_-14px_rgba(62,47,43,0.35)]">
                <h3 className="display text-2xl text-espresso">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/85">{c.line}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {c.tags.map((t) => (
                    <li key={t} className="bg-peach px-2.5 py-1 text-xs font-bold uppercase tracking-[0.06em] text-espresso">
                      {t}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
            {essentials && (
              <StaggerItem as="article" className="relative isolate flex min-h-44 flex-col justify-end overflow-hidden p-5">
                <Image src="/images/essentials.webp" alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="-z-10 object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/90 via-espresso/40 to-espresso/10" />
                <h3 className="display text-3xl text-white">Essentials Group Class</h3>
                <p className="mt-1 text-sm text-white/90">45 minutes. Strength, cardio and mobility. {essentials.line}</p>
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </section>

      {/* Book */}
      <section id="book" className="scroll-mt-20 bg-peach">
        <div className="mx-auto max-w-[110rem] px-4 py-14 sm:px-6 lg:px-10">
          <Reveal>
            <h2 className="display text-5xl text-espresso">Book your class</h2>
            <p className="mt-3 max-w-md text-espresso">Choose your studio to see its live schedule.</p>
            <StudioButtons className="mt-6" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

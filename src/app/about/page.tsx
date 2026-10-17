import type { Metadata } from "next";
import Image from "next/image";
import StudioButtons from "@/components/StudioButtons";
import { HeroTitle, ImageReveal, Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = { title: "Our story" };

const milestones = [
  { text: "A second-hand Reformer and a 2x3 room inside a gym in Renon." },
  { text: "Free sessions to introduce Denpasar to Pilates." },
  { text: "A café with a pool and an empty building became our first real home." },
];

export default function AboutPage() {
  return (
    <>
      {/* Story */}
      <section className="grid lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative isolate aspect-[4/5] overflow-hidden bg-peach sm:aspect-[4/3] lg:aspect-auto">
          <Parallax mode="hero" strength={10}>
            {/* Zoomed toward Sari so the frame is about her, not the orange wall. */}
            <Image
              src="/images/sari.webp"
              alt="Sari, founder and CEO of SAIA Wellness"
              fill
              priority
              sizes="(min-width:1024px) 45vw, 100vw"
              className="origin-[38%_28%] scale-[1.45] object-cover object-[38%_25%] lg:scale-[1.6]"
            />
          </Parallax>
        </div>
        <div className="flex flex-col justify-center bg-cream px-4 py-12 sm:px-10 lg:px-16 lg:py-16">
          <HeroTitle text="Where it started" className="display text-6xl text-espresso md:text-8xl lg:text-[5.5vw] 2xl:text-8xl" />
          <Stagger as="ol" className="mt-8 space-y-5" gap={0.12}>
            {milestones.map((m, i) => (
              <StaggerItem as="li" key={m.text} className="flex items-baseline gap-4">
                <span className="display w-12 shrink-0 text-4xl tabular-nums text-clay">0{i + 1}</span>
                <p className="text-lg font-medium leading-snug text-espresso">{m.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.45}>
            <blockquote className="mt-10 border-l-4 border-peach pl-5">
              <p className="font-logo text-2xl font-extrabold leading-tight text-espresso md:text-3xl">
                &ldquo;Our studio is their studio. It&rsquo;s home. It&rsquo;s a safe place.&rdquo;
              </p>
              <footer className="mt-3">
                <p className="font-script text-3xl text-cocoa">Sari</p>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-espresso/80">SAIA Wellness Founder &amp; CEO</p>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Home + CTA */}
      <section className="bg-espresso">
        <div className="mx-auto grid max-w-[110rem] items-center gap-10 px-4 pb-4 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10 md:pb-6 md:pt-20">
          <Reveal>
            <h2>
              <span className="block font-script text-4xl text-peach md:text-5xl">start your</span>
              <span className="block display text-5xl text-white md:text-6xl">Wellness Journey</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-white/85">
              An inclusive space where everyone feels welcome and unintimidated. Choose your studio to book.
            </p>
            <StudioButtons tone="light" className="mt-8" />
          </Reveal>
          {/* Shown near its native 1171px width: as a full-bleed background it upscaled and blurred. */}
          <ImageReveal delay={0.1} className="relative aspect-[5/4] w-full max-w-[36rem] lg:justify-self-end">
            <Image
              src="/images/studio.webp"
              alt="The SAIA studio building, our first real home"
              fill
              sizes="(min-width:1024px) 36rem, 100vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </section>
    </>
  );
}

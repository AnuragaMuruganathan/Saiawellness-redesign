import type { Metadata } from "next";
import Image from "next/image";
import { ArrowIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { FadeUp, HeroTitle, Parallax, Stagger, StaggerItem } from "@/components/motion";
import { gymWhatsApp, instagram, studios } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="relative isolate aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto">
        <Parallax mode="hero" strength={10}>
        <Image
          src="/images/contact.webp"
          alt="Clients stretching with Pilates rings on Reformers"
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover object-[70%_40%] lg:object-[60%_center]"
        />
        </Parallax>
      </div>

      <div className="flex flex-col justify-center bg-blush px-4 py-12 sm:px-10 lg:px-16 lg:py-16">
        <HeroTitle text="Contact us" className="display text-6xl text-espresso md:text-8xl lg:text-[5.5vw] 2xl:text-8xl" />
        <FadeUp delay={0.3}>
          <p className="mt-4 max-w-md text-lg font-medium text-espresso">Message your studio on WhatsApp, or book a class online.</p>
        </FadeUp>

        <Stagger as="ul" className="mt-8 grid gap-px bg-sand sm:grid-cols-2" gap={0.08}>
          {studios.map((s) => (
            <StaggerItem as="li" key={s.name} className="flex flex-col gap-3 bg-white p-5">
              <p className="display text-3xl text-espresso">{s.name}</p>
              <div className="flex flex-wrap gap-x-5">
                <a
                  href={s.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-espresso hover:text-cocoa"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                  <span className="sr-only"> {s.name} (opens in a new tab)</span>
                </a>
                <a
                  href={s.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-espresso hover:text-cocoa"
                >
                  Book <ArrowIcon className="size-4 -rotate-45" />
                  <span className="sr-only"> at {s.name} (opens booking site in a new tab)</span>
                </a>
              </div>
            </StaggerItem>
          ))}
          <StaggerItem as="li" className="flex flex-col gap-3 bg-espresso p-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="display text-3xl text-white">Gym · Renon</p>
            <a
              href={gymWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-peach hover:text-white"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </StaggerItem>
        </Stagger>

        <a
          href={instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-lg font-bold text-espresso hover:text-cocoa"
        >
          <InstagramIcon className="size-6" />
          {instagram.handle}
        </a>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";

const SERVICES = [
  {
    title: "Dental Consultation",
    description:
      "A thorough initial consultation to understand your dental history and goals.",
    badge: "Start here",
  },
  {
    title: "General Dental Care",
    description:
      "Routine cleaning, scaling, and preventive care to keep your teeth healthy.",
  },
  {
    title: "Smile Assessment",
    description:
      "A detailed evaluation of your smile with personalised recommendations.",
  },
  {
    title: "Teeth Whitening",
    description:
      "Gentle professional whitening to brighten your smile naturally.",
  },
  {
    title: "Restorative Dentistry",
    description:
      "Fillings, crowns, and restorations to repair and protect your teeth.",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Veneers, bonding, and aesthetic improvements for the smile you want.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-surface py-24 md:py-36">
      <Container>
        <div className="max-w-[48ch]">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-8 font-serif text-[clamp(34px,4.6vw,64px)] leading-[1.02] tracking-[-0.025em] text-ink">
              Care designed <em className="italic">around</em> you.
            </h2>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 text-[17px] leading-[1.75] text-ink-muted">
              Thoughtful dental care, presented clearly and simply.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-solid border-ink/15 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              <span aria-hidden="true" className="size-1 rounded-full bg-champagne" />
              Example services — final clinic services to be confirmed
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map(({ title, description, badge }, index) => (
            <Reveal as="li" key={title} delay={index * 70} className="h-full">
              <a
                href="#book"
                aria-label={`${title} — preview booking`}
                className="group flex h-full flex-col rounded-[20px] border border-solid border-ink/12 bg-card p-8 no-underline transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_18px_38px_-28px_rgba(23,19,17,0.3)] md:p-9"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium tracking-[0.26em] text-accent/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {badge && (
                    <span className="rounded-full bg-accent/8 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-accent/85">
                      {badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 font-serif text-[23px] leading-tight tracking-[-0.01em] text-ink">
                  {title}
                </h3>

                <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-ink-muted">
                  {description}
                </p>

                <span className="mt-9 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  Preview booking
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

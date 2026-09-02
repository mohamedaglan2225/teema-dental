import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-espresso py-28 md:py-44">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[820px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(135,67,75,0.24),transparent_68%)] blur-3xl"
      />

      <Container className="relative text-center">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-champagne/70">
            <span aria-hidden="true" className="h-px w-8 bg-champagne/40" />
            Opening Soon · Cairo, Egypt
            <span aria-hidden="true" className="h-px w-8 bg-champagne/40" />
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="mx-auto mt-10 max-w-[18ch] font-serif text-[clamp(38px,6.2vw,92px)] leading-[1] tracking-[-0.03em] text-bg">
            Ready to feel better{" "}
            <em className="italic text-champagne">about your smile?</em>
          </h2>
        </Reveal>

        <Reveal delay={220}>
          <p className="mx-auto mt-9 max-w-[46ch] text-[17px] leading-[1.75] text-bg/55">
            Join the journey and be among the first to know when appointments
            open.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="#book" size="lg">
              Book Appointment
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/button:translate-x-1"
              />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

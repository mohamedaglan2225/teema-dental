import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DOCTOR_NAME, DOCTOR_PORTRAITS, DOCTOR_TAGLINE } from "@/data/doctor";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden pt-28 pb-16 md:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-start gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-8 lg:px-16">
        <div className="lg:col-span-7 lg:pt-10">
          <p
            className="fade-rise flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-accent"
            style={{ "--line-delay": "60ms" } as React.CSSProperties}
          >
            <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
            {DOCTOR_TAGLINE}
          </p>

          <h1 className="mt-8 font-serif text-[clamp(46px,8.2vw,108px)] font-normal leading-[0.95] tracking-[-0.025em] text-ink">
            <span className="line-mask">
              <span style={{ "--line-delay": "140ms" } as React.CSSProperties}>
                Your smile,
              </span>
            </span>
            <span className="line-mask">
              <span
                className="italic text-accent"
                style={{ "--line-delay": "280ms" } as React.CSSProperties}
              >
                but still you.
              </span>
            </span>
          </h1>

          <div
            className="fade-rise mt-10 flex max-w-[440px] flex-col gap-5 border-t border-solid border-ink/12 pt-7"
            style={{ "--line-delay": "620ms" } as React.CSSProperties}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Modern dentistry with a personal touch
            </p>
            <p className="text-[17px] leading-[1.7] text-ink-muted">
              A modern dental experience built around comfort, confidence,
              thoughtful care, and a more personal relationship with your smile.
            </p>
          </div>

          <div
            className="fade-rise mt-10 flex flex-wrap gap-3"
            style={{ "--line-delay": "760ms" } as React.CSSProperties}
          >
            <ButtonLink href="#book">
              Book Appointment
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/button:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href="#about" variant="outline">
              Meet {DOCTOR_NAME}
            </ButtonLink>
          </div>
        </div>

        <div
          className="fade-rise relative lg:col-span-5 lg:col-start-8 lg:mt-24"
          style={{ "--line-delay": "380ms" } as React.CSSProperties}
        >
          <Image
            src={DOCTOR_PORTRAITS.hero}
            alt={DOCTOR_NAME}
            width={1320}
            height={1655}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 460px"
            className="block h-auto w-full saturate-[0.92]"
          />

          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-[2px] border border-solid border-ink/10 bg-bg/95 px-6 py-4 shadow-[0_18px_50px_-30px_rgba(23,19,17,0.55)] backdrop-blur-md lg:-left-12">
            <span className="size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_4px_rgba(135,67,75,0.14)]" />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
                Opening Soon
              </p>
              <p className="mt-1 text-[12px] tracking-[0.04em] text-ink-muted">
                Cairo, Egypt
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

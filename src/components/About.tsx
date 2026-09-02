import Image from "next/image";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { DOCTOR_NAME, DOCTOR_PORTRAITS } from "@/data/doctor";

const ABOUT_META = [
  { label: "Based in", value: "Cairo, Egypt", accent: false },
  { label: "Clinic", value: "Opening Soon", accent: true },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <Image
              src={DOCTOR_PORTRAITS.about}
              alt={DOCTOR_NAME}
              width={1320}
              height={1657}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="block h-auto w-full saturate-[0.92]"
            />
          </Reveal>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-20">
            <Reveal>
              <Eyebrow>About</Eyebrow>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mt-8 font-serif text-[clamp(34px,4.6vw,64px)] leading-[1.02] tracking-[-0.025em] text-ink">
                More than a <em className="italic">dental</em> appointment.
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 flex flex-col gap-6 border-t border-solid border-ink/12 pt-8">
                <p className="text-[17px] leading-[1.75] text-ink-muted">
                  {DOCTOR_NAME} is a dentist and digital creator building a
                  modern approach to dental care — one that feels clear,
                  comfortable, approachable, and personal.
                </p>
                <p className="text-[17px] leading-[1.75] text-ink-muted">
                  She&apos;s documenting the journey of building her own practice
                  from the ground up — sharing the process, the lessons, and the
                  vision for a clinic that feels genuinely different.
                </p>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <dl className="mt-12 flex flex-wrap gap-x-14 gap-y-6">
                {ABOUT_META.map(({ label, value, accent }) => (
                  <div key={label}>
                    <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                      {label}
                    </dt>
                    <dd
                      className={`mt-2 font-serif text-[22px] tracking-[-0.01em] ${
                        accent ? "text-accent italic" : "text-ink"
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={360}>
              <ButtonLink href="#content" variant="outline" className="mt-12">
                More about me
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

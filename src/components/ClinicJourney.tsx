import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";

const JOURNEY_STAGES = [
  {
    number: "01",
    title: "Graduation",
    description: "Completing dental school and beginning the journey.",
  },
  {
    number: "02",
    title: "Planning",
    description: "Researching, designing, and shaping the approach.",
  },
  {
    number: "03",
    title: "Building the Vision",
    description: "Defining how the practice should look and feel.",
  },
  {
    number: "04",
    title: "Future Clinic",
    description: "Almost there — details to be announced shortly.",
    current: true,
  },
];

export default function ClinicJourney() {
  return (
    <section className="py-24 md:py-36">
      <Container>
        <div className="max-w-[40ch]">
          <Reveal>
            <Eyebrow>The Journey</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-8 font-serif text-[clamp(34px,4.6vw,64px)] leading-[1.02] tracking-[-0.025em] text-ink">
              Building something <em className="italic">of my own.</em>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 text-[17px] leading-[1.75] text-ink-muted">
              A look at the journey from graduation to creating a modern dental
              practice.
            </p>
          </Reveal>
        </div>

        <ol className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STAGES.map(({ number, title, description, current }, index) => (
            <Reveal
              as="li"
              key={number}
              delay={index * 90}
              className="border-t border-solid border-ink/14 pt-8 pb-10 lg:pr-10 lg:pb-0"
            >
              <span
                className={`block font-serif text-[46px] leading-none tracking-[-0.02em] ${
                  current ? "text-accent" : "text-champagne"
                }`}
              >
                {number}
              </span>

              <h3
                className={`mt-7 font-serif text-[24px] tracking-[-0.01em] ${
                  current ? "text-accent italic" : "text-ink"
                }`}
              >
                {title}
              </h3>

              <p className="mt-3 max-w-[30ch] text-[14px] leading-[1.7] text-ink-muted">
                {description}
              </p>

              {current && (
                <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                  <span className="size-1 rounded-full bg-accent" />
                  Current
                </span>
              )}
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

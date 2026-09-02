import { DOCTOR_NAME } from "@/data/doctor";

const MARQUEE_ITEMS = [
  DOCTOR_NAME,
  "Dentistry",
  "Cairo",
  "Personal Care",
  "Modern Smiles",
];

function MarqueeSequence() {
  return (
    <span className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-8 font-serif text-[clamp(28px,4vw,54px)] leading-none tracking-[-0.01em] text-ink/25">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-champagne"
          />
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  return (
    <section
      aria-hidden="true"
      className="overflow-hidden border-y border-solid border-ink/8 py-8 md:py-10"
    >
      <div className="marquee-track flex w-max items-center">
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </section>
  );
}

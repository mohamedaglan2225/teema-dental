import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";

const CONTENT_CARDS = [
  {
    category: "Dental Tips",
    description: "Quick tips for a healthier smile at home.",
    image: "/images/content-dental-tips.png",
    alt: "Dental clinic equipment",
    objectPosition: "object-center",
  },
  {
    category: "Clinic Journey",
    description: "Behind the scenes of building a modern practice.",
    image: "/images/content-clinic-journey.png",
    alt: "Modern dental clinic",
    objectPosition: "object-[78%_50%]",
  },
  {
    category: "Smile Education",
    description: "Breaking down dental care into plain language.",
    image: "/images/content-smile-education.png",
    alt: "Dental instruments",
    objectPosition: "object-center",
  },
  {
    category: "Behind the Scenes",
    description: "The real process behind a dental clinic.",
    image: "/images/content-behind-scenes.png",
    alt: "Dental clinic equipment and chair",
    objectPosition: "object-[22%_50%]",
  },
];

export default function ContentSection() {
  return (
    <section id="content" className="scroll-mt-24 bg-surface py-24 md:py-36">
      <Container>
        <div className="max-w-[46ch]">
          <Reveal>
            <Eyebrow>Content</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-8 font-serif text-[clamp(34px,4.6vw,64px)] leading-[1.02] tracking-[-0.025em] text-ink">
              Dentistry,{" "}
              <em className="italic">without the complicated language.</em>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 text-[16px] leading-[1.75] text-ink-muted">
              Simple conversations about dental care, smiles, clinic life, and
              the journey behind building a practice.
            </p>
          </Reveal>
        </div>

        <ul className="scrollbar-hide -mx-5 mt-16 flex gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4 lg:gap-5">
          {CONTENT_CARDS.map(
            ({ category, description, image, alt, objectPosition }, index) => (
              <Reveal
                as="li"
                key={category}
                delay={index * 90}
                className={`w-[238px] shrink-0 md:w-auto ${
                  index % 2 === 1 ? "lg:mt-16" : ""
                }`}
              >
                <article className="group flex h-full flex-col">
                  <div className="relative aspect-3/4 w-full overflow-hidden rounded-[2px] bg-surface">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 238px, (max-width: 1024px) 45vw, 280px"
                      className={`object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] ${objectPosition}`}
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-bg/70 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ink backdrop-blur-sm">
                      {category}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-t border-solid border-ink/12 pt-4">
                    <p className="text-[14px] leading-[1.6] text-ink-muted">
                      {description}
                    </p>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.2}
                      className="mt-0.5 size-4 shrink-0 text-ink/25 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>
                </article>
              </Reveal>
            ),
          )}
        </ul>
      </Container>
    </section>
  );
}

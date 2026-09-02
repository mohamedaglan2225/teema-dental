"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";

const FAQS = [
  {
    question: "How will appointment booking work?",
    answer:
      "Appointments will be requested online and confirmed directly. Details will be announced soon.",
  },
  {
    question: "Where will the clinic be located?",
    answer:
      "The clinic will be based in Cairo, Egypt. The exact address will be announced closer to opening.",
  },
  {
    question: "Which services will be available?",
    answer:
      "A range of dental services will be offered, including consultations, cleaning, and cosmetic treatments. The full list will be confirmed before opening.",
  },
  {
    question: "Can appointments be changed or cancelled?",
    answer: "Details will be announced soon.",
  },
  {
    question: "When will the clinic open?",
    answer:
      "The clinic is opening soon. Book an appointment request to be among the first to know.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-36">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Questions</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 font-serif text-[clamp(34px,4.6vw,60px)] leading-[1.02] tracking-[-0.025em] text-ink">
                Questions? <em className="italic">We&apos;ve got you.</em>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index;
              return (
                <Reveal
                  key={question}
                  delay={index * 60}
                  className="border-t border-solid border-ink/14 last:border-b"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="flex w-full cursor-pointer items-center justify-between gap-8 border-none bg-transparent py-7 text-left font-sans"
                    >
                      <span
                        className={`font-serif text-[21px] leading-snug tracking-[-0.01em] transition-colors duration-500 md:text-[24px] ${
                          isOpen ? "text-accent" : "text-ink"
                        }`}
                      >
                        {question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative mt-1 size-4 shrink-0"
                      >
                        <span
                          className={`absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 transition-colors duration-500 ${
                            isOpen ? "bg-accent" : "bg-ink/45"
                          }`}
                        />
                        <span
                          className={`absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? "rotate-0 bg-accent opacity-0" : "rotate-90 bg-ink/45"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${index}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[52ch] pb-8 text-[16px] leading-[1.75] text-ink-muted">
                        {answer}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

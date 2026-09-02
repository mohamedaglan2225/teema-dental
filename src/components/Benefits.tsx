import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";

const BENEFITS = [
  {
    title: "Easy Booking",
    description: "Request your appointment online in a few simple steps.",
  },
  {
    title: "Clear Communication",
    description: "No confusing terms — just honest, simple explanations.",
  },
  {
    title: "Personalized Experience",
    description: "Every visit is tailored to your comfort and individual needs.",
  },
  {
    title: "Appointment Reminders",
    description: "Timely reminders so your next visit is never forgotten.",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ title, description }, index) => (
            <Reveal
              key={title}
              delay={index * 80}
              className="border-t border-solid border-ink/14 pt-7 pb-9 last:pb-0 sm:pb-10 lg:pb-0"
            >
              <dt className="font-serif text-[21px] tracking-[-0.01em] text-ink">
                {title}
              </dt>
              <dd className="mt-3 max-w-[32ch] text-[14px] leading-[1.7] text-ink-muted">
                {description}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

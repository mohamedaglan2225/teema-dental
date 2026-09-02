import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";

export default function BrandStatement() {
  return (
    <section className="py-28 md:py-40">
      <Container className="text-center">
        <Reveal>
          <p className="mx-auto max-w-[16ch] font-serif text-[clamp(34px,5.6vw,76px)] leading-[1.08] tracking-[-0.02em] text-ink md:max-w-[24ch]">
            Dentistry should feel less{" "}
            <em className="italic text-accent">intimidating,</em> more{" "}
            <em className="italic">personal,</em> and more{" "}
            <em className="italic">human.</em>
          </p>
        </Reveal>
        <Reveal delay={160}>
          <span className="mx-auto mt-14 block h-px w-16 bg-champagne" />
        </Reveal>
      </Container>
    </section>
  );
}

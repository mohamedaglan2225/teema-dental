import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import { DOCTOR_NAME, DOCTOR_TAGLINE } from "@/data/doctor";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Book", href: "#book" },
  { label: "Content", href: "#content" },
];

const COLUMN_HEADING =
  "text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted";

export default function Footer() {
  return (
    <footer className="border-t border-solid border-ink/12">
      <Container>
        <Reveal className="grid grid-cols-1 gap-14 py-20 sm:grid-cols-2 md:py-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="font-serif text-[clamp(28px,3.2vw,42px)] leading-none tracking-[-0.02em] text-ink">
              {DOCTOR_NAME}
            </p>
            <p className="mt-5 text-[12px] uppercase tracking-[0.2em] text-ink-muted">
              {DOCTOR_TAGLINE}
            </p>
          </div>

          <nav className="lg:col-span-2 lg:col-start-6">
            <h2 className={COLUMN_HEADING}>Navigation</h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[15px] text-ink-muted no-underline underline-offset-[6px] transition-colors duration-300 hover:text-accent hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={COLUMN_HEADING}>Location</h2>
            <p className="mt-6 text-[15px] text-ink-muted">Cairo, Egypt</p>
            <p className="mt-4 flex items-center gap-2.5 text-[12px] uppercase tracking-[0.16em] text-accent">
              <span className="size-1 rounded-full bg-accent" />
              Clinic Opening Soon
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col items-start gap-4 border-t border-solid border-ink/12 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[12px] tracking-[0.04em] text-ink-muted">
            © {new Date().getFullYear()} {DOCTOR_NAME}. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy", "Terms"].map((label) => (
              <a
                key={label}
                href="#home"
                className="text-[12px] tracking-[0.04em] text-ink-muted no-underline underline-offset-[6px] transition-colors duration-300 hover:text-accent hover:underline"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

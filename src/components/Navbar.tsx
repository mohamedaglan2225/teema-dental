"use client";

import { useEffect, useState } from "react";
import { DOCTOR_NAME } from "@/data/doctor";
import { ButtonLink } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Book", href: "#book" },
  { label: "Content", href: "#content" },
];

const LINK_CLASSES =
  "group relative text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted no-underline transition-colors duration-500 hover:text-ink";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageNoticeOpen, setLanguageNoticeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center border-b border-solid transition-[height,background-color,border-color,backdrop-filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "h-[68px] border-ink/10 bg-bg/85 backdrop-blur-xl"
            : "h-[92px] border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1240px] items-center px-5 md:px-8 lg:px-16">
          <a
            href="#home"
            className="shrink-0 font-serif text-[19px] tracking-[-0.01em] text-ink no-underline transition-opacity duration-300 hover:opacity-70"
          >
            {DOCTOR_NAME}
          </a>

          <nav className="hidden flex-1 justify-center gap-9 lg:flex xl:gap-12">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} className={LINK_CLASSES}>
                {label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-6 lg:flex">
            <button
              type="button"
              onClick={() => setLanguageNoticeOpen(true)}
              className="cursor-pointer border-none bg-transparent font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted transition-colors duration-500 hover:text-ink"
            >
              AR / EN
            </button>
            <ButtonLink href="#book" size="sm">
              Book Appointment
            </ButtonLink>
          </div>

          <button
            type="button"
            className="ml-auto flex cursor-pointer flex-col gap-[6px] border-none bg-transparent p-2 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`block h-px w-6 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-ink transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-px w-6 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg/98 px-5 pt-28 pb-12 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col">
            {NAV_LINKS.map(({ label, href }, index) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="fade-rise border-b border-solid border-ink/10 py-5 font-serif text-[34px] tracking-[-0.02em] text-ink no-underline"
                style={{ "--line-delay": `${index * 60}ms` } as React.CSSProperties}
              >
                {label}
              </a>
            ))}
          </nav>
          <ButtonLink
            href="#book"
            onClick={() => setMenuOpen(false)}
            className="mt-10 w-full"
          >
            Book Appointment
          </ButtonLink>
        </div>
      )}

      {languageNoticeOpen && (
        <div
          role="status"
          className="fade-rise fixed bottom-8 left-1/2 z-100 flex max-w-[calc(100vw-2.5rem)] -translate-x-1/2 items-center gap-4 rounded-[2px] bg-espresso px-6 py-4 text-[13px] tracking-[0.02em] text-bg shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]"
        >
          <span>Arabic (RTL) support is planned.</span>
          <button
            type="button"
            onClick={() => setLanguageNoticeOpen(false)}
            className="cursor-pointer border-none bg-transparent p-0 text-[18px] leading-none text-bg/45 transition-colors duration-300 hover:text-bg"
            aria-label="Dismiss notice"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}

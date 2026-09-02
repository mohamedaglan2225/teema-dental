import type { ReactNode } from "react";

export default function Eyebrow({
  children,
  className,
  tone = "accent",
}: {
  children: ReactNode;
  className?: string;
  tone?: "accent" | "muted" | "champagne";
}) {
  const toneClass = {
    accent: "text-accent",
    muted: "text-ink-muted",
    champagne: "text-champagne",
  }[tone];

  return (
    <p
      className={[
        "flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em]",
        toneClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-45" />
      {children}
    </p>
  );
}

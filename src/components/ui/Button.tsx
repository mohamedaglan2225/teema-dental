import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "inverse";
type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "group/button relative inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-none font-sans font-medium tracking-[0.01em] no-underline transition-[transform,background-color,border-color,color,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015] active:scale-[0.99] disabled:scale-100 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-ink/6 disabled:text-ink/25 disabled:opacity-100 hover:disabled:scale-100";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-bg hover:bg-[#733840]",
  outline:
    "border border-solid border-ink/18 bg-transparent text-ink hover:border-ink/40 hover:bg-ink/[0.03]",
  inverse:
    "border border-solid border-bg/20 bg-transparent text-bg/75 hover:border-champagne/60 hover:text-bg",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[46px] px-6 py-3 text-[13px]",
  md: "min-h-[52px] px-8 py-3.5 text-[14px]",
  lg: "min-h-[58px] px-10 py-4 text-[15px]",
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

function classesFor({ variant = "primary", size = "md", className }: StyleProps) {
  return [baseClasses, variantClasses[variant], sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = StyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof StyleProps>;

type ButtonLinkProps = StyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof StyleProps>;

export default function Button({
  variant,
  size,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button {...rest} className={classesFor({ variant, size, className, children })}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a {...rest} className={classesFor({ variant, size, className, children })}>
      {children}
    </a>
  );
}

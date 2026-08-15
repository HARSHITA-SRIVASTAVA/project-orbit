import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white shadow-[0_10px_30px_-8px_var(--glow-blue)] [background-image:linear-gradient(100deg,var(--grad-from),var(--grad-to))] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_var(--glow-violet)]",
  secondary:
    "border border-border-strong bg-surface/70 text-foreground backdrop-blur hover:-translate-y-0.5 hover:border-accent hover:text-accent",
  ghost:
    "text-muted hover:bg-surface-2 hover:text-foreground",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external,
  className = "",
  ariaLabel,
  type = "button",
}: ButtonProps) {
  const classes = `${buttonClasses(variant, size)} ${className}`;

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}

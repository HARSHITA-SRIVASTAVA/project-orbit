import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className = "",
}: SectionHeadingProps) {
  const Heading = as;
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      <div
        className={`flex items-center gap-2.5 ${centered ? "justify-center" : ""}`}
      >
        <span className="h-px w-6 [background-image:linear-gradient(90deg,var(--grad-from),var(--grad-to))]" />
        <span className="label-mono text-accent">{eyebrow}</span>
      </div>

      <Heading
        className={`mt-4 text-pretty text-3xl font-black tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.08] ${
          as === "h1" ? "sm:text-5xl lg:text-6xl" : ""
        }`}
      >
        {title}
      </Heading>

      {description && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

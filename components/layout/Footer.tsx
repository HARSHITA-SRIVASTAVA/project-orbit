import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";
import OrbitLogo from "@/components/layout/OrbitLogo";
import { navItems } from "@/components/layout/navItems";

const socials = [
  { label: "GitHub", href: "https://github.com/HARSHITA-SRIVASTAVA", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/harshita-srivastava-07b043292/",
    external: true,
  },
  { label: "Email", href: "mailto:srivastavaharshita1704@gmail.com", external: false },
  { label: "Resume", href: "/resume.pdf", external: true },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-2">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:py-16">
          <div className="max-w-sm">
            <OrbitLogo />
            <p className="mt-5 leading-relaxed text-muted">
              Building reliable software, meaningful products, and impactful
              digital experiences — one mission at a time.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <p className="label-mono text-faint">Navigate</p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="label-mono text-faint">Connect</p>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex w-fit items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                {s.label}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Project Orbit — Harshita Srivastava.</p>
          <p className="label-mono">Designed &amp; developed with intent</p>
        </div>
      </Container>
    </footer>
  );
}

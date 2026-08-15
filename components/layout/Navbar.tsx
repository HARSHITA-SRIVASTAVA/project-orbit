import OrbitLogo from "./OrbitLogo";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Engineering", href: "/engineering" },
  { label: "Experience", href: "/experience" },
  { label: "Milestones", href: "/milestones" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/70">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <OrbitLogo />
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}
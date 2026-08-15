import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import Container from "@/components/layout/Container";
import { buttonClasses } from "@/components/ui/Button";
import AvailabilityBadge from "./AvailabilityBadge";
import ProfileCard from "./ProfileCard";
import OrbitStatus from "./OrbitStatus";
import TechStack from "./TechStack";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* technical grid backdrop */}
      <div aria-hidden="true" className="orbit-grid absolute inset-0 -z-10" />

      <Container className="relative pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16">
          {/* Left: copy */}
          <div className="animate-fade-up max-w-2xl">
            <AvailabilityBadge />

            <h1 className="mt-6 text-balance text-4xl font-black leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Harshita
              <br />
              <span className="text-gradient">Srivastava</span>
            </h1>

            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold text-foreground sm:text-xl">
              <span>Backend Engineer</span>
              <span className="text-faint">/</span>
              <span>Full Stack Developer</span>
            </p>

            <p className="mt-3 inline-flex items-center gap-2 font-mono text-sm text-muted">
              <span className="text-accent">9.5 CGPA</span>
              <span className="text-faint">·</span>
              RV Institute of Technology and Management
            </p>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Turning ideas into reliable software through backend engineering,
              full-stack development, and continuous learning — currently
              building with Java, Spring Boot, MERN, and modern web
              technologies.
            </p>

            <div className="mt-8">
              <TechStack />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/engineering" className={buttonClasses("primary", "lg")}>
                View Engineering
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary", "lg")}
              >
                <FileText className="h-4 w-4" />
                View Resume
              </a>
            </div>
          </div>

          {/* Right: profile + telemetry */}
          <div className="animate-fade-up mx-auto w-full max-w-md space-y-4 lg:mx-0 lg:justify-self-end [animation-delay:120ms]">
            <ProfileCard />
            <OrbitStatus />
          </div>
        </div>
      </Container>
    </section>
  );
}

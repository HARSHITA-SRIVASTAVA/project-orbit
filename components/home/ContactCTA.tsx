import { Mail, FileText } from "lucide-react";
import Container from "@/components/layout/Container";
import { buttonClasses } from "@/components/ui/Button";

export default function ContactCTA() {
  return (
    <section className="section-rule py-20 lg:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/70 px-6 py-14 text-center sm:px-10 lg:py-20">
          {/* ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(60% 80% at 50% 0%, var(--glow-blue), transparent 70%), radial-gradient(50% 60% at 80% 100%, var(--glow-violet), transparent 70%)",
            }}
          />

          <span className="label-mono text-accent">Next Mission</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-black tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Ready to build something reliable together?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted sm:text-lg">
            Open to Software Engineering, Backend, and Full Stack opportunities.
            Let&apos;s talk about how I can contribute to your team.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:srivastavaharshita1704@gmail.com"
              className={buttonClasses("primary", "lg")}
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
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
      </Container>
    </section>
  );
}

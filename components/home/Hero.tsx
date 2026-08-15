import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";
import OrbitStatus from "./OrbitStatus";
import AvailabilityBadge from "./AvailabilityBadge";
import ProfileCard from "./ProfileCard";
import Link from "next/link";
import TechStack from "./TechStack";

export default function Hero() {
  return (
    <section className="pb-12 pt-6">
      <Container>
        <AvailabilityBadge />
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center xl:gap-8">
          <div className="max-w-[640px]">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              Project Orbit
            </p>

            <h1 className="mt-6 max-w-[620px] text-5xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-6xl lg:text-7xl">
              Harshita Srivastava
            </h1>

            <p className="mt-4 text-2xl font-bold text-blue-600 dark:text-cyan-300">
              Backend Engineer · Full Stack Developer
            </p>

            <p className="mt-3 text-base font-medium text-slate-800 dark:text-slate-200">
              9.5 CGPA • RV Institute of Technology and Management
            </p>

            <p className="mt-8 max-w-[620px] text-xl leading-relaxed text-slate-600 dark:text-slate-300">
              Turning ideas into reliable software through backend engineering,
              full-stack development, and continuous learning.
            </p>

            <p className="mt-4 max-w-[620px] text-slate-600 dark:text-slate-300">
              Currently building projects with Java, Spring Boot, MERN, and modern web technologies while continuously improving problem-solving and system design skills.
            </p>

            <TechStack />

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/engineering">
                <Button>View Engineering</Button>
              </Link>

              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary">View Resume ↗</Button>
              </a>
            </div>
          </div>

          <div className="space-y-4 lg:justify-self-end">
            <div className="w-full max-w-[560px]">
              <ProfileCard />
            </div>
            <div className="w-full max-w-[560px]">
              <OrbitStatus />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
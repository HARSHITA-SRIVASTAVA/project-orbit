import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="relative">
      {/* soft ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem] opacity-70 blur-2xl"
        style={{
          backgroundImage:
            "radial-gradient(60% 60% at 70% 20%, var(--glow-blue), transparent 70%), radial-gradient(50% 50% at 20% 90%, var(--glow-violet), transparent 70%)",
        }}
      />

      {/* gradient frame */}
      <div className="rounded-[2rem] p-px [background-image:linear-gradient(150deg,var(--grad-from),transparent_45%,var(--grad-to))]">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/profile.jpg"
              alt="Harshita Srivastava"
              fill
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover object-[center_20%]"
              priority
            />
            {/* readability gradient at the base */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
            />

            {/* status chip */}
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 animate-status-pulse rounded-full bg-emerald-400" />
              <span className="label-mono text-[0.6rem] text-white/90">
                Mission Active
              </span>
            </div>

            {/* footer caption over image */}
            <div className="absolute inset-x-4 bottom-4">
              <p className="text-sm font-bold text-white">Backend Engineering</p>
              <p className="mt-0.5 font-mono text-xs text-white/70">
                Java · Spring Boot · MERN
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

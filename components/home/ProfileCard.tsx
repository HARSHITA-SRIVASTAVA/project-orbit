import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="w-full rounded-[2rem] border border-blue-100/80 bg-white/80 p-4 shadow-[0_24px_80px_rgba(37,99,235,0.10)] backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/70">
      <div className="relative mx-auto mt-6 h-[360px] w-[82%] max-w-[540px] overflow-hidden rounded-[1.5rem] sm:h-[390px] md:h-[420px] lg:h-[440px] xl:h-[500px]">
        <Image
          src="/profile.jpg"
          alt="Harshita Srivastava"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-[center_25%]"
          priority
        />
      </div>

      <div className="p-6">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600 dark:text-cyan-300">
          Mission Profile
        </p>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-bold text-slate-950 dark:text-slate-50">Backend Engineering</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Java • Spring Boot • MERN</p>
          </div>

          <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            Active
          </div>
        </div>
      </div>
    </div>
  );
}
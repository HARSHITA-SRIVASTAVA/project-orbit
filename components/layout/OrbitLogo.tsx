export default function OrbitLogo() {
  return (
    <div className="group flex cursor-pointer select-none items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-lg shadow-blue-600/20 dark:from-cyan-400 dark:via-blue-500 dark:to-violet-600">
        <span className="text-lg font-black text-white">O</span>
      </div>

      <div className="leading-none">
        <p className="text-sm font-black tracking-[0.18em] text-slate-950 dark:text-slate-50">
          PROJECT <span className="text-blue-600 dark:text-cyan-300">ORBIT</span>
        </p>

        <p className="mt-1 text-[11px] font-medium tracking-[0.25em] text-slate-500 dark:text-slate-400">
          MISSION CONTROL
        </p>
      </div>
    </div>
  );
}
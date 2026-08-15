export default function OrbitLogo() {
  return (
    <div className="group flex select-none items-center gap-3">
      <span className="relative flex h-9 w-9 items-center justify-center">
        {/* orbit ring */}
        <span className="absolute inset-0 rounded-full border border-border-strong transition-colors group-hover:border-accent" />
        <span className="absolute inset-0 animate-spin-slow">
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_var(--glow-blue)]" />
        </span>
        {/* core */}
        <span className="h-3 w-3 rounded-full [background-image:linear-gradient(135deg,var(--grad-from),var(--grad-to))]" />
      </span>

      <span className="leading-none">
        <span className="block text-[0.82rem] font-extrabold tracking-[0.16em] text-foreground">
          PROJECT <span className="text-gradient">ORBIT</span>
        </span>
        <span className="label-mono mt-1 block text-[0.6rem] text-faint">
          Mission Control
        </span>
      </span>
    </div>
  );
}

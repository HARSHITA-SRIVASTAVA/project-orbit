const statusItems = [
  { label: "Status", value: "Active", highlight: true },
  { label: "Primary Focus", value: "Software Engineering", highlight: false },
  {
    label: "Current Orbit",
    value: "Backend Systems · MERN Development",
    highlight: false,
  },
  { label: "Latest Mission", value: "Building Project Orbit", highlight: false },
];

export default function OrbitStatus() {
  return (
    <div className="rounded-3xl border border-border bg-surface/70 p-5 backdrop-blur sm:p-6">
      <div className="flex items-center justify-between">
        <p className="label-mono text-accent">Orbit Status</p>
        <span className="label-mono text-[0.6rem] text-faint">Telemetry</span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
        {statusItems.map((item) => (
          <div
            key={item.label}
            className="border-l-2 pl-3"
            style={{
              borderColor: item.highlight ? "var(--success)" : "var(--border-strong)",
            }}
          >
            <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-faint">
              {item.label}
            </dt>
            <dd
              className={`mt-1 text-sm font-semibold ${
                item.highlight ? "text-success" : "text-foreground"
              }`}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

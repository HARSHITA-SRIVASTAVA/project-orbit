export default function AvailabilityBadge() {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/70 py-1.5 pl-2.5 pr-4 backdrop-blur">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-status-pulse rounded-full bg-success opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
      </span>
      <span className="text-xs font-semibold text-foreground sm:text-sm">
        Open to SDE · Backend · Full Stack roles
      </span>
    </div>
  );
}

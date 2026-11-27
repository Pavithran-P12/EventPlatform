import Spinner from "@/components/spinner";

export default function PageSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="animate-pulse" role="status" aria-label="Loading">
      <div className="flex items-center gap-3">
        <Spinner className="h-6 w-6" />
        <span className="text-sm font-medium text-muted-foreground">Loading…</span>
      </div>
      <div className="mt-5 h-7 w-48 rounded-lg bg-muted" />
      <div className="mt-2 h-4 w-72 max-w-full rounded bg-muted" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="h-16 rounded-2xl bg-card border border-border"
          />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="flex flex-col gap-8" role="status" aria-label="Loading">
      <div className="flex flex-col gap-2">
        <div className="h-4 w-48 animate-pulse rounded-lg bg-adm-input" />
        <div className="h-8 w-64 animate-pulse rounded-lg bg-adm-input" />
      </div>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-adm-card p-4">
            <div className="h-10 w-10 animate-pulse rounded-lg bg-adm-input" />
            <div className="mt-4 h-8 w-16 animate-pulse rounded-lg bg-adm-input" />
            <div className="mt-2 h-4 w-32 animate-pulse rounded-lg bg-adm-input" />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center justify-between rounded-2xl border border-white/10 bg-adm-card p-4">
            <div className="flex flex-col gap-2">
              <div className="h-4 w-40 animate-pulse rounded-lg bg-adm-input" />
              <div className="h-4 w-56 animate-pulse rounded-lg bg-adm-input" />
            </div>
            <div className="h-6 w-20 animate-pulse rounded-full bg-adm-input" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}

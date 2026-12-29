export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-zinc-50 flex" aria-busy="true">
      {/* Sidebar Skeleton */}
      <aside className="hidden lg:flex w-60 shrink-0 border-r border-zinc-200 bg-white flex-col">
        <div className="h-14 px-4 border-b border-zinc-200 flex items-center">
          <div className="h-6 w-28 rounded skeleton-shimmer" />
        </div>
        <div className="p-3 space-y-5 flex-1">
          {[3, 5, 4].map((count, g) => (
            <div key={g} className="space-y-2">
              <div className="h-3 w-20 rounded skeleton-shimmer mx-2" />
              {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="h-8 w-full rounded-md skeleton-shimmer" />
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Skeleton */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="h-14 bg-white border-b border-zinc-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="h-4 w-44 rounded skeleton-shimmer" />
          <div className="flex items-center gap-2">
            <div className="h-8 w-24 rounded-md skeleton-shimmer" />
            <div className="h-8 w-20 rounded-md skeleton-shimmer" />
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="h-7 w-52 rounded skeleton-shimmer" />
              <div className="h-4 w-80 max-w-full rounded skeleton-shimmer" />
            </div>
            <div className="hidden sm:flex gap-2">
              <div className="h-9 w-28 rounded-md skeleton-shimmer" />
              <div className="h-9 w-28 rounded-md skeleton-shimmer" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
                <div className="h-3.5 w-28 rounded skeleton-shimmer" />
                <div className="h-7 w-24 rounded skeleton-shimmer" />
                <div className="h-3 w-36 rounded skeleton-shimmer" />
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
            <div className="h-5 w-40 rounded skeleton-shimmer" />
            {[1, 2, 3, 4, 5].map((r) => (
              <div key={r} className="h-11 w-full rounded-md skeleton-shimmer" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

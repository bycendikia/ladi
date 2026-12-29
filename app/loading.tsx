export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]" aria-busy="true">
      {/* Skeleton Top Bar */}
      <div className="bg-[#0f172a] border-b border-slate-800 py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-3.5 w-48 rounded skeleton-shimmer-dark" />
            <div className="hidden sm:block h-3.5 w-32 rounded skeleton-shimmer-dark" />
          </div>
          <div className="hidden md:block h-3.5 w-56 rounded skeleton-shimmer-dark" />
        </div>
      </div>

      {/* Skeleton Navbar */}
      <div className="bg-white border-b border-slate-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="h-9 w-28 rounded-lg skeleton-shimmer shrink-0" />

          <div className="hidden lg:flex items-center gap-7">
            <div className="h-4 w-16 rounded skeleton-shimmer" />
            <div className="h-4 w-28 rounded skeleton-shimmer" />
            <div className="h-4 w-20 rounded skeleton-shimmer" />
            <div className="h-4 w-16 rounded skeleton-shimmer" />
            <div className="h-4 w-14 rounded skeleton-shimmer" />
          </div>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <div className="h-9 w-28 rounded-lg skeleton-shimmer" />
            <div className="h-9 w-24 rounded-lg skeleton-shimmer" />
          </div>
          <div className="lg:hidden h-11 w-11 rounded-lg skeleton-shimmer" />
        </div>
      </div>

      {/* Skeleton HeroSlider (matches 12-col left hero + right checklist) */}
      <div className="bg-[#0f172a] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 min-h-[280px] flex flex-col justify-center space-y-5">
              <div className="h-4 w-36 rounded skeleton-shimmer-dark" />
              <div className="space-y-3">
                <div className="h-10 sm:h-12 w-full max-w-xl rounded-lg skeleton-shimmer-dark" />
                <div className="h-10 sm:h-12 w-3/4 max-w-md rounded-lg skeleton-shimmer-dark" />
              </div>
              <div className="space-y-2 max-w-xl pt-1">
                <div className="h-4 w-full rounded skeleton-shimmer-dark opacity-80" />
                <div className="h-4 w-4/5 rounded skeleton-shimmer-dark opacity-80" />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="h-12 w-44 rounded-lg skeleton-shimmer-dark" />
                <div className="h-12 w-44 rounded-lg skeleton-shimmer-dark opacity-70" />
              </div>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-8 space-y-4">
              <div className="h-3.5 w-32 rounded skeleton-shimmer-dark opacity-70" />
              <div className="space-y-3">
                <div className="h-4 w-full rounded skeleton-shimmer-dark" />
                <div className="h-4 w-11/12 rounded skeleton-shimmer-dark" />
                <div className="h-4 w-5/6 rounded skeleton-shimmer-dark" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-10 mt-10 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <div className="h-2 w-10 rounded-full skeleton-shimmer-dark" />
              <div className="h-2 w-2.5 rounded-full skeleton-shimmer-dark opacity-60" />
              <div className="h-2 w-2.5 rounded-full skeleton-shimmer-dark opacity-60" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-10 h-10 rounded-lg skeleton-shimmer-dark opacity-70" />
              <div className="w-10 h-10 rounded-lg skeleton-shimmer-dark opacity-70" />
              <div className="w-10 h-10 rounded-lg skeleton-shimmer-dark opacity-70" />
            </div>
          </div>
        </div>
      </div>

      {/* Skeleton AboutSection (matches 5-col story + 7-col L.A.D.I rows) */}
      <div className="bg-white py-20 md:py-24 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="h-3.5 w-24 rounded skeleton-shimmer" />
              <div className="h-9 w-4/5 rounded-lg skeleton-shimmer" />
              <div className="h-4 w-full rounded skeleton-shimmer" />
              <div className="h-4 w-5/6 rounded skeleton-shimmer" />
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="py-5 flex items-start gap-5">
                  <div className="w-10 h-10 rounded-lg skeleton-shimmer shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-28 rounded skeleton-shimmer" />
                    <div className="h-3.5 w-full max-w-md rounded skeleton-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

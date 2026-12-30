export function ProductSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse overflow-hidden rounded-2xl border border-slate-100 bg-white">
          <div className="aspect-[4/3] bg-slate-200" />
          <div className="space-y-3 p-4"><div className="h-4 w-3/4 rounded bg-slate-200" /><div className="h-5 w-1/2 rounded bg-slate-200" /><div className="h-3 w-2/3 rounded bg-slate-100" /></div>
        </div>
      ))}
    </div>
  );
}

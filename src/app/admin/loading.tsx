export default function AdminLoading() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="animate-pulse border-b border-line pb-5">
        <div className="skeleton h-3 w-28 rounded" />
        <div className="skeleton mt-3 h-8 w-56 rounded-lg" />
        <div className="skeleton mt-3 h-4 w-80 max-w-full rounded" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="surface-card h-28 p-4">
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton mt-4 h-7 w-20 rounded" />
            <div className="skeleton mt-3 h-3 w-32 rounded" />
          </div>
        ))}
      </div>

      <div className="surface-card animate-pulse overflow-hidden">
        <div className="h-12 border-b border-line bg-brand-soft/75 p-4">
          <div className="skeleton h-3 w-32 rounded" />
        </div>
        <div className="space-y-3 p-5">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="skeleton h-8 w-full rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

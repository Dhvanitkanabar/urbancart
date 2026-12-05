export default function ProductsLoading() {
  return (
    <div className="animate-pulse">
      <div className="skeleton h-3 w-20 rounded" />
      <div className="skeleton mt-4 h-9 w-64 rounded-lg" />
      <div className="skeleton mt-3 h-4 w-48 rounded" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 9 }, (_, index) => (
          <div key={index} className="surface-card overflow-hidden">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 p-4">
              <div className="skeleton h-3 w-1/3 rounded" />
              <div className="skeleton h-4 w-4/5 rounded" />
              <div className="skeleton h-5 w-1/2 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

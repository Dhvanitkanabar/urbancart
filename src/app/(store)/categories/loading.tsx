export default function CategoriesLoading() {
  return (
    <div className="animate-pulse">
      <div className="skeleton h-32 rounded-2xl" />
      <div className="skeleton mt-12 h-3 w-24 rounded" />
      <div className="skeleton mt-3 h-8 w-64 rounded-lg" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="surface-card overflow-hidden">
            <div className="skeleton h-44" />
            <div className="space-y-3 p-4">
              <div className="skeleton h-3 w-1/3 rounded" />
              <div className="skeleton h-5 w-2/3 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

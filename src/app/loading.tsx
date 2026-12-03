export default function Loading() {
  return (
    <div className="mx-auto max-w-[1400px] animate-pulse px-4 py-12 md:px-8">
      <div className="skeleton h-4 w-32 rounded" />
      <div className="skeleton mt-4 h-12 w-2/3 rounded-lg" />
      <div className="skeleton mt-4 h-4 w-1/2 rounded" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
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

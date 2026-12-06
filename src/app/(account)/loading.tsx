export default function AccountLoading() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-8 md:px-8 md:py-10">
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="hidden h-72 w-64 shrink-0 rounded-lg skeleton md:block" aria-hidden="true" />
        <div className="min-w-0 flex-1 space-y-6" aria-busy="true">
          <div className="surface-card p-6">
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton mt-4 h-8 w-1/2 rounded-lg" />
            <div className="skeleton mt-3 h-4 w-2/3 rounded" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="surface-card p-5">
                <div className="skeleton h-3 w-20 rounded" />
                <div className="skeleton mt-4 h-8 w-1/3 rounded" />
                <div className="skeleton mt-3 h-3 w-2/3 rounded" />
              </div>
            ))}
          </div>
          <div className="surface-card p-6">
            <div className="skeleton h-5 w-40 rounded" />
            <div className="mt-5 space-y-3">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="skeleton h-14 w-full rounded-md" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <main
      className="lg:px-desktopXPadding px-mobileXPadding mt-6"
      aria-busy="true"
    >
      <span className="sr-only">Loading photography collection</span>

      <div className="animate-pulse">
        <div className="mb-4 h-8 w-48 bg-neutral-700" />

        <div className="mb-6 h-4 w-64 bg-neutral-700" />

        <div className="grid grid-cols-3 gap-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 15 }).map((_, index) => (
            <div key={index} className="aspect-square bg-neutral-800" />
          ))}
        </div>
      </div>
    </main>
  );
}

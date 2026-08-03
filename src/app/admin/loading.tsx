export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-brand-ivory p-6">
      <div className="mx-auto max-w-6xl animate-pulse space-y-5">
        <div className="h-12 w-64 rounded-md bg-brand-sand" />
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-28 rounded-md bg-white" />
          ))}
        </div>
        <div className="h-80 rounded-md bg-white" />
      </div>
    </main>
  );
}

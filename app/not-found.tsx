export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <div className="rounded-2xl border border-black/10 bg-white/60 px-6 py-10 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
        <div className="text-sm uppercase tracking-widest text-neutral-500">404</div>
        <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Page not found</h1>
        <p className="mt-2 text-neutral-700 dark:text-neutral-300">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="/" className="rounded-xl border border-black/10 bg-black px-4 py-2 text-sm font-medium text-white shadow hover:opacity-90 dark:border-white/10">
            Back to Home
          </a>
          <a href="#contact" className="rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-medium shadow hover:bg-neutral-50 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20">
            Contact us
          </a>
        </div>
      </div>
    </main>
  )
}

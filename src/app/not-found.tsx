import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#090d16] px-4 py-20 text-center text-white">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#00a8e8]">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The route you requested could not be found. Return to the Bhuraro homepage to search live
        global flights, hotels, and travel services.
      </p>
      <Link
        href="/"
        className="brand-btn mt-6 inline-flex items-center rounded-xl px-6 py-3 text-xs font-extrabold"
      >
        Return to Home
      </Link>
    </div>
  );
}

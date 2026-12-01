import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-4 text-center">
      <div>
        <h1 className="font-display text-4xl">Η σελίδα δεν βρέθηκε</h1>
        <p className="mt-4 text-ink-soft">Page not found</p>
        <Link className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white" href="/">
          Αρχική
        </Link>
      </div>
    </main>
  );
}

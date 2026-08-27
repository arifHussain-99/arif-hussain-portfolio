import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Error 404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        This route never validated.
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted">
        The page you requested doesn’t exist — or was deprecated in a refactor.
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-6 text-sm font-medium text-[#03181d] transition-all hover:bg-accent-strong"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
        Back to safety
      </Link>
    </div>
  );
}

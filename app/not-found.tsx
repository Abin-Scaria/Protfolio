import Link from "next/link";

export const metadata = { title: "Page not found · Abin Scaria" };

export default function NotFound() {
  return (
    <div className="content inner">
      <p className="mb-4 text-sm font-semibold tracking-widest text-[var(--accent)]">404</p>
      <h1 className="title">Page not found</h1>
      <p className="subtitle">This link may be outdated. You can return home or explore my projects.</p>
      <div className="flex flex-wrap gap-4">
        <Link className="button cream" href="/">Back home</Link>
        <Link className="button glass" href="/work">View work</Link>
      </div>
    </div>
  );
}

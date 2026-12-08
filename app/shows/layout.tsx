import Link from "next/link";

export default function ShowsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav className="mb-4 flex gap-4 bg-gray-800 w-100% p-4 text-white">
        <Link className="border-r border-gray-500 pr-4 hover:bg-gray-600" href="/shows">
          All
        </Link>
        <Link className="hover:bg-gray-600" href="/shows/watchlist">
          Watchlist
        </Link>
      </nav>
      {children}
    </section>
  );
}
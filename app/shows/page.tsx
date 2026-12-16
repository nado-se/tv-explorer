import Link from "next/link";
import LikeButton from "./components/LikeButton";
import { revalidatePath } from "next/cache";
import { addToWatchlist as saveWatchlistItem } from "./watchlist-store";
import Search from "./components/Search";
import { auth } from "../lib/auth/server";
import { redirect } from "next/navigation";

type Show = { id: number; name: string; image: { medium: string } | null };

export const instant = false;

async function addToWatchlist(name: string, show_id: number) {
  "use server";
  const { data: session } = await auth.getSession();
  if (!session) redirect("/auth/login"); 
  const userId = session.user.id;
  await saveWatchlistItem(name, show_id, userId);
  revalidatePath("/shows"); // Seite nach der Änderung neu laden lassen
}

export default async function ShowsPage({ searchParams,}: { searchParams: Promise<{ q?: string }>;}) {
  await new Promise<void>((resolve) => setTimeout(resolve, 2000)); // warte 2 Sekunden

  const { q } = await searchParams; // ?q=breaking
  let shows: Show[];
  if (q) {
    const res = await fetch(`https://api.tvmaze.com/search/shows?q=${q}`);
    const data: { show: Show }[] = await res.json(); // [{ score, show }, ...]
    shows = data.map((d) => d.show);
  } else {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    shows = ((await res.json()) as Show[]).slice(0, 24);
  }
  return (
    <div>
      <Search />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {shows.map((show, index) => (
          <div key={show.id} className="card relative flex items-center gap-3 bg-white p-4 shadow hover:shadow-lg dark:bg-zinc-800">
            <Link href={`/shows/details/${show.id}`} className="absolute inset-0 z-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500" >
              <span className="sr-only">Show {show.name} öffnen</span>
            </Link>
            {show.image && (
              <img
                src={show.image.medium}
                alt={show.name}
                className="h-20 w-16 shrink-0 rounded object-cover"
              />
            )}
            <span>{show.name}</span>
            {index === 0 && (
              <div className="relative z-10">
                <LikeButton />
              </div>
            )}
            <form action={addToWatchlist.bind(null, show.name, show.id)} className="relative z-10 ml-auto">
              <button type="submit" className="text-sm text-nowrap rounded-2xl bg-black px-2 py-1 text-white hover:bg-gray-600">
                + Watchlist
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
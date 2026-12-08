import Link from "next/link";
import LikeButton from "./LikeButton";
import { revalidatePath } from "next/cache";
import { watchlist } from "./watchlist-store";

type Show = { id: number; name: string; image: { medium: string } | null };

export const instant = false;

async function addToWatchlist(name: string) {
  "use server";
  watchlist.push(name);
  revalidatePath("/shows"); // Seite nach der Änderung neu laden lassen
}

export default async function ShowsPage() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: Show[] = await res.json(); // dieser Endpoint liefert ein Array direkt

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {shows.map((show, index) => (
          <div key={show.id} className="card relative flex items-center gap-3 bg-white p-4 shadow hover:shadow-lg dark:bg-zinc-800">
            <Link href={`/shows/${show.id}`} className="absolute inset-0 z-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500" >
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
            <form action={addToWatchlist.bind(null, show.name)} className="relative z-10 ml-auto">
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
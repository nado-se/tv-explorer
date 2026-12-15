import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { deleteFromWatchlist as removeWatchlistItem, getWatchlist } from "../watchlist-store";

type WatchlistShow = {
  id: number;
  name: string;
  image: { medium: string } | null;
};

async function deleteWatchlistAction(id: number) {
  "use server";
  await removeWatchlistItem(id);
  revalidatePath("/shows/watchlist");
}

async function Watchlist() {
  const watchlist = await getWatchlist();
  const shows = await Promise.all(
    watchlist.map(async (show): Promise<WatchlistShow> => {
      const res = await fetch(`https://api.tvmaze.com/shows/${show.id}`);

      if (!res.ok) {
        return { id: show.id, name: show.name, image: null };
      }

      const details = await res.json();
      return {
        id: show.id,
        name: details.name || show.name,
        image: details.image,
      };
    }),
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {shows.length ? (
        shows.map((show) => (
          <article key={show.id} className="card relative flex items-center gap-3 bg-white p-4 shadow hover:shadow-lg dark:bg-zinc-800">
            <Link
              href={`/shows/details/${show.id}`}
              className="absolute inset-0 z-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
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
            <form action={deleteWatchlistAction.bind(null, show.id)} className="relative z-10 ml-auto">
              <button
                type="submit"
                className="cursor-pointer text-sm text-nowrap rounded-2xl bg-black px-2 py-1 text-white hover:bg-gray-600"
                aria-label={`${show.name} aus der Watchlist entfernen`}
              >
                Aus Watchlist entfernen
              </button>
            </form>
          </article>
        ))
      ) : (
        <div className="card bg-white p-4 shadow dark:bg-zinc-800">
          Die Watchlist ist leer.
        </div>
      )}
    </div>
  );
}

export default function WatchlistPage() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" aria-busy="true">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="card flex items-center gap-3 bg-white p-4 shadow dark:bg-zinc-800">
              <div className="h-20 w-16 shrink-0 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          ))}
        </div>
      }
    >
      <Watchlist />
    </Suspense>
  );
}
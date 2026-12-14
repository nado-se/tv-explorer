import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { deleteFromWatchlist as removeWatchlistItem, getWatchlist } from "../watchlist-store";


async function deleteWatchlistAction(id: number) {
    "use server";
    await removeWatchlistItem(id);
    revalidatePath("/shows/watchlist");
  }


async function Watchlist() {
  
  const watchlist = await getWatchlist();

  return (
    <ul className="flex flex-col flex-wrap gap-2">
      {watchlist.length ? (
        watchlist.map((show) => (
          <li className="flex justify-between rounded-full w-sm border border-gray-300 px-4 py-2 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600" key={show.id} >
            <span>
              <a href={`/shows/details/${show.id}`} className="mx-2">👉</a>
              {show.name}
            </span>
            <form action={deleteWatchlistAction.bind(null, show.id)}>
              <button type="submit" className="cursor-pointer">
                🗑️
              </button>
            </form>
          </li>
        ))
      ) : (
        <li className="rounded-full border border-gray-300 px-4 py-2 dark:border-gray-600">
          empty
        </li>
      )}
    </ul>
  );
}

export default function WatchlistPage() {
  return (
    <Suspense
      fallback={
        <ul className="flex flex-col flex-wrap gap-2" aria-busy="true">
          <li className="rounded-full w-sm border border-gray-300 px-4 py-2 dark:border-gray-600">
            Lade watchlist...
          </li>
        </ul>
      }
    >
      <Watchlist />
    </Suspense>
  );
}
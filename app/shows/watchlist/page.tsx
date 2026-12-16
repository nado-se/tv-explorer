import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { deleteFromWatchlist as removeWatchlistItem, getWatchlist } from "../watchlist-store";
import { auth } from "../../lib/auth/server";
import { redirect } from "next/navigation";

type WatchlistShow = {
  id: number;
  name: string;
  image: { medium: string } | null;
  airedEpisodes: number;
  totalEpisodes: number;
  nextEpisode: {
    name: string;
    season: number;
    number: number | null;
    airdate: string;
  } | null;
};

type Episode = {
  name: string;
  season: number;
  number: number | null;
  airdate: string;
};

function formatDate(date: string) {
  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsedDate);
}

async function deleteWatchlistAction(id: number) {
  "use server";
  await removeWatchlistItem(id);
  revalidatePath("/shows/watchlist");
}

async function Watchlist() {
  const { data: session } = await auth.getSession();
  if (!session) redirect("/auth/login");
  const userId = session.user.id;
  const watchlist = await getWatchlist(userId);
  const shows = await Promise.all(
    watchlist.map(async (show): Promise<WatchlistShow> => {
      const [showRes, episodesRes] = await Promise.all([
        fetch(`https://api.tvmaze.com/shows/${show.id}?embed=nextepisode`),
        fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`),
      ]);

      if (!showRes.ok) {
        return {
          id: show.id,
          name: show.name,
          image: null,
          airedEpisodes: 0,
          totalEpisodes: 0,
          nextEpisode: null,
        };
      }

      const details = await showRes.json();
      const episodes: Episode[] = episodesRes.ok ? await episodesRes.json() : [];
      const today = new Date().toISOString().slice(0, 10);
      const datedEpisodes = episodes.filter((episode) => episode.airdate);
      const airedEpisodes = datedEpisodes.filter((episode) => episode.airdate <= today).length;
      const nextEpisode =
        details._embedded?.nextepisode ||
        datedEpisodes
          .filter((episode) => episode.airdate >= today)
          .sort((a, b) => a.airdate.localeCompare(b.airdate))[0] ||
        null;

      return {
        id: show.id,
        name: details.name || show.name,
        image: details.image,
        airedEpisodes,
        totalEpisodes: datedEpisodes.length,
        nextEpisode: nextEpisode
          ? {
              name: nextEpisode.name,
              season: nextEpisode.season,
              number: nextEpisode.number,
              airdate: nextEpisode.airdate,
            }
          : null,
      };
    }),
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {shows.length ? (
        shows.map((show) => (
          <article key={show.id} className="card relative flex flex-col gap-3 bg-white p-4 shadow hover:shadow-lg dark:bg-zinc-800">
            <Link
              href={`/shows/details/${show.id}`}
              className="absolute inset-0 z-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <span className="sr-only">Show {show.name} öffnen</span>
            </Link>
            <div className="flex items-center gap-3">
              {show.image && (
                <img
                  src={show.image.medium}
                  alt={show.name}
                  className="h-20 w-16 shrink-0 rounded object-cover"
                />
              )}
              <span className="font-medium">{show.name}</span>
            </div>

            {show.totalEpisodes > 0 && (
              <div className="relative z-10">
                <div className="mb-1 flex justify-between text-xs text-gray-600 dark:text-gray-300">
                  <span>Fortschritt</span>
                  <span>{show.airedEpisodes} / {show.totalEpisodes} Folgen</span>
                </div>
                <div
                  className="h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
                  role="progressbar"
                  aria-label={`Ausgestrahlter Serienfortschritt für ${show.name}`}
                  aria-valuemin={0}
                  aria-valuemax={show.totalEpisodes}
                  aria-valuenow={show.airedEpisodes}
                >
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${Math.min(100, (show.airedEpisodes / show.totalEpisodes) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {show.nextEpisode ? (
              <div className="relative z-10 rounded-lg bg-gray-100 px-3 py-2 text-sm dark:bg-zinc-700">
                <div className="font-medium">Nächste Folge</div>
                <div>
                  S{String(show.nextEpisode.season).padStart(2, "0")}
                  {show.nextEpisode.number !== null &&
                    ` · E${String(show.nextEpisode.number).padStart(2, "0")}`}
                  {" · "}
                  {formatDate(show.nextEpisode.airdate)}
                </div>
                {show.nextEpisode.name && (
                  <div className="mt-0.5 text-xs text-gray-600 dark:text-gray-300">
                    {show.nextEpisode.name}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative z-10 text-sm text-gray-600 dark:text-gray-300">
                Keine weitere Folge geplant
              </div>
            )}

            <form action={deleteWatchlistAction.bind(null, show.id)} className="relative z-10 mt-auto self-end">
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
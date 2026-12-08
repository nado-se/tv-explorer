import Link from "next/link";
import LikeButton from "./LikeButton";

type Show = { id: number; name: string; image: { medium: string } | null };

export const instant = false;

export default async function ShowsPage() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: Show[] = await res.json(); // dieser Endpoint liefert ein Array direkt

  return (
    <div>
      <LikeButton />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {shows.map((show) => (
          <Link
            key={show.id}
            href={`/shows/${show.id}`}
            className="card flex items-center gap-3 bg-white p-4 shadow hover:shadow-lg dark:bg-zinc-800"
          >
            {show.image && (
              <img
                src={show.image.medium}
                alt={show.name}
                className="h-20 w-16 shrink-0 rounded object-cover"
              />
            )}
            <span>{show.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
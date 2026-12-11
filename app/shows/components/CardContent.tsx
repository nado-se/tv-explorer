"use client";

import ClientRouteId from "./DetailId";


type Show = {
  id: number;
  name: string;
  genres?: string[];
  premiered: string | null;
  rating?: { average?: number | null };
  image: { medium: string } | null;
};

export default function CardContent({ show, id }: { show: Show; id: number }) {
  return <article className="mx-auto flex w-full max-w-sm flex-col">
        <h1 className="text-2xl font-bold mx-auto">{show.name} (#{show.id})</h1>
        <p className="mt-4 mx-auto">Server params ID: {id}</p>
        <ClientRouteId />
        {show.image && (
          <img
            className="h-48 w-auto max-w-full self-center rounded-2xl object-contain"
            src={show.image.medium}
            alt={show.name}
          />
        )}
        <p className="mt-4 mx-auto">Genres: <span className="rounded-2xl p-2 bg-gray-600 text-white">{show.genres?.join(", ") || "—"}</span></p>
        <p className="mt-4 mx-auto">Premiered: {show.premiered ?? "—"} · Rating: {show.rating?.average ?? "—"}</p>
      </article>
}
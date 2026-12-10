import { notFound } from "next/navigation";
import ClientRouteId from "./DetailId";

type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string } | null;
};

export const instant = false;


export default async function ShowDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // im App Router ist params ein Promise -> await
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`); // get id from link

  /*if (res.status === 404) {
    notFound();
  }*/

  if (!res.ok) {
    throw new Error(`Api call failed with status ${res.status}`);
  }

  const show: Show = await res.json();

  return (
    <article className="mx-auto flex w-full max-w-sm flex-col">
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
      <p className="mt-4 mx-auto">Genres: <span className="rounded-2xl p-2 bg-gray-600 text-white">{show.genres.join(", ") || "—"}</span></p>
      <p className="mt-4 mx-auto">Premiered: {show.premiered ?? "—"} · Rating: {show.rating.average ?? "—"}</p>
    </article>
  );

}
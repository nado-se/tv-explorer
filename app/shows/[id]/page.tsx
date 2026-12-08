import { notFound } from "next/navigation";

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
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

  if (res.status === 404) {
    notFound();
  }

  const show: Show = await res.json();

  return (
    <article>
      <h1>{show.name} (#{show.id})</h1>
      {show.image && <img src={show.image.medium} alt={show.name} />}
      <p>Genres: {show.genres.join(", ") || "—"}</p>
      <p>Premiered: {show.premiered ?? "—"} · Rating: {show.rating.average ?? "—"}</p>
    </article>
  );

}
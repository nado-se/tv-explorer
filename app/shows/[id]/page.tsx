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
    return <div className="flex flex-col items-center justify-center mt-32">
        <div className="text-4xl">😢</div> 
        <p className="text-2xl">Die Show konnte nicht gefunden werden.</p>
        <a href="/shows" className="mt-4 rounded bg-black text-white px-4 py-2 hover:bg-gray-800">
          Zurück zu den Shows
        </a>
        </div>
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
import { notFound } from "next/navigation";
import ClientRouteId from "../components/DetailId";
import CardContent from "../components/CardContent";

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

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error(`Api call failed with status ${res.status}`);
  }

  const show: Show = await res.json();

  return (
      <CardContent show={show} id={parseInt(id)} />
  );

}
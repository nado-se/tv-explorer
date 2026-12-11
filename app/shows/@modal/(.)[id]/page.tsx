import Modal from "@/app/shows/Modal";
import CardContent from "../../components/CardContent";
import { Suspense } from "react";

export default function ShowModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <Modal>
          <p role="status">Lädt...</p>
        </Modal>
      }
    >
      <ShowModalContent params={params} />
    </Suspense>
  );
}

async function ShowModalContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cleanId = id.replace(/\(\.\)/g, "");
  const res = await fetch(`https://api.tvmaze.com/shows/${cleanId}`);
  const show = await res.json();
  console.log("clean Id", cleanId);

  return (
    <Modal>
      <h2 className="text-xl font-bold">{show.name}</h2>
      <CardContent show={show} id={parseInt(cleanId)} />
    </Modal>
  );
}
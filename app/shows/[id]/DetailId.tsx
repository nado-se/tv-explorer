"use client";

import { useParams } from "next/navigation";

// read path params from route
export default function DetailId() {
  const { id } = useParams<{ id: string }>();

  return <p className="mt-2 mx-auto">Client ID: {id}</p>;
}

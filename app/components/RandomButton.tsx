"use client";
import { useRouter } from "next/navigation";

export default function RandomButton() {
  const router = useRouter();
  const go = async () => {
    const id = await fetch("/api/random").then((res) => res.json());
    router.push(`/shows/details/${id}`);
  };
  return <button onClick={go} className="p-2 hover:bg-gray-700 hover:text-white rounded-md cursor-pointer">Zufällige Show</button>;
}
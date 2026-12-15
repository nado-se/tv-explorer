"use client";
import { useRouter } from "next/navigation";

export default function RandomButton({
  className = "p-2 hover:bg-gray-700 hover:text-white rounded-md cursor-pointer",
  label = "Zufällige Show",
}: {
  className?: string;
  label?: string;
}) {
  const router = useRouter();
  const go = async () => {
    const id = await fetch("/api/random").then((res) => res.json());
    router.push(`/shows/details/${id}`);
  };
  return (
    <button onClick={go} className={className}>
      {label}
    </button>
  );
}
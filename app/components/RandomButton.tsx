"use client";
import { useRouter } from "next/navigation";

export default function RandomButton() {
  const router = useRouter();
  const go = () => {
    const id = Math.floor(Math.random() * 250) + 1;
    router.push(`/shows/${id}`);
  };
  return <button onClick={go} className="p-2 hover:bg-gray-700 hover:text-white rounded-md cursor-pointer">Zufällige Show</button>;
}
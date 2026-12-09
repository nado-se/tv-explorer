"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";
  return (
    <input
      defaultValue={q}
      onChange={(e) => router.replace(`/shows?q=${e.target.value}`)}
      placeholder="Search…"
      className="mb-4 w-full rounded-2xl border border-gray-300 bg-white px-4 py-2 shadow-sm focus:ring focus:ring-opacity-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
    />
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <Link href={href} className={`p-2 hover:bg-gray-700 hover:text-white rounded-md ${pathname === href ? "active text-white bg-gray-600" : ""}`}>
      {children}
    </Link>
  );
}
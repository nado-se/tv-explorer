import Link from "next/link";
import NavLink from "../components/NavLink";
import RandomButton from "../components/RandomButton";

export const instant = false;


export default function ShowsLayout({ children, modal }: { children: React.ReactNode, modal: React.ReactNode }) {
  return (
    <section>
      <nav className="mb-4 flex gap-4 bg-gray-800 w-100% p-4 text-white">
        <NavLink href="/shows">
          All
        </NavLink>
        <NavLink href="/shows/watchlist">
          Watchlist
        </NavLink>
        <RandomButton />
      </nav>
      {children}
      {modal}
    </section>
  );
}
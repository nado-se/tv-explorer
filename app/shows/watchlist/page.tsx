import { watchlist } from "../watchlist-store";

export default function WatchlistPage() {
  return (
    <ul>
      {watchlist.length ? watchlist.map((n) => <li key={n}>{n}</li>) : <li>empty</li>}
    </ul>
  );
}
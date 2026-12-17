import { auth } from "./app/lib/auth/server";

export default auth.middleware({
  loginUrl: "/auth/login",
});

export const config = {
  matcher: ["/shows/watchlist"],
};

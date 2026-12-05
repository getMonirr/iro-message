import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Locale detection and redirects for the public site. The admin lives outside it.
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).*)"],
};

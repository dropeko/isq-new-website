// Roteamento por idioma (pt sem prefixo, /en, /es). No Next.js 16 o antigo
// middleware.ts passou a se chamar proxy.ts; o next-intl continua o mesmo.
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};

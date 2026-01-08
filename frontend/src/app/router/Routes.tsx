export const ROUTES = {
  TESTING: "/1",
  HOME: "/",
  RETURNS: "/returns",
  ABOUT: "/about",
  FAQ: "/faq",
  SHOPPING_CART: "/shopping-cart",
  TERMS_OF_SERVICES: "/tos"
} as const;

export const RouteHelpers = {
  matches: (pathname: string, route: string, exact = false): boolean => {
    if (exact) return pathname === route;

    if (route === "/") return pathname === "/";

    return pathname.startsWith(route);
  },

  withQuery: (route: string, params: Record<string, string>): string => {
    const url = new URL(route, window.location.origin);
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }
    return url.pathname + url.search;
  },

  withHash: (route: string, hash: string): string => `${route}#${hash}`
} as const;

export type Route = (typeof ROUTES)[keyof typeof ROUTES];

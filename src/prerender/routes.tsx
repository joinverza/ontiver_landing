import App from "../app/App";
import staticRoutes from "./staticRoutes.json";

export type PrerenderRoute = {
  path: string;
  Component: typeof App;
};

// The pricing and waitlist aliases render directly but are deliberately absent from the sitemap.
export const prerenderRoutes: PrerenderRoute[] = [
  ...staticRoutes,
  { path: "/pricing" },
  { path: "/waitlist" },
].map(({ path }) => ({
  path,
  Component: App,
}));

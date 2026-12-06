// Where people get the Ontiver app. The iPhone app is in review; set `href`
// and `available: true` on the App Store entry once it is live.
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.ontiverhq.ontiver";

export type AppStore = {
  id: "google-play" | "app-store";
  name: string;
  /** Small line above the store name on the badge. */
  caption: string;
  href?: string;
  available: boolean;
};

export const appStores: AppStore[] = [
  {
    id: "google-play",
    name: "Google Play",
    caption: "Get it on",
    href: PLAY_STORE_URL,
    available: true,
  },
  {
    id: "app-store",
    name: "App Store",
    caption: "Coming soon on the",
    available: false,
  },
];

export const DOWNLOAD_PATH = "/download";

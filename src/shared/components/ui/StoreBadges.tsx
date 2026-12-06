import { appStores, type AppStore } from "../../data/appStores";
import "./store-badges.css";

const GooglePlayMark = () => (
  <svg viewBox="0 0 24 26" width="22" height="24" aria-hidden="true" focusable="false">
    <path fill="#00D7FE" d="M1.1.6C.8.9.6 1.4.6 2v22c0 .6.2 1.1.5 1.4l.1.1L13.5 13.2V13L1.2.5z" />
    <path
      fill="#FFCE00"
      d="m17.6 17.3-4.1-4.1V13l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8z"
    />
    <path fill="#FF3A44" d="M17.7 17.2 13.5 13 1.1 25.4c.5.5 1.2.5 2.1.1l14.5-8.3" />
    <path fill="#00F076" d="M17.7 8.8 3.2.5C2.3 0 1.6.1 1.1.6L13.5 13z" />
  </svg>
);

const AppleMark = () => (
  <svg viewBox="0 0 20 24" width="20" height="24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M16.5 12.7c0-3 2.5-4.5 2.6-4.6-1.4-2.1-3.6-2.4-4.4-2.4-1.9-.2-3.6 1.1-4.6 1.1-.9 0-2.4-1.1-4-1.1-2 0-3.9 1.2-5 3.1-2.1 3.7-.5 9.2 1.5 12.2 1 1.5 2.2 3.1 3.8 3.1 1.5-.1 2.1-1 3.9-1s2.4 1 4 1c1.7 0 2.7-1.5 3.7-3 1.2-1.7 1.6-3.3 1.7-3.4-.1 0-3.2-1.2-3.2-4.9M13.5 3.8c.8-1 1.4-2.4 1.2-3.8-1.2.1-2.6.8-3.5 1.8-.8.9-1.5 2.3-1.3 3.7 1.3.1 2.7-.7 3.6-1.7"
    />
  </svg>
);

const BadgeBody = ({ store }: { store: AppStore }) => (
  <>
    {store.id === "google-play" ? <GooglePlayMark /> : <AppleMark />}
    <span className="store-badge-text">
      <span className="store-badge-caption">{store.caption}</span>
      <span className="store-badge-name">{store.name}</span>
    </span>
  </>
);

/** Official-style store buttons: Google Play links out, the App Store shows "coming soon". */
const StoreBadges = ({
  className = "",
  tone = "dark",
}: {
  className?: string;
  /** "dark" is a black badge for light backgrounds; "light" outlines it for dark sections. */
  tone?: "dark" | "light";
}) => (
  <div className={`store-badges store-badges--${tone} ${className}`}>
    {appStores.map((store) =>
      store.available && store.href ? (
        <a
          key={store.id}
          href={store.href}
          target="_blank"
          rel="noopener"
          className="store-badge"
          aria-label={`Download Ontiver on ${store.name}`}
        >
          <BadgeBody store={store} />
        </a>
      ) : (
        <span
          key={store.id}
          className="store-badge store-badge--soon"
          role="img"
          aria-label={`Ontiver on the ${store.name}: coming soon`}
        >
          <BadgeBody store={store} />
        </span>
      ),
    )}
  </div>
);

export default StoreBadges;

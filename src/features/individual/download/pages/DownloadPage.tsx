import { Link } from "react-router-dom";
import ActionIcon from "../../../../shared/components/ui/ActionIcon";
import StoreBadges from "../../../../shared/components/ui/StoreBadges";
import Footer from "../../../../shared/components/layout/Footer";
import { ShieldCheck } from "../../../../shared/components/ui/icons";
import IphoneNotifyForm from "../components/IphoneNotifyForm";
import "./download.css";

const steps = [
  {
    title: "Download the app",
    copy: "Get Ontiver free from Google Play. The iPhone version is coming soon.",
  },
  {
    title: "Create your Ontiver ID",
    copy: "Prove who you are once, with a quick selfie checked against your official record. NIN and BVN work today.",
  },
  {
    title: "Approve every request",
    copy: "When an organisation asks, you see who, why and exactly which details. Approve, decline, or stop access later.",
  },
];

const promises = [
  "We never ask for your PIN, password or one-time code.",
  "Nothing is shared until you approve it.",
  "Only download Ontiver from the official app stores.",
];

const DownloadPage = () => (
  <main id="main-content" tabIndex={-1} className="bg-surface text-[#002d0e]">
    <section className="download-hero" aria-labelledby="download-title">
      <div className="site-container download-hero-grid">
        <div className="download-hero-copy hero-enter">
          <p className="download-live">
            <span className="download-live-dot" aria-hidden="true" />
            Now on Android
          </p>
          <h1 id="download-title" className="download-title">
            Ontiver is here.
            <span className="download-title-accent">Free to download.</span>
          </h1>
          <p className="download-lead">
            Prove who you are once. Use it again wherever you agree. You approve every request before
            anything is shared.
          </p>
          <StoreBadges tone="light" className="mt-9" />
          <p className="download-note">
            Free for individuals. No card needed. Businesses use paid{" "}
            <Link to="/enterprise/pricing">Ontiver dashboards</Link>.
          </p>
        </div>
        <div className="download-hero-media">
          <div className="download-glow" aria-hidden="true" />
          <img
            className="download-phones"
            src="/assets/app/ontiver-app-phones.webp"
            alt="The Ontiver app on two phones: choosing which details to share with a bank, and the home screen"
            width={1200}
            height={1291}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>

    <section className="section-space" aria-labelledby="download-steps-title">
      <div className="site-container">
        <p className="eyebrow">Get started</p>
        <h2 id="download-steps-title" className="section-heading mt-4 max-w-3xl">
          Three steps, a few minutes.
        </h2>
        <ol className="download-steps">
          {steps.map((step, index) => (
            <li key={step.title} className="download-step" data-scroll-reveal>
              <span className="download-step-number">0{index + 1}</span>
              <h3 className="text-card-title font-semibold">{step.title}</h3>
              <p className="mt-3 text-body text-[#526058]">{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="section-space pt-0!" aria-labelledby="download-iphone-title">
      <div className="site-container download-split">
        <div className="download-iphone" data-scroll-reveal>
          <p className="eyebrow text-[#9ff0b9]!">iPhone</p>
          <h2 id="download-iphone-title" className="section-heading mt-4">
            On iPhone? It's coming soon.
          </h2>
          <p className="mt-4 max-w-xl text-body text-white/80">
            Leave your email and we'll send one message when Ontiver is on the App Store. Nothing
            else.
          </p>
          <IphoneNotifyForm />
        </div>
        <div className="download-free" data-scroll-reveal>
          <p className="eyebrow">What it costs</p>
          <div className="download-price-row">
            <div>
              <h3 className="text-card-title font-semibold">The Ontiver app</h3>
              <p className="mt-2 text-body text-[#526058]">
                For individuals. Download, verify and share proof.
              </p>
            </div>
            <span className="download-price">Free</span>
          </div>
          <div className="download-price-row">
            <div>
              <h3 className="text-card-title font-semibold">Business dashboards and API</h3>
              <p className="mt-2 text-body text-[#526058]">
                For organisations that verify people. Free Sandbox for testing, then paid plans.
              </p>
            </div>
            <Link to="/enterprise/pricing" className="download-price-link">
              See plans
              <ActionIcon size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="download-promises">
            {promises.map((promise) => (
              <li key={promise}>
                <ShieldCheck size={18} aria-hidden="true" />
                <span>{promise}</span>
              </li>
            ))}
          </ul>
          <Link to="/how-it-works" className="download-more">
            See how it works
            <ActionIcon size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
    <Footer />
  </main>
);

export default DownloadPage;

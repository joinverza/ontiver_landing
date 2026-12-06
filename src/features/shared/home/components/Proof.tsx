import ActionIcon from "../../../../shared/components/ui/ActionIcon";
import { Link } from "react-router-dom";
import {
  certificationProof,
  customerProof,
  isPublishedMetricResult,
  isPublishedProof,
  pilotMetrics,
  recognitionProof,
  regulatoryCredentials,
} from "../../../../shared/data/proof";
import type { Audience } from "../../../../shared/lib/audience";
import { DOWNLOAD_PATH } from "../../../../shared/data/appStores";

export const PartnerStrip = ({ audience = "enterprise" }: { audience?: Audience }) => {
  const partners = customerProof.filter(isPublishedProof);
  return (
    <section
      aria-label="Pilot partners"
      className="section-space section-compact border-y border-[#002d0e]/10 bg-surface"
    >
      <div className="site-container">
        {partners.length ? (
          <>
            <p className="mb-6 text-center text-meta font-semibold uppercase tracking-widest text-[#002d0e]/60">
              Building reusable trust together
            </p>
            <div
              tabIndex={0}
              aria-label="Customer logos; scroll horizontally to explore"
              className="flex snap-x items-center gap-12 overflow-x-auto pb-3"
            >
              {partners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  className="flex min-w-40 shrink-0 snap-start justify-center"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    className="h-10 max-w-40 object-contain"
                  />
                </a>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-[790px]">
              <p className="eyebrow">
                <span className="size-2 rounded-full bg-[#007d21]" />
                Preparing our first pilots
              </p>
              <p className="mt-3 text-body text-[#526058]">
                {audience === "enterprise"
                  ? "We're building Ontiver's first partner workflows now."
                  : "The Ontiver app is free on Google Play, with iPhone coming soon. More businesses join as their workflows go live."}
              </p>
            </div>
            <Link
              to={audience === "enterprise" ? "/enterprise/contact" : DOWNLOAD_PATH}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold"
            >
              {audience === "enterprise" ? "Explore a pilot" : "Get the App"}
              <ActionIcon size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export const EvidenceCards = ({ audience }: { audience: Audience }) => {
  const recognition = recognitionProof.filter(isPublishedProof);
  if (!recognition.length) return null;
  return (
    <section aria-label="Independent recognition" className="section-space bg-surface-muted">
      <div className="site-container">
        <div className="mb-9">
          <p className="eyebrow">Independent recognition</p>
          <h2 className="section-heading mt-4">
            {audience === "enterprise" ? "Trust, backed by evidence." : "Trusted by early partners"}
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {recognition.map((item) => (
            <a
              href={item.evidenceUrl}
              key={item.name}
              className="surface-card flex flex-col items-start gap-6"
            >
              <img src={item.logo} alt="" className="h-12 max-w-40 object-contain" />
              <h3 className="text-card-title font-semibold">{item.name}</h3>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold">
                Read the report
                <ActionIcon size={17} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CertificationStrip = () => {
  const certifications = certificationProof.filter(isPublishedProof);
  if (!certifications.length) return null;
  return (
    <section
      aria-label="Security documentation"
      className="section-space section-compact border-y border-[#002d0e]/10 bg-surface"
    >
      <div className="site-container flex flex-wrap items-center justify-center gap-10">
        {certifications.map((item) => (
          <a href={item.evidenceUrl} key={item.name} aria-label={`View ${item.name} certification`}>
            <img
              src={item.logo}
              alt={item.name}
              loading="lazy"
              className="h-14 max-w-36 object-contain"
            />
          </a>
        ))}
      </div>
    </section>
  );
};

export const PilotResults = () => {
  const hasResults = pilotMetrics.some((metric) => isPublishedMetricResult(metric.result));
  return (
    <section id="pilot-results" className="section-space bg-[#edf5eb]">
      <div className="site-container">
        <p className="eyebrow">{hasResults ? "Pilot results" : "What we will measure"}</p>
        <h2 className="section-heading mt-4">
          {hasResults ? "How Ontiver performs" : "A pilot with a clear purpose."}
        </h2>
        <p className="mt-3 max-w-2xl text-body text-[#526058]">
          Agree the baseline before starting, then follow completion, verification time and
          user-approved reuse in your dashboard from the first request.
        </p>
        <dl className="spotlight-grid mt-8 rounded-2xl!">
          {pilotMetrics.map((metric) => {
            const result = isPublishedMetricResult(metric.result) ? metric.result : null;
            return (
              <div
                data-scroll-reveal
                key={metric.id}
                className="spotlight-cell rounded-2xl!"
                tabIndex={0}
                aria-labelledby={`pilot-metric-${metric.id}`}
              >
                <dt
                  id={`pilot-metric-${metric.id}`}
                  className="spotlight-intro text-card-title font-medium"
                >
                  {metric.label}
                </dt>
                <dd className="spotlight-description spotlight-reveal text-body">
                  {metric.description}
                </dd>
                <dd className="spotlight-value spotlight-reveal font-medium">
                  {result ? result.value : metric.measuredBy.value}
                </dd>
                <dd className="spotlight-detail spotlight-reveal text-meta">
                  {result ? (
                    <a className="underline underline-offset-4" href={result.evidenceUrl}>
                      {result.context}
                    </a>
                  ) : (
                    metric.measuredBy.detail
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
};

export const RegulatoryCredentials = ({ tone = "white" }: { tone?: "white" | "muted" }) => (
  <section
    id="regulatory-standing"
    aria-labelledby="regulatory-standing-heading"
    className={`section-space section-compact scroll-mt-24 border-y border-[#002d0e]/10 ${tone === "muted" ? "bg-surface-muted" : "bg-surface"}`}
  >
    <div className="site-container">
      <div className="max-w-[720px]" data-scroll-reveal>
        <p className="eyebrow">Regulatory standing</p>
        <h2 id="regulatory-standing-heading" className="section-heading mt-4">
          Registered and approved in Nigeria.
        </h2>
        <p className="mt-4 text-body text-[#526058]">
          Ontiver is operated by Qynara Technologies Limited (RC 9436348), registered with the
          Nigeria Data Protection Commission and approved by NIMC for NIN verification.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {regulatoryCredentials.map((credential) => (
          <article
            key={credential.id}
            data-scroll-reveal
            className="flex flex-col rounded-[20px] border border-[#002d0e]/12 bg-surface-muted p-6 sm:p-7"
          >
            <div className="flex h-16 items-center">
              <img
                src={credential.logo}
                alt={credential.issuer}
                loading="lazy"
                className="h-14 w-auto max-w-[200px] object-contain"
              />
            </div>
            <p className="mt-6 text-meta font-semibold uppercase tracking-widest text-[#002d0e]/55">
              {credential.issuer}
            </p>
            <h3 className="mt-2 text-card-title font-semibold">{credential.title}</h3>
            <p className="mt-3 text-body text-[#526058]">{credential.detail}</p>
            <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-meta text-[#002d0e]/70">
              {credential.reference ? (
                <div>
                  <dt className="sr-only">Reference</dt>
                  <dd className="font-medium text-[#002d0e]">{credential.reference}</dd>
                </div>
              ) : null}
              <div>
                <dt className="sr-only">Date</dt>
                <dd>{credential.issued}</dd>
              </div>
            </dl>
            <div className="mt-auto pt-6">
              {credential.evidence.external ? (
                <a
                  href={credential.evidence.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
                >
                  {credential.evidence.label} <ActionIcon size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={credential.evidence.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
                >
                  {credential.evidence.label} <ActionIcon size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

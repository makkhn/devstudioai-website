import type { Metadata } from "next";

import { LazySortoTourCard } from "@/components/sections/lazy-sorto-tour-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { demoContent, sortoAiProduct } from "@/lib/site";

const workflowDetails = [
  {
    title: "Approval-first automation",
    body: "Suggested file moves stay reviewable so teams keep control while SortoAI removes the manual sorting workload.",
  },
  {
    title: "Rules, cleanup, and duplicates",
    body: "Manage routing rules, detect junk, reclaim space, and handle duplicate files from one connected workflow.",
  },
  {
    title: "Audit visibility",
    body: "Track what happened, when it happened, and what changed through an audit-first product experience.",
  },
  {
    title: "AI help inside the product",
    body: "Ask contextual questions directly in the workflow instead of leaving the app to figure out the next step.",
  },
] as const;

const releaseStandards = [
  "Apple notarised release handling",
  "Apple Developer Program enrolled",
  "Android store ready delivery flow",
  "Signed and verified releases",
  "Secure release preparation",
  "Digital safety certification readiness",
] as const;

const includedItems = [
  "Dashboard with live activity and quick actions",
  "File organiser with approval-first review flow",
  "Rules manager for repeatable routing logic",
  "Duplicate detector and cleanup engine",
  "Audit log and settings controls",
  "Built-in AI assistant across the workflow",
] as const;

const panelClass =
  "section-frame overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-glow sm:p-10";
const eyebrowClass =
  "text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent";
const titleClass =
  "font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl";
const bodyClass = "max-w-3xl text-base leading-8 text-mute sm:text-lg";

export const metadata: Metadata = {
  title: "SortoAI | devstudioai",
  description:
    "SortoAI is devstudioai's flagship file automation product with Apple notarisation, store-ready release workflows, and an approval-first business workflow.",
};

export default function SortoAiProductPage() {
  return (
    <div className="pb-20 pt-14 sm:pb-24 sm:pt-20">
      <Container className="max-w-[96rem] space-y-10 sm:space-y-12">
        <section className={panelClass}>
          <div className="max-w-4xl space-y-5">
            <p className={eyebrowClass}>{demoContent.eyebrow}</p>
            <p className="text-lg font-semibold text-accent-strong sm:text-xl">
              {sortoAiProduct.title} · {sortoAiProduct.subtitle}
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[4.1rem] lg:leading-[1.05]">
              {demoContent.title}
            </h1>
            <p className={bodyClass}>{demoContent.sub}</p>
            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href="mailto:info@devstudioai.co.uk" variant="secondary">
                Request walkthrough
              </ButtonLink>
            </div>
            <div className="flex flex-wrap gap-2">
              {sortoAiProduct.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-white/70"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <LazySortoTourCard />
          </div>
        </section>

        <section className={panelClass}>
          <div className="space-y-4">
            <p className={eyebrowClass}>Why SortoAI</p>
            <h2 className={titleClass}>One product, one workflow, one place to stay in control.</h2>
            <p className={bodyClass}>{sortoAiProduct.summary}</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {workflowDetails.map((detail) => (
              <div
                key={detail.title}
                className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-5 py-5"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                  {detail.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/78">{detail.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={panelClass}>
          <div className="space-y-4">
            <p className={eyebrowClass}>Release Standards</p>
            <h2 className={titleClass}>Prepared for trusted delivery and clearer product buying.</h2>
            <p className={bodyClass}>
              SortoAI is positioned as a real product release, not a loose prototype.
              The page keeps your trust, certification, and walkthrough
              story in one consistent place.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {releaseStandards.map((standard) => (
                <div
                  key={standard}
                  className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-5 py-5 text-sm leading-7 text-white/82"
                >
                  {standard}
                </div>
              ))}
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-6 py-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                Walkthrough video
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                Dedicated demo space
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/76">
                This page keeps one clear home for a narrated walkthrough or sales
                demo without repeating more product screenshots everywhere else.
              </p>
              <div className="mt-6 rounded-[1.25rem] border border-white/10 bg-white/[0.03] px-5 py-10 text-center text-sm uppercase tracking-[0.24em] text-white/55">
                Video walkthrough area
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href="mailto:info@devstudioai.co.uk" variant="secondary">
                  Request demo
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <section className={panelClass}>
          <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <div className="space-y-4">
              <p className={eyebrowClass}>Availability</p>
              <h2 className={titleClass}>
                Built as a serious product release, with pricing held back until launch.
              </h2>
              <p className={bodyClass}>
                SortoAI is not ready for public purchase yet, so the page focuses on
                what is included, the workflow, and release readiness without showing
                a price.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {includedItems.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.25rem] border border-white/10 bg-slate-950/45 px-4 py-4 text-sm leading-7 text-white/82"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-6 py-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                SortoAI system
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                Coming soon
              </p>

              <div className="mt-6 space-y-3 text-sm leading-7 text-white/78">
                <p>Pricing and public purchasing will be added when the product is ready.</p>
                <p>Apple notarisation and release-readiness messaging stay visible on the page.</p>
                <p>The dedicated walkthrough and interactive tour live together in one place.</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href="mailto:info@devstudioai.co.uk" variant="secondary">
                  Enquire first
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}

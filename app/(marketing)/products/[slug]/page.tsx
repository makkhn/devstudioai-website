import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { projectPages, type ProjectPage } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const panelClass =
  "section-frame overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-glow sm:p-10";
const eyebrowClass =
  "text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent";
const titleClass =
  "font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl";
const bodyClass = "max-w-3xl text-base leading-8 text-mute sm:text-lg";

const accentClasses: Record<ProjectPage["accent"], string> = {
  default: "border-white/10 bg-white/[0.04]",
  gold: "border-amber-300/20 bg-amber-500/[0.07]",
  cyan: "border-accent/20 bg-accent/[0.07]",
};

function findProject(slug: string) {
  return projectPages.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projectPages.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: "/products/" + project.slug,
    },
    openGraph: {
      title: project.title + " | devstudioai",
      description: project.summary,
      url: "/products/" + project.slug,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pb-20 pt-14 sm:pb-24 sm:pt-20">
      <Container className="max-w-[88rem] space-y-10 sm:space-y-12">
        <section className={panelClass + " " + accentClasses[project.accent]}>
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className={eyebrowClass}>{project.category}</p>
              <span className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                {project.status}
              </span>
            </div>
            <p className="text-lg font-semibold text-accent-strong sm:text-xl">
              {project.subtitle}
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[4.1rem] lg:leading-[1.05]">
              {project.title}
            </h1>
            <p className={bodyClass}>{project.summary}</p>
            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href={project.primaryCta.href}>
                {project.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={project.secondaryCta.href} variant="secondary">
                {project.secondaryCta.label}
              </ButtonLink>
              {project.pricing ? (
                <span className="rounded-full border border-accent/25 bg-accent/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-strong">
                  {project.pricing}
                </span>
              ) : null}
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-5 py-5 text-sm leading-7 text-white/82"
              >
                {outcome}
              </div>
            ))}
          </div>
        </section>

        <section className={panelClass}>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-4">
              <p className={eyebrowClass}>Project Detail</p>
              <h2 className={titleClass}>{project.availability}</h2>
              <p className={bodyClass}>
                Built by devstudioai as a focused product or bespoke system,
                this page gives the build room for detail beyond the homepage overview.
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-mute"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.promoSections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-6 py-6"
                >
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {section.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/76">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={panelClass}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className={eyebrowClass}>Next Step</p>
              <h2 className={titleClass}>{project.primaryCta.label}</h2>
              <p className={bodyClass}>
                Continue into the dedicated enquiry route or project detail that best fits this build.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-4">
              <ButtonLink href={project.primaryCta.href}>
                {project.primaryCta.label}
              </ButtonLink>
              <ButtonLink href="/#products" variant="secondary">
                Back to work
              </ButtonLink>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}

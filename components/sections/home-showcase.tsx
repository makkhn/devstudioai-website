import Image from "next/image";

import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { demoContent, sortoAiProduct } from "@/lib/site";

export function HomeShowcase() {
  return (
    <section className="pb-20 sm:pb-24">
      <Container className="max-w-[96rem] space-y-8 sm:space-y-10">
        <p className="font-display text-4xl font-semibold tracking-tight text-accent sm:text-5xl lg:text-[4.25rem] lg:leading-none">
          {demoContent.eyebrow}
        </p>
        <div className="max-w-4xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[2.6rem] lg:leading-[1.12]">
            {demoContent.title}
          </h2>
          <p className="mt-5 text-base leading-8 text-mute sm:text-lg">
            {demoContent.sub}
          </p>
          <div className="mt-6">
            <ButtonLink href={sortoAiProduct.detailHref}>View SortoAI</ButtonLink>
          </div>
        </div>
        <article className="section-frame overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-glow sm:p-8">
          <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-center">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-accent">
                  {sortoAiProduct.category}
                </p>
              </div>

              <div>
                <h3 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {sortoAiProduct.title}
                </h3>
                <p className="mt-3 text-base font-semibold text-white/72 sm:text-lg">
                  {sortoAiProduct.subtitle}
                </p>
              </div>

              <p className="max-w-2xl text-base leading-8 text-mute sm:text-lg">
                {sortoAiProduct.summary}
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {sortoAiProduct.homepagePoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-4 text-sm leading-7 text-white/88"
                  >
                    {point}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {sortoAiProduct.trustBadges.slice(0, 4).map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-white/70"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <ButtonLink href={sortoAiProduct.detailHref} variant="secondary">
                  See more
                </ButtonLink>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.65rem] border border-white/10 bg-slate-950/65 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.34)] sm:p-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,214,255,0.12),transparent_42%)]" />
              <div className="relative overflow-hidden rounded-[1.2rem] border border-white/10">
                <div className="relative aspect-[1600/980]">
                  <Image
                    src={sortoAiProduct.screenshot}
                    alt="SortoAI product preview"
                    fill
                    sizes="(max-width: 1280px) 100vw, 55vw"
                    className="object-cover object-top"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}

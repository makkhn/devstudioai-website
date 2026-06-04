import Link from "next/link";
import Image from "next/image";

import { TiltCard } from "@/components/3d/tilt-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  products,
  productsContent,
  sortoAiProduct,
} from "@/lib/site";

const toneClasses = {
  default: "border-white/10 bg-white/4",
  gold: "border-amber-300/20 bg-amber-500/8",
  cyan: "border-accent/20 bg-accent/8",
} as const;

export function HomeProducts() {
  const featuredProducts = [
    {
      category: sortoAiProduct.category,
      title: sortoAiProduct.title,
      subtitle: sortoAiProduct.subtitle,
      copy: sortoAiProduct.summary,
      tags: ["File automation", "AI assistant", "Audit flow"],
      cta: "View product",
      href: sortoAiProduct.detailHref,
      tone: "cyan" as const,
    },
    ...products,
  ];

  return (
    <section id="products" className="pb-20 sm:pb-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={productsContent.eyebrow}
          title={productsContent.title}
          description={productsContent.lead}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProducts.map((product) => {
            const price = "price" in product ? product.price : undefined;
            const priceNote =
              "priceNote" in product ? product.priceNote : undefined;
            const priceHref =
              "priceHref" in product ? product.priceHref : undefined;
            const subtitle =
              "subtitle" in product ? product.subtitle : undefined;
            const icon = "icon" in product && typeof product.icon === "string" ? product.icon : undefined;

            return (
              <TiltCard
                key={product.title}
                className={`rounded-[1.85rem] border p-6 ${toneClasses[product.tone]}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                      {product.category}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      {icon ? (
                        <Image
                          src={icon}
                          alt=""
                          width={46}
                          height={46}
                          className="h-12 w-12 rounded-[0.9rem] shadow-[0_14px_30px_rgba(0,0,0,0.24)]"
                          unoptimized
                        />
                      ) : null}
                      <h3 className="font-display text-3xl font-semibold text-white">
                        {product.title}
                      </h3>
                    </div>
                    {subtitle ? (
                      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-white/65">
                        {subtitle}
                      </p>
                    ) : null}
                  </div>
                  {price || priceNote ? (
                    priceHref ? (
                      <Link
                        href={priceHref}
                        className="inline-flex rounded-full border border-accent/25 bg-[linear-gradient(135deg,rgba(0,214,255,0.18)_0%,rgba(124,238,255,0.12)_100%)] px-4 py-2 text-right shadow-[0_12px_36px_rgba(0,214,255,0.12)] transition duration-200 hover:border-accent/45 hover:shadow-[0_18px_45px_rgba(0,214,255,0.2)]"
                      >
                        <span>
                          {price ? (
                            <span className="block text-sm font-semibold text-white">
                              {price}
                            </span>
                          ) : null}
                          {priceNote ? (
                            <span className="block text-xs uppercase tracking-[0.2em] text-accent-strong/80">
                              {priceNote}
                            </span>
                          ) : null}
                        </span>
                      </Link>
                    ) : (
                      <div className="rounded-full border border-accent/25 bg-[linear-gradient(135deg,rgba(0,214,255,0.18)_0%,rgba(124,238,255,0.12)_100%)] px-4 py-2 text-right shadow-[0_12px_36px_rgba(0,214,255,0.12)]">
                        {price ? (
                          <p className="text-sm font-semibold text-white">{price}</p>
                        ) : null}
                        {priceNote ? (
                          <p className="text-xs uppercase tracking-[0.2em] text-accent-strong/80">
                            {priceNote}
                          </p>
                        ) : null}
                      </div>
                    )
                  ) : null}
                </div>

                <p className="mt-5 line-clamp-3 text-sm leading-7 text-mute">
                  {product.copy}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-mute"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <ButtonLink href={product.href}>
                    {product.cta}
                  </ButtonLink>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

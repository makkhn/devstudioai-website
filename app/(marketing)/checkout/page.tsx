import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function CheckoutPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-3xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow sm:p-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent">
            Checkout paused
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            SortoAI is not available for public purchase yet.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-mute sm:text-lg">
            Pricing and public purchasing will be added when the product is
            ready. For now, please enquire first and we will walk you through
            the current release plan.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="mailto:info@mydevstudio.co.uk">
              Enquire first
            </ButtonLink>
            <ButtonLink href="/products/sortoai" variant="secondary">
              View SortoAI
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

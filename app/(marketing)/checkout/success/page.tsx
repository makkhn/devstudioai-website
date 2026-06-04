import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function CheckoutSuccessPage() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-3xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow sm:p-10">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent">
            Payment received
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Your purchase has been submitted.
          </h1>
          <p className="mt-5 text-base leading-8 text-mute sm:text-lg">
            SortoAI public purchasing is paused while the release is prepared.
            We will confirm any release access directly before public checkout
            is switched on.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="mailto:info@mydevstudio.co.uk">
              Enquire first
            </ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Return home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

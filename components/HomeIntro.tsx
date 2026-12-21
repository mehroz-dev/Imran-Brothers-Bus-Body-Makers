import { CompanyStats } from "@/components/CompanyStats";
import { Container } from "@/components/Container";

export function HomeIntro() {
  return (
    <section
      id="intro"
      className="border-y border-white/5 bg-surface/40 py-16 sm:py-20"
    >
      <Container>
        <p className="mx-auto max-w-6xl text-center font-serif text-2xl leading-snug text-ink sm:text-3xl sm:leading-snug lg:text-4xl lg:leading-snug">
          From standard passenger buses to luxury coaches and electric shuttle
          buses, we provide customized manufacturing solutions designed around
          your requirements.
        </p>
        <CompanyStats variant="intro" />
      </Container>
    </section>
  );
}

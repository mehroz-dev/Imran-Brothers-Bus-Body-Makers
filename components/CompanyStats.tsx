import { Container } from "@/components/Container";
import { CountUp } from "@/components/CountUp";
import { cn } from "@/lib/cn";
import { companyStats } from "@/lib/site";

/**
 * The four company stats. "intro" sits under the home intro line; "bar" is the
 * full-width red band used on About.
 */
export function CompanyStats({ variant }: { variant: "intro" | "bar" }) {
  const stats = companyStats();

  if (variant === "intro") {
    return (
      <dl className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 border-t border-white/10 pt-10 text-center sm:grid-cols-3">
        {stats.map((stat, index) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="mt-2 text-sm leading-snug text-white/55 sm:text-base">
              {stat.label}
            </dt>
            <dd
              className={cn(
                "font-semibold tracking-tight text-brand-bright",
                /^\d+$/.test(stat.value)
                  ? "text-5xl sm:text-6xl xl:text-7xl"
                  : "text-base leading-snug sm:text-lg",
              )}
            >
              {stat.count ? (
                <CountUp value={stat.value} delay={500 + index * 120} />
              ) : (
                stat.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-60" />
      <Container className="py-12 sm:py-14">
        <dl className="grid gap-8 sm:grid-cols-3 sm:gap-0">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col-reverse sm:px-8",
                index > 0 && "sm:border-l sm:border-white/35",
              )}
            >
              <dt className="mt-3 max-w-[16rem] text-[11px] leading-4 font-medium tracking-[0.14em] text-white/90 uppercase">
                {stat.label}
              </dt>
              <dd
                className={cn(
                  "font-semibold tracking-tight",
                  /^\d+$/.test(stat.value)
                    ? "text-5xl sm:text-6xl"
                    : "text-xl leading-snug sm:text-2xl",
                )}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

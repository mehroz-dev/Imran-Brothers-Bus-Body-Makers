import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/cn";
import { ESTABLISHED_YEAR, experienceYears, whyChoose } from "@/lib/site";

// Line icons for reasons 2–7, in the same order as `whyChoose`.
const icons = [
  // Skilled team: welding torch spark
  "M4 20l6-6m0 0 3 3 7-7-3-3-7 7Zm7-11 2-2M17 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z",
  // Seating layouts: seat
  "M7 4h6a2 2 0 0 1 2 2v8H7V4Zm0 10h10v3H7v-3Zm1 3v3m8-3v3",
  // Modern design: sparkle
  "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z",
  // Quality process: shield check
  "M12 3 4 6.5v5.5c0 4.5 3.4 7.6 8 9 4.6-1.4 8-4.5 8-9V6.5L12 3Zm-3.5 9 2.5 2.5L15.5 10",
  // Single vehicles and fleets: stacked buses
  "M3 13V7a2 2 0 0 1 2-2h11l3 3v5H3Zm0-3h16M5 16h14M7 19h10",
  // Branding: brush
  "M14 4l6 6-7.5 7.5a2.1 2.1 0 0 1-3 0L6.5 14.5a2.1 2.1 0 0 1 0-3L14 4Zm-6.5 13.5L4 21",
];

function ReasonIcon({ index }: { index: number }) {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={icons[index]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhyChoose() {
  const [first, ...rest] = whyChoose;

  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden border-y border-white/5 bg-surface/40 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="animate-glow-drift absolute -top-40 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute -right-40 bottom-0 -z-10 h-[26rem] w-[30rem] rounded-full bg-gold/10 blur-[130px]"
      />
      <div
        aria-hidden
        className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000,transparent)]"
      />

      <Container>
        <SectionHeading
          eyebrow="Why us"
          title="Why Choose"
          accent="Imran Brothers?"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Feature card: experience since the founding year */}
          <li className="group relative isolate flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-brand/40 bg-linear-to-br from-brand/40 via-[#1a0506] to-panel p-8 shadow-[0_40px_90px_-40px_rgb(166_0_2/0.9)] sm:col-span-2 sm:p-10 lg:row-span-2">
            <div
              aria-hidden
              className="absolute -right-20 -bottom-24 -z-10 h-80 w-80 rounded-full bg-brand-bright/40 blur-[90px] transition duration-700 group-hover:scale-125"
            />
            <svg
              aria-hidden
              viewBox="0 0 400 400"
              className="animate-orbit absolute -top-24 -right-24 -z-10 h-96 w-96 opacity-60"
            >
              <circle
                cx="200"
                cy="200"
                r="180"
                fill="none"
                stroke="rgb(255 255 255 / 0.15)"
                strokeDasharray="2 10"
              />
              <circle
                cx="200"
                cy="200"
                r="130"
                fill="none"
                stroke="rgb(229 38 44 / 0.5)"
                strokeDasharray="50 16 4 16"
              />
              <circle cx="330" cy="200" r="4" fill="#ff5a5f" />
              <circle cx="20" cy="200" r="3" fill="#c9a46c" />
            </svg>

            <span className="w-fit rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-white/75 uppercase backdrop-blur">
              01 · Since {ESTABLISHED_YEAR}
            </span>

            <div>
              <p
                aria-hidden
                className="font-serif text-[6.5rem] leading-none font-medium tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.85)] drop-shadow-[0_0_30px_rgb(229_38_44/0.6)] sm:text-[9rem] lg:text-[10rem]"
              >
                {ESTABLISHED_YEAR}
              </p>
              <p className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
                {first}
              </p>
              <p className="mt-3 font-mono text-xs tracking-[0.18em] text-gold uppercase">
                {experienceYears()} years in the workshop
              </p>
            </div>
          </li>

          {rest.map((item, index) => (
            <li
              key={item}
              className={cn(
                "group relative rounded-[1.75rem] bg-linear-to-br from-white/15 via-white/[0.04] to-brand/30 p-px transition duration-300 hover:-translate-y-1 hover:from-brand-bright/70 hover:to-gold/40",
                index >= 4 && "lg:col-span-2",
              )}
            >
              <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-[calc(1.75rem-1px)] bg-panel p-6 sm:p-7">
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-brand/30 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-brand/40 bg-brand/15 text-brand-bright shadow-[0_0_30px_-8px_rgb(229_38_44/0.8)] transition group-hover:bg-brand group-hover:text-white">
                    <ReasonIcon index={index} />
                  </span>
                  <span className="font-mono text-3xl font-medium text-white/10 transition group-hover:text-brand-bright/40">
                    0{index + 2}
                  </span>
                </div>
                <p className="relative mt-auto text-lg leading-snug text-ink sm:text-xl">
                  {item}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

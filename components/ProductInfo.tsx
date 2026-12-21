import Link from "next/link";
import { Button } from "@/components/Button";
import { ArrowRight, CheckIcon, PhoneIcon } from "@/components/icons";
import { InfoTabs } from "@/components/InfoTabs";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { type Product, productHref, quoteHref, specRows } from "@/lib/products";
import {
  ESTABLISHED_YEAR,
  experienceYears,
  manufacturingSteps,
  primaryPhone,
  site,
  whyChoose,
} from "@/lib/site";

/** Details to share for a quotation, from the consultation step. */
const QUOTE_DETAILS = [
  "Chassis",
  "Seating capacity",
  "Route requirements",
  "Design",
  "Budget",
];

/**
 * Right-hand information panel on bus detail pages (Template A), laid out
 * like a store product page: title, key facts, highlights, tabbed details
 * and a quotation box. All copy comes from the shared site and product data.
 */
export function ProductInfo({
  product,
  seeAlso,
}: {
  product: Product;
  seeAlso: Product[];
}) {
  const facts = [
    { label: "AC system", value: product.acSystem ?? "AC / Non-AC" },
    { label: "Seating", value: "Customer-specific" },
    { label: "Experience", value: `${experienceYears()} years` },
    { label: "Workshop", value: "Lahore" },
  ];

  return (
    <div className="min-w-0">
      {/* Title block */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-brand/40 bg-brand/15 px-3 py-1 font-mono text-[11px] tracking-wide text-brand-bright uppercase">
          {product.shortName}
        </span>
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-wide text-white/70 uppercase">
          Since {ESTABLISHED_YEAR}
        </span>
      </div>
      <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        {product.name}
      </h2>
      <p className="mt-2 text-sm text-muted">
        By{" "}
        <Link
          href="/about"
          className="text-brand-bright underline-offset-4 hover:underline"
        >
          {site.name}
        </Link>
        , {site.workshop.label}
      </p>
      <p className="mt-5 text-base leading-7 text-ink/85">
        {product.shortDescription}
      </p>

      {/* Key facts */}
      <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-2xl border border-line bg-white/[0.02] px-4 py-3.5"
          >
            <dt className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
              {fact.label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {/* Highlights */}
      <div className="mt-8 border-t border-line pt-7">
        <h3 className="font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase">
          About this build
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {whyChoose.slice(1).map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-ink">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/20 text-brand-bright">
                <CheckIcon className="h-3 w-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Tabbed details */}
      <div className="mt-9">
        <InfoTabs
          tabs={[
            {
              label: "Specifications",
              content: (
                <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/[0.02]">
                  {specRows(product).map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-1 px-5 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                    >
                      <dt className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase sm:pt-0.5">
                        {label}
                      </dt>
                      <dd className="text-sm text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              ),
            },
            {
              label: "Build process",
              content: (
                <ol className="relative space-y-5 border-l border-line pl-6">
                  {manufacturingSteps.map((step, index) => (
                    <li key={step.title} className="relative">
                      <span className="absolute top-0.5 -left-[2.15rem] grid h-5 w-5 place-items-center rounded-full border border-brand/50 bg-background font-mono text-[10px] text-brand-bright">
                        {index + 1}
                      </span>
                      <p className="text-sm font-medium text-ink">
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              ),
            },
            {
              label: "Before you order",
              content: (
                <div className="rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6">
                  <p className="text-sm leading-6 text-muted">
                    Share these details with us for your quotation:
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {QUOTE_DETAILS.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm leading-6 text-muted">
                    Manufacturing time is confirmed after design approval.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </div>

      {/* Quotation box */}
      <div className="relative mt-9 overflow-hidden rounded-[1.75rem] border border-brand/30 bg-linear-to-br from-brand/20 via-panel to-panel p-6 sm:p-7">
        <div
          aria-hidden
          className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand/30 blur-3xl"
        />
        <div className="relative">
          <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
            Price
          </p>
          <p className="mt-1 font-serif text-2xl text-white">On request</p>
          <p className="mt-2 text-sm leading-6 text-white/65">
            Built to your chassis, seating capacity and design.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={quoteHref(product.slug)} className="group grow">
              Request Price
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
            <WhatsAppButton className="grow" />
          </div>
          <a
            href={primaryPhone.href}
            className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
          >
            <PhoneIcon className="h-4 w-4 text-brand-bright" />
            Or call {primaryPhone.display}
          </a>
        </div>
      </div>

      {/* Related bus types */}
      {seeAlso.length > 0 ? (
        <div className="mt-8">
          <p className="text-sm text-muted">Also see:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {seeAlso.map((item) => (
              <li key={item.slug}>
                <Link
                  href={productHref(item)}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink transition hover:border-brand hover:text-brand-bright"
                >
                  {item.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

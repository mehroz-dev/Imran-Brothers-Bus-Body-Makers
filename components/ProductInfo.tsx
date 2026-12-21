import Link from "next/link";
import { BuildSteps } from "@/components/BuildSteps";
import { CheckIcon } from "@/components/icons";
import { InfoTabs } from "@/components/InfoTabs";
import { PillLink } from "@/components/PillLink";
import { QuoteCard } from "@/components/QuoteCard";
import { SpecList } from "@/components/SpecList";
import { type Product, productHref, quoteHref, specRows } from "@/lib/products";
import {
  ESTABLISHED_YEAR,
  experienceYears,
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
              content: <SpecList rows={specRows(product)} />,
            },
            {
              label: "Build process",
              content: <BuildSteps />,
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

      <QuoteCard
        eyebrow="Price"
        title="On request"
        description="Built to your chassis, seating capacity and design."
        href={quoteHref(product.slug)}
        action="Request Price"
      />

      {/* Related bus types */}
      {seeAlso.length > 0 ? (
        <div className="mt-8">
          <p className="text-sm text-muted">Also see:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {seeAlso.map((item) => (
              <li key={item.slug}>
                <PillLink href={productHref(item)}>{item.name}</PillLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

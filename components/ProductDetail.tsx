import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { BusVisual, OrbitEmblem } from "@/components/HeroVisuals";
import { ArrowRight, ServiceIcon } from "@/components/icons";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductInfo } from "@/components/ProductInfo";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  getProduct,
  type Product,
  productHref,
  productIntro,
  quoteHref,
  serviceDetails,
  serviceSteps,
} from "@/lib/products";
import { sisterBusinesses } from "@/lib/site";

function DetailTable({
  rows,
}: {
  rows: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/[0.02]">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6 sm:px-6"
        >
          <dt className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase sm:pt-0.5">
            {label}
          </dt>
          <dd className="text-sm text-ink sm:text-base">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Detail page for one bus type (Template A) or service (Template B). */
export function ProductDetail({ product }: { product: Product }) {
  const isService = product.template === "B";
  const seeAlso = (product.seeAlso ?? [])
    .map((slug) => getProduct(slug))
    .filter((item): item is Product => Boolean(item));
  const service = serviceDetails[product.slug];
  const ssg = sisterBusinesses.find((b) => b.name === "SSG Containers");

  return (
    <>
      <PageHeader
        crumb={product.name}
        trail={[{ label: "Services", href: "/products" }]}
        title={product.name}
        description={`${productIntro(product)} ${product.keywordSentence}`}
        visual={
          isService ? (
            <OrbitEmblem
              tags={serviceSteps.slice(0, 3).map((step, index) => ({
                label: step,
                detail: `Step 0${index + 1}`,
                className: [
                  "left-0 top-[10%]",
                  "right-0 bottom-[22%]",
                  "left-[8%] bottom-[2%]",
                ][index],
              }))}
            >
              <ServiceIcon
                index={product.icon}
                className="mx-auto h-12 w-12 text-white drop-shadow-[0_0_12px_rgb(255_90_95/0.8)] sm:h-16 sm:w-16"
              />
            </OrbitEmblem>
          ) : (
            <BusVisual
              tags={[
                {
                  label: "Seating",
                  detail: "Customer-specific",
                  className: "left-[8%] top-[8%]",
                },
                {
                  label: "AC system",
                  detail: product.acSystem ?? "AC / Non-AC",
                  className: "right-[6%] top-[22%]",
                },
                {
                  label: "Chassis",
                  detail: "Customer-provided or agreed",
                  className: "bottom-[6%] right-[10%]",
                },
              ]}
            />
          )
        }
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={quoteHref(product.slug)} className="group">
            {isService ? "Request Quotation" : "Request Price"}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Button>
          <WhatsAppButton />
        </div>
      </PageHeader>

      {/* Gallery (services; bus type pages show one image beside the details) */}
      {isService ? (
        <section className="bg-background pb-20 sm:pb-28">
          <Container>
            {service?.gallery === "before-after" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <MediaPlaceholder caption="Before" className="aspect-[4/3]" />
                <MediaPlaceholder caption="After" className="aspect-[4/3]" />
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
                <MediaPlaceholder className="aspect-[16/10] md:aspect-auto md:min-h-[26rem]" />
                <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
                  <MediaPlaceholder className="aspect-[4/3] md:aspect-auto md:min-h-[12.5rem]" />
                  <MediaPlaceholder className="aspect-[4/3] md:aspect-auto md:min-h-[12.5rem]" />
                </div>
              </div>
            )}
          </Container>
        </section>
      ) : null}

      {/* Specification or service details */}
      <section className="border-y border-white/5 bg-surface/40 py-20 sm:py-28">
        <Container
          className={
            isService
              ? "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
              : "grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14"
          }
        >
          {!isService ? (
            <ProductGallery
              name={product.name}
              images={product.images}
              className="lg:sticky lg:top-28"
            />
          ) : null}
          {!isService ? (
            <ProductInfo product={product} seeAlso={seeAlso} />
          ) : (
            <div>
              <SectionHeading
                eyebrow={isService ? "Service details" : "Specification"}
                title={isService ? "How we" : "Built to your"}
                accent={isService ? "work." : "specification."}
              />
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
              {product.slug === "truck-body-container-fabrication" && ssg ? (
                <p className="mt-8 max-w-md text-sm leading-6 text-muted">
                  For container engineering, see our sister company{" "}
                  <a
                    href={ssg.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-bright underline-offset-4 hover:underline"
                  >
                    SSG Containers
                  </a>
                  .
                </p>
              ) : null}
            </div>
          )}

          {isService && service ? (
            <div className="space-y-8">
              <DetailTable
                rows={[
                  ["Work included", service.workIncluded],
                  ["Vehicle types handled", service.vehicleTypes],
                  ["Timeline", "Confirmed after inspection"],
                ]}
              />
              <ol className="grid gap-3 sm:grid-cols-2">
                {serviceSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/15 font-mono text-sm text-brand-bright">
                      0{index + 1}
                    </span>
                    <span className="text-ink">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </Container>
      </section>

    </>
  );
}

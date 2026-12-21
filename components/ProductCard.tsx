import Link from "next/link";
import { Button } from "@/components/Button";
import { ArrowRight } from "@/components/icons";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { type Product, productHref, quoteHref } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const href = productHref(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white/[0.02] transition duration-300 hover:-translate-y-1 hover:border-brand/50">
      <MediaPlaceholder className="aspect-[16/10] rounded-none border-0 border-b" />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-serif text-2xl tracking-tight text-ink">
          <Link href={href} className="transition hover:text-brand-bright">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          {product.shortDescription}
        </p>
        {product.template === "A" ? (
          <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
            Seating: Customer-specific
          </p>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Button href={href} className="group/btn grow px-5 py-2.5">
            View Details
            <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-0.5" />
          </Button>
          <Button
            href={quoteHref(product.slug)}
            variant="outline"
            className="grow px-5 py-2.5"
          >
            Request Quotation
          </Button>
        </div>
      </div>
    </article>
  );
}

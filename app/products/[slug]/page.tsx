import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { getProduct, productHref, productIntro, products } from "@/lib/products";

export const dynamicParams = false;

const pages = products.filter((product) => product.template === "A");

export function generateStaticParams() {
  return pages.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: { absolute: `${product.name} Manufacturer in Lahore · Imran Brothers` },
    description: productIntro(product),
    alternates: { canonical: productHref(product) },
  };
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || product.template !== "A") notFound();
  return <ProductDetail product={product} />;
}

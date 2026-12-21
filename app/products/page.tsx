import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { CardStack } from "@/components/HeroVisuals";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: {
    absolute:
      "Bus Bodies: AC, Non-AC, Sleeper, Mini & Electric · Imran Brothers",
  },
  description:
    "AC, non-AC, sleeper, mini, Cobra, electric shuttle, school, staff and luxury bus bodies, plus refurbishment and truck body fabrication, by Imran Brothers Bus Body Makers, Lahore.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        title="Our"
        highlight="Buses"
        description="Customized bus bodies built on your chassis, to your seating capacity and design."
        visual={
          <CardStack
            cards={products
              .filter((product) => product.group === "main")
              .slice(0, 4)
              .map((product) => ({
                icon: product.icon,
                eyebrow: "Our services",
                title: product.name,
                meta: "Seating: Customer-specific",
              }))}
          />
        }
      />

      <section id="our-services" className="bg-background py-20 sm:py-28">
        <Container>
          <SectionHeading title="Our" accent="Services" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

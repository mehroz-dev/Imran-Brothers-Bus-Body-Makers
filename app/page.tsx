import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { HomeHero } from "@/components/HomeHero";
import { HomeIntro } from "@/components/HomeIntro";
import { ManufacturingProcess } from "@/components/ManufacturingProcess";
import { Services } from "@/components/Services";
import { WhyChoose } from "@/components/WhyChoose";

export const metadata: Metadata = {
  title: {
    absolute:
      "Imran Brothers Bus Body Makers · Bus Body Manufacturers in Lahore",
  },
  description:
    "Imran Brothers Bus Body Makers, Lahore, Pakistan — manufacturing AC, non-AC, luxury, sleeper, mini, school and electric shuttle bus bodies with customized designs and professional fabrication.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <Services />
      <ManufacturingProcess />
      <FeaturedProjects />
      <WhyChoose />
      <Faq />
    </>
  );
}

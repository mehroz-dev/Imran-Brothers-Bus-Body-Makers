import type { MetadataRoute } from "next";
import { productHref, products } from "@/lib/products";
import { projectHref, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/products",
    "/contact",
    ...products.map(productHref),
    ...projects.map(projectHref),
  ];

  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}

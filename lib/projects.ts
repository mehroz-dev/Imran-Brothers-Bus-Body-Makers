import type { GalleryImage } from "@/components/ProductGallery";
import { quoteHref } from "@/lib/products";

/**
 * Completed projects, shown on the home page. `category` is a product
 * slug in lib/products.ts; it sets the card's tag and the bus type that
 * "Request a Similar Bus" pre-selects. Copy is the client's own wording.
 */
export type Project = {
  slug: string;
  /** Customer name, or a short project name when there is no customer. */
  name: string;
  title: string;
  description: string;
  category: string;
  specs: { label: string; value: string }[];
  /** Photos for the project page gallery; empty shows placeholders. */
  images?: GalleryImage[];
};

export const projects: Project[] = [
  {
    slug: "lagari-brothers-65-seater-non-ac-bus",
    name: "Lagari Brothers",
    title: "65-Seater Non-AC Passenger Bus",
    description:
      "Manufactured a 65-seater non-AC passenger bus for Lagari Brothers, focusing on passenger capacity, structural durability, and professional exterior finishing.",
    category: "non-ac-bus-body",
    specs: [
      { label: "Vehicle type", value: "Non-AC Passenger Bus" },
      { label: "Seating capacity", value: "65 Passengers" },
      { label: "Manufacturing time", value: "Approximately 30 Days" },
      { label: "Manufacturer", value: "Imran Brothers Bus Body Makers" },
    ],
  },
  {
    slug: "al-madina-transport-2026-65-seater-non-ac-bus",
    images: [
      {
        src: "/images/buses/non-ac-bus-al-madina.jpg",
        alt: "Al Madina Transport non-AC bus",
      },
    ],
    name: "Al Madina Transport",
    title: "2026 Model 65-Seater Non-AC Bus",
    description:
      "Manufactured a modern 2026-model 65-seater non-AC bus for Al Madina Transport.",
    category: "non-ac-bus-body",
    specs: [
      { label: "Vehicle type", value: "Non-AC Passenger Bus" },
      { label: "Seating capacity", value: "65 Passengers" },
      { label: "Model", value: "2026" },
      { label: "Manufacturing time", value: "Approximately 35 Days" },
    ],
  },
  {
    slug: "nishat-group-53-seater-school-bus",
    images: [
      {
        src: "/images/buses/school-bus-blue.jpg",
        alt: "School transportation bus, blue",
      },
    ],
    name: "Nishat Group",
    title: "53-Seater School Transportation Bus",
    description:
      "A customized 53-seater bus manufactured for Nishat Group, featuring a professional white and blue exterior colour scheme.",
    category: "school-bus-body",
    specs: [
      { label: "Client", value: "Nishat Group" },
      { label: "Vehicle type", value: "School Transportation Bus" },
      { label: "Seating capacity", value: "53 Passengers" },
      { label: "Customized exterior", value: "White and Blue" },
    ],
  },
  {
    slug: "nishat-group-49-seater-factory-staff-bus",
    images: [
      {
        src: "/images/buses/factory-bus-white.jpg",
        alt: "Factory staff bus, white",
      },
    ],
    name: "Nishat Group",
    title: "49-Seater Factory Staff Bus",
    description:
      "Manufactured a 49-seater staff transportation bus designed for factory employee transportation.",
    category: "factory-staff-bus-body",
    specs: [
      { label: "Client", value: "Nishat Group" },
      { label: "Vehicle type", value: "Factory Staff Bus" },
      { label: "Seating capacity", value: "49 Passengers" },
      {
        label: "Application",
        value: "Industrial and Employee Transportation",
      },
    ],
  },
  {
    slug: "21-seater-electric-shuttle-bus",
    name: "Electric Shuttle Bus",
    title: "21-Seater Electric Vehicle",
    description:
      "Designed and manufactured a 21-seater electric shuttle bus with modern electric vehicle technology.",
    category: "electric-shuttle-bus",
    specs: [
      { label: "Seating capacity", value: "21 (Including Driver)" },
      { label: "Battery", value: "Lithium Battery" },
      { label: "Battery capacity", value: "314 Ah" },
      { label: "Battery voltage", value: "72V" },
      { label: "Electric motor", value: "10 kW" },
      { label: "Estimated driving range", value: "120–150 km" },
    ],
  },
  {
    slug: "65-seater-luxury-non-ac-bus",
    name: "Luxury Non-AC Passenger Bus",
    title: "65-Seater Luxury Bus",
    description:
      "Manufacturing of a customized 65-seater luxury non-AC passenger bus featuring German paint finishing and a professional exterior design.",
    category: "luxury-executive-bus",
    specs: [
      { label: "Seating capacity", value: "65 Passengers" },
      { label: "Vehicle type", value: "Luxury Non-AC Bus" },
      { label: "Exterior finish", value: "German Paint" },
      { label: "Manufacturing time", value: "Approximately 15 Days" },
    ],
  },
];

export function projectHref(project: Project) {
  return `/projects/${project.slug}`;
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** "Project 01" style label from the project's position in the list. */
export function projectNumber(project: Project) {
  return `Project ${String(projects.indexOf(project) + 1).padStart(2, "0")}`;
}

export function similarBusHref(project: Project) {
  return quoteHref(project.category);
}

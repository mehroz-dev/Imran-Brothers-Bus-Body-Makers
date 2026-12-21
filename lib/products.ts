import { ESTABLISHED_YEAR } from "@/lib/site";
import type { GalleryImage } from "@/components/ProductGallery";

/**
 * Every bus type and service the site lists. The /products listing and all
 * 14 detail pages (/products/[slug] and /services/[slug]) are generated from
 * this one array.
 *
 * Template A = bus type page (specification table, related projects).
 * Template B = service page (work included, how it works).
 */
export type Product = {
  slug: string;
  template: "A" | "B";
  name: string;
  /** Short label for filters and compact lists. */
  shortName: string;
  /** Label used in the contact form's project type list. */
  formLabel: string;
  shortDescription: string;
  /** Intro sentence that carries the page's main SEO keyword. */
  keywordSentence: string;
  /** AC system row for Template A. */
  acSystem?: string;
  /** Closely related pages to link from this one. */
  seeAlso?: string[];
  /** Index into ServiceIcon. */
  icon: number;
  /**
   * Photos for the detail page gallery, e.g.
   * `[{ src: "/images/buses/ac-bus-silver.jpg", alt: "AC bus body, exterior" }]`.
   * Leave empty to show "Photo coming soon" placeholders.
   */
  images?: GalleryImage[];
};

export const products: Product[] = [
  {
    slug: "non-ac-bus-body",
    images: [
      {
        src: "/images/buses/non-ac-bus-yellow.jpg",
        alt: "Non-AC bus body, yellow and black",
      },
      {
        src: "/images/buses/non-ac-bus-white-blue.jpg",
        alt: "Non-AC bus body, white and blue",
      },
      {
        src: "/images/buses/non-ac-bus-al-madina.jpg",
        alt: "Non-AC bus body, blue and white",
      },
    ],
    icon: 0,
    template: "A",
    name: "Non-AC Bus Body",
    shortName: "Non-AC",
    formLabel: "Non-AC bus body",
    shortDescription:
      "Standard passenger buses for transport companies and fleet operators.",
    keywordSentence:
      "We build non AC bus bodies in Pakistan, including 65 seater bus body layouts.",
    acSystem: "Non-AC",
    seeAlso: ["ac-bus-body"],
  },
  {
    slug: "ac-bus-body",
    images: [
      {
        src: "/images/buses/ac-bus-silver.jpg",
        alt: "AC bus body, silver",
      },
      {
        src: "/images/buses/ac-bus-orange.jpg",
        alt: "AC bus body, orange",
      },
      {
        src: "/images/buses/ac-bus-white-rear.jpg",
        alt: "AC bus body, white, rear view",
      },
    ],
    icon: 1,
    template: "A",
    name: "AC Bus Body",
    shortName: "AC",
    formLabel: "AC bus body",
    shortDescription:
      "Passenger coaches with air conditioning and customized interiors.",
    keywordSentence:
      "Our AC bus body manufacturing is planned around your chassis, seating and interior requirements.",
    acSystem: "AC",
    seeAlso: ["non-ac-bus-body"],
  },
  {
    slug: "sleeper-bus",
    icon: 2,
    template: "A",
    name: "Sleeper Bus",
    shortName: "Sleeper",
    formLabel: "Sleeper bus",
    shortDescription:
      "Customized sleeper layouts for long-distance passenger travel.",
    keywordSentence:
      "As a sleeper bus body manufacturer, we plan each layout around your chassis and route requirements.",
    seeAlso: ["luxury-executive-bus"],
  },
  {
    slug: "mini-bus",
    images: [
      {
        src: "/images/buses/mini-bus-green.jpg",
        alt: "Mini bus body, green and white",
      },
      {
        src: "/images/buses/mini-bus-roof-carrier.jpg",
        alt: "Mini bus body with roof carrier",
      },
      {
        src: "/images/buses/mini-bus-white-yellow.jpg",
        alt: "Mini bus body, white and yellow",
      },
    ],
    icon: 4,
    template: "A",
    name: "Mini Bus",
    shortName: "Mini Bus",
    formLabel: "Mini bus",
    shortDescription:
      "Compact passenger transport solutions for commercial use.",
    keywordSentence:
      "As a mini bus body manufacturer, we build compact bodies to your seating and design requirements.",
  },
  {
    slug: "cobra-bus",
    icon: 0,
    template: "A",
    name: "Cobra Bus",
    shortName: "Cobra",
    formLabel: "Cobra bus",
    shortDescription:
      "Distinctive exterior styling and customized passenger layouts.",
    keywordSentence:
      "Every Cobra bus body is built to the customer's approved design.",
  },
  {
    slug: "electric-shuttle-bus",
    icon: 5,
    template: "A",
    name: "Electric Shuttle Bus",
    shortName: "Electric",
    formLabel: "Electric shuttle bus",
    shortDescription:
      "Electric passenger vehicles for societies, factories, schools and tourism.",
    keywordSentence:
      "Each electric shuttle bus for customers in Pakistan is built to the approved design and seating requirements.",
  },
  {
    slug: "double-glass-bus-body",
    icon: 0,
    template: "A",
    name: "Double-Glass Bus Body",
    shortName: "Double-Glass",
    formLabel: "Double-glass bus body",
    shortDescription:
      "Bus bodies with double-glass windows for better insulation and comfort.",
    keywordSentence:
      "Each double glass bus body is built to the customer's approved design.",
  },
  {
    slug: "school-bus-body",
    images: [
      {
        src: "/images/buses/school-bus-blue.jpg",
        alt: "School bus body, blue",
      },
    ],
    icon: 3,
    template: "A",
    name: "School Bus Body",
    shortName: "School Bus",
    formLabel: "School bus body",
    shortDescription:
      "School transport buses with customer-specific seating and colour scheme.",
    keywordSentence:
      "Our school bus body manufacturing follows each school's seating capacity and colour requirements.",
    seeAlso: ["factory-staff-bus-body", "college-university-bus-body"],
  },
  {
    slug: "factory-staff-bus-body",
    images: [
      {
        src: "/images/buses/factory-bus-white.jpg",
        alt: "Factory and staff bus body, white",
      },
    ],
    icon: 3,
    template: "A",
    name: "Factory & Staff Bus Body",
    shortName: "Staff Bus",
    formLabel: "Factory / staff bus",
    shortDescription: "Staff transport buses for factories and companies.",
    keywordSentence:
      "As a staff bus body manufacturer, we build to your seating capacity and company branding.",
    seeAlso: ["school-bus-body"],
  },
  {
    slug: "college-university-bus-body",
    icon: 3,
    template: "A",
    name: "College & University Bus Body",
    shortName: "College Bus",
    formLabel: "College / university bus",
    shortDescription:
      "Student transport buses for colleges and universities.",
    keywordSentence:
      "Each college bus body is built to the institution's seating capacity and colour scheme.",
    seeAlso: ["school-bus-body"],
  },
  {
    slug: "hospital-transport-bus",
    icon: 3,
    template: "A",
    name: "Hospital Transport Bus",
    shortName: "Hospital Bus",
    formLabel: "Hospital transport bus",
    shortDescription:
      "Passenger transport buses for hospitals and healthcare institutions.",
    keywordSentence:
      "Each hospital bus body is built to the institution's seating and interior requirements.",
  },
  {
    slug: "luxury-executive-bus",
    icon: 2,
    template: "A",
    name: "Luxury Executive Bus",
    shortName: "Luxury",
    formLabel: "Luxury executive bus",
    shortDescription:
      "Premium seating, interiors and finishes for executive travel.",
    keywordSentence:
      "As luxury bus body makers, we finish each coach to the customer's approved design.",
    seeAlso: ["sleeper-bus"],
  },
  {
    slug: "bus-body-repair-refurbishment",
    icon: 6,
    template: "B",
    name: "Bus Body Repair & Refurbishment",
    shortName: "Refurbishment",
    formLabel: "Repair or refurbishment",
    shortDescription:
      "Structural repair, re-panelling, repainting and interior refits for existing buses.",
    keywordSentence:
      "Our bus body refurbishment in Lahore covers buses, coaches and mini buses.",
  },
  {
    slug: "truck-body-container-fabrication",
    icon: 7,
    template: "B",
    name: "Truck Body & Container Fabrication",
    shortName: "Truck Body",
    formLabel: "Truck body / container",
    shortDescription: "Truck bodies and specialized vehicle fabrication.",
    keywordSentence:
      "Alongside bus body fabrication in Lahore, our workshop builds truck bodies and containers.",
  },
];

/** Template B details, keyed by slug. */
export const serviceDetails: Record<
  string,
  {
    workIncluded: string;
    vehicleTypes: string;
    gallery: "before-after" | "standard";
  }
> = {
  "bus-body-repair-refurbishment": {
    workIncluded:
      "Structural repair, re-panelling, repainting, interior refits",
    vehicleTypes: "Buses, coaches, mini buses",
    gallery: "before-after",
  },
  "truck-body-container-fabrication": {
    workIncluded:
      "Truck body and container fabrication, specialized vehicle fabrication",
    vehicleTypes: "Trucks and specialized vehicles",
    gallery: "standard",
  },
};

export const serviceSteps = [
  "Inspection",
  "Agreed scope and quotation",
  "Work",
  "Final inspection and handover",
];

export function productHref(product: Product) {
  return product.template === "B"
    ? `/services/${product.slug}`
    : `/products/${product.slug}`;
}

export function quoteHref(slug: string) {
  return `/contact?type=${slug}#quote-form`;
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function productIntro(product: Product) {
  return `${product.shortDescription} Customized by Imran Brothers Bus Body Makers, Lahore, since ${ESTABLISHED_YEAR}.`;
}

/** Template A specification rows. */
export function specRows(product: Product) {
  return [
    ["Vehicle type", "Passenger bus"],
    ["Seating capacity", "Customer-specific"],
    ["AC system", product.acSystem ?? "AC / Non-AC"],
    ["Chassis", "Customer-provided or agreed"],
    ["Exterior design", "Standard or customized"],
    ["Interior", "Seats, flooring, ceiling, lighting"],
    ["Manufacturing time", "Confirmed after design approval"],
  ] as const;
}

import { ESTABLISHED_YEAR } from "@/lib/site";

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
  type: "product" | "service";
  template: "A" | "B";
  name: string;
  /** Short label for filters and compact lists. */
  shortName: string;
  /** Label used in the contact form's project type list. */
  formLabel: string;
  shortDescription: string;
  /** Main SEO keyword, used once in the intro. */
  keyword: string;
  /** Intro sentence that carries the main keyword. */
  keywordSentence: string;
  /** Matches `Project.category` to link completed projects. */
  category: string;
  /** "Listing" section on /products. */
  group: "main" | "other";
  /** AC system row for Template A. */
  acSystem?: string;
  /** Closely related pages to link from this one. */
  seeAlso?: string[];
  /** Index into ServiceIcon. */
  icon: number;
  /**
   * Photos for the detail page gallery, e.g.
   * `[{ src: "/products/ac-bus-body/1.jpg", alt: "AC bus body, exterior" }]`.
   * Leave empty to show "Photo coming soon" placeholders.
   */
  images?: { src: string; alt: string }[];
};

export const products: Product[] = [
  {
    slug: "non-ac-bus-body",
    icon: 0,
    type: "product",
    template: "A",
    name: "Non-AC Bus Body",
    shortName: "Non-AC",
    formLabel: "Non-AC bus body",
    shortDescription:
      "Standard passenger buses for transport companies and fleet operators.",
    keyword: "Non AC bus body Pakistan; 65 seater bus body manufacturer",
    keywordSentence:
      "We build non AC bus bodies in Pakistan, including 65 seater bus body layouts.",
    category: "non-ac-bus-body",
    group: "main",
    acSystem: "Non-AC",
    seeAlso: ["ac-bus-body"],
  },
  {
    slug: "ac-bus-body",
    icon: 1,
    type: "product",
    template: "A",
    name: "AC Bus Body",
    shortName: "AC",
    formLabel: "AC bus body",
    shortDescription:
      "Passenger coaches with air conditioning and customized interiors.",
    keyword: "AC bus body manufacturing",
    keywordSentence:
      "Our AC bus body manufacturing is planned around your chassis, seating and interior requirements.",
    category: "ac-bus-body",
    group: "main",
    acSystem: "AC",
    seeAlso: ["non-ac-bus-body"],
  },
  {
    slug: "sleeper-bus",
    icon: 2,
    type: "product",
    template: "A",
    name: "Sleeper Bus",
    shortName: "Sleeper",
    formLabel: "Sleeper bus",
    shortDescription:
      "Customized sleeper layouts for long-distance passenger travel.",
    keyword: "Sleeper bus body manufacturer",
    keywordSentence:
      "As a sleeper bus body manufacturer, we plan each layout around your chassis and route requirements.",
    category: "sleeper-bus",
    group: "main",
    seeAlso: ["luxury-executive-bus"],
  },
  {
    slug: "mini-bus",
    icon: 4,
    type: "product",
    template: "A",
    name: "Mini Bus",
    shortName: "Mini Bus",
    formLabel: "Mini bus",
    shortDescription:
      "Compact passenger transport solutions for commercial use.",
    keyword: "Mini bus body manufacturer",
    keywordSentence:
      "As a mini bus body manufacturer, we build compact bodies to your seating and design requirements.",
    category: "mini-bus",
    group: "main",
  },
  {
    slug: "cobra-bus",
    icon: 0,
    type: "product",
    template: "A",
    name: "Cobra Bus",
    shortName: "Cobra",
    formLabel: "Cobra bus",
    shortDescription:
      "Distinctive exterior styling and customized passenger layouts.",
    keyword: "Cobra bus body",
    keywordSentence:
      "Every Cobra bus body is built to the customer's approved design.",
    category: "cobra-bus",
    group: "main",
  },
  {
    slug: "electric-shuttle-bus",
    icon: 5,
    type: "product",
    template: "A",
    name: "Electric Shuttle Bus",
    shortName: "Electric",
    formLabel: "Electric shuttle bus",
    shortDescription:
      "Electric passenger vehicles for societies, factories, schools and tourism.",
    keyword: "Electric shuttle bus Pakistan",
    keywordSentence:
      "Each electric shuttle bus for customers in Pakistan is built to the approved design and seating requirements.",
    category: "electric-shuttle-bus",
    group: "main",
  },
  {
    slug: "double-glass-bus-body",
    icon: 0,
    type: "product",
    template: "A",
    name: "Double-Glass Bus Body",
    shortName: "Double-Glass",
    formLabel: "Double-glass bus body",
    shortDescription:
      "Bus bodies with double-glass windows for better insulation and comfort.",
    keyword: "Double glass bus body",
    keywordSentence:
      "Each double glass bus body is built to the customer's approved design.",
    category: "double-glass-bus-body",
    group: "other",
  },
  {
    slug: "school-bus-body",
    icon: 3,
    type: "product",
    template: "A",
    name: "School Bus Body",
    shortName: "School Bus",
    formLabel: "School bus body",
    shortDescription:
      "School transport buses with customer-specific seating and colour scheme.",
    keyword: "School bus body manufacturing",
    keywordSentence:
      "Our school bus body manufacturing follows each school's seating capacity and colour requirements.",
    category: "school-bus-body",
    group: "other",
    seeAlso: ["factory-staff-bus-body", "college-university-bus-body"],
  },
  {
    slug: "factory-staff-bus-body",
    icon: 3,
    type: "product",
    template: "A",
    name: "Factory & Staff Bus Body",
    shortName: "Staff Bus",
    formLabel: "Factory / staff bus",
    shortDescription: "Staff transport buses for factories and companies.",
    keyword: "Staff bus body manufacturer",
    keywordSentence:
      "As a staff bus body manufacturer, we build to your seating capacity and company branding.",
    category: "factory-staff-bus-body",
    group: "other",
    seeAlso: ["school-bus-body"],
  },
  {
    slug: "college-university-bus-body",
    icon: 3,
    type: "product",
    template: "A",
    name: "College & University Bus Body",
    shortName: "College Bus",
    formLabel: "College / university bus",
    shortDescription:
      "Student transport buses for colleges and universities.",
    keyword: "College bus body",
    keywordSentence:
      "Each college bus body is built to the institution's seating capacity and colour scheme.",
    category: "college-university-bus-body",
    group: "other",
    seeAlso: ["school-bus-body"],
  },
  {
    slug: "hospital-transport-bus",
    icon: 3,
    type: "product",
    template: "A",
    name: "Hospital Transport Bus",
    shortName: "Hospital Bus",
    formLabel: "Hospital transport bus",
    shortDescription:
      "Passenger transport buses for hospitals and healthcare institutions.",
    keyword: "Hospital bus body",
    keywordSentence:
      "Each hospital bus body is built to the institution's seating and interior requirements.",
    category: "hospital-transport-bus",
    group: "other",
  },
  {
    slug: "luxury-executive-bus",
    icon: 2,
    type: "product",
    template: "A",
    name: "Luxury Executive Bus",
    shortName: "Luxury",
    formLabel: "Luxury executive bus",
    shortDescription:
      "Premium seating, interiors and finishes for executive travel.",
    keyword: "Luxury bus body makers",
    keywordSentence:
      "As luxury bus body makers, we finish each coach to the customer's approved design.",
    category: "luxury-executive-bus",
    group: "other",
    seeAlso: ["sleeper-bus"],
  },
  {
    slug: "bus-body-repair-refurbishment",
    icon: 6,
    type: "service",
    template: "B",
    name: "Bus Body Repair & Refurbishment",
    shortName: "Refurbishment",
    formLabel: "Repair or refurbishment",
    shortDescription:
      "Structural repair, re-panelling, repainting and interior refits for existing buses.",
    keyword: "Bus body refurbishment Lahore",
    keywordSentence:
      "Our bus body refurbishment in Lahore covers buses, coaches and mini buses.",
    category: "bus-body-repair-refurbishment",
    group: "other",
  },
  {
    slug: "truck-body-container-fabrication",
    icon: 7,
    type: "service",
    template: "B",
    name: "Truck Body & Container Fabrication",
    shortName: "Truck Body",
    formLabel: "Truck body / container",
    shortDescription: "Truck bodies and specialized vehicle fabrication.",
    keyword: "Bus body fabrication Lahore",
    keywordSentence:
      "Alongside bus body fabrication in Lahore, our workshop builds truck bodies and containers.",
    category: "truck-body-container-fabrication",
    group: "other",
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
  return product.type === "service"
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

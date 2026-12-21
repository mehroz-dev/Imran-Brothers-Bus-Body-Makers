/** Year the company was established. Experience is always derived from it. */
export const ESTABLISHED_YEAR = 2001;

export function experienceYears(now: Date = new Date()) {
  return now.getFullYear() - ESTABLISHED_YEAR;
}

export const GROUP_NAME = "Shahbaz Sons Group";

export const site = {
  name: "Imran Brothers Bus Body Makers",
  shortName: "Imran Brothers",
  url: "https://imranbrothers.shahbazsonsgroup.com",
  description:
    "Imran Brothers Bus Body Makers manufactures custom bus bodies in Lahore, Pakistan, since 2001.",
  email: "arainbilal596@gmail.com",
  phones: [
    { display: "+92 306 4546045", href: "tel:+923064546045" },
    { display: "+92 325 5000879", href: "tel:+923255000879" },
    { display: "+92 316 4546679", href: "tel:+923164546679" },
  ],
  whatsapp: {
    display: "+92 316 4546679",
    href: "https://wa.me/923164546679",
  },
  workshop: {
    /** Short form for tags and compact labels. */
    label: "Lahore, Pakistan",
    address: "Near Motorway, Sherakot Bypass, Bund Road, Lahore, Pakistan",
    directionsHref: "https://maps.app.goo.gl/woBS6anfk389DYwz8",
    /** Resolved from the directions link: the Imran Brothers Bus Body Makers pin. */
    mapEmbedSrc:
      "https://maps.google.com/maps?q=31.5416454,74.2654075&z=16&output=embed",
  },
  tagline: "Bus body manufacturing, Lahore, Pakistan",
  workforce: 54,
};

/** Direct-call number for "Call us" buttons; the same number as WhatsApp. */
export const primaryPhone = site.phones[2];

export const sisterBusinesses = [
  {
    name: GROUP_NAME,
    label: "Parent company",
    href: "https://shahbazsonsgroup.com",
    logo: { src: "/images/shahbaz-sons-group.png", width: 265, height: 144 },
  },
  {
    name: "SSG Containers",
    label: "Sister company",
    href: "https://ssgcontainers.shahbazsonsgroup.com",
    logo: { src: "/images/ssg-containers.png", width: 250, height: 144 },
  },
] as const;

export const socials = [
  {
    platform: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/ImranBrothersbusbodymakers",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/imranbrothersbusbodybuilders",
  },
  {
    platform: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@imranbrothersbusmakers",
  },
  {
    platform: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@ImranBrothersbusbody",
  },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

/** Company stats block, shown on Home and About. */
export function companyStats() {
  return [
    { label: "Established", value: String(ESTABLISHED_YEAR), count: false },
    {
      label: "Years of manufacturing experience",
      value: String(experienceYears()),
      count: true,
    },
    { label: "Workshop employees", value: String(site.workforce), count: true },
  ];
}

/** Home "Our Services" cards; each links to its detail page. */
export const services = [
  {
    title: "Custom bus body manufacturing",
    description:
      "Customized bus bodies built on your chassis, to your seating capacity and design.",
    href: "/products",
  },
  {
    title: "AC and non-AC bus bodies",
    description:
      "Passenger coaches with air conditioning and customized interiors, and standard non-AC passenger buses.",
    href: "/products/ac-bus-body",
  },
  {
    title: "Luxury and sleeper coaches",
    description:
      "Premium seating, interiors and finishes for executive travel, and customized sleeper layouts for long-distance travel.",
    href: "/products/luxury-executive-bus",
  },
  {
    title: "School and staff transport buses",
    description:
      "School buses with customer-specific seating and colour scheme, and staff buses for factories and companies.",
    href: "/products/school-bus-body",
  },
  {
    title: "Mini buses and shuttle buses",
    description: "Compact passenger transport solutions for commercial use.",
    href: "/products/mini-bus",
  },
  {
    title: "Electric shuttle buses",
    description:
      "Electric passenger vehicles for societies, factories, schools and tourism.",
    href: "/products/electric-shuttle-bus",
  },
  {
    title: "Bus body refurbishment and modification",
    description:
      "Structural repair, re-panelling, repainting and interior refits for existing buses.",
    href: "/services/bus-body-repair-refurbishment",
  },
  {
    title: "Truck bodies and specialized vehicle fabrication",
    description: "Truck bodies and specialized vehicle fabrication.",
    href: "/services/truck-body-container-fabrication",
  },
] as const;

export const whyChoose = [
  "Manufacturing experience since 2001",
  "Skilled fabrication and assembly team",
  "Customized seating and interior layouts",
  "Modern exterior and interior designs",
  "Quality-focused manufacturing process",
  "Solutions for single vehicles and fleet orders",
  "Customer-specific specifications and branding",
] as const;

export const manufacturingSteps = [
  {
    title: "Customer consultation and design",
    description:
      "Confirm chassis, seating capacity, route requirements, design, and budget.",
  },
  {
    title: "Chassis inspection and preparation",
    description:
      "Inspect and measure the chassis before starting body fabrication.",
  },
  {
    title: "Frame fabrication",
    description:
      "Cut, weld, and assemble the structural frame according to the approved drawings.",
  },
  {
    title: "Exterior panelling",
    description:
      "Install body panels, windows, roof panels, and exterior design features.",
  },
  {
    title: "Interior fitting",
    description:
      "Install seats, flooring, dashboard components, lighting, wiring, and other specified equipment.",
  },
  {
    title: "Painting and finishing",
    description:
      "Apply the agreed paint scheme, branding, and finishing details.",
  },
  {
    title: "Final inspection and delivery",
    description:
      "Complete agreed checks, documentation, and customer handover.",
  },
] as const;

export const coreValues = [
  {
    title: "Quality workmanship",
    description:
      "Careful fabrication and finishing on every bus body we build.",
  },
  {
    title: "Customer satisfaction",
    description:
      "Each build follows the customer's approved design and requirements.",
  },
  {
    title: "Professional manufacturing",
    description:
      "An organised workshop process from chassis inspection to handover.",
  },
  {
    title: "Continuous improvement",
    description: "We keep refining our methods, materials and designs.",
  },
  {
    title: "Reliable business relationships",
    description:
      "Clear communication with customers from first enquiry to delivery.",
  },
  {
    title: "Safety-conscious production",
    description:
      "Safe working practices across fabrication, painting and fitting.",
  },
] as const;

export const faqs = [
  {
    question: "What is your typical build timeline?",
    answer:
      "The timeline depends on the chassis, design and specifications. We confirm a project timeline after the chassis inspection and design approval.",
  },
  {
    question: "What custom options are available?",
    answer:
      "Seating capacity and layout, AC or non-AC, exterior design and paint scheme, interior (seats, flooring, ceiling, lighting) and customer branding.",
  },
  {
    question: "How do you handle fleet delivery?",
    answer:
      "We build single vehicles and fleet orders. Delivery follows the approved design and the agreed project scope.",
  },
  {
    question: "Can you rebuild or refurbish an existing bus?",
    answer:
      "Yes. We handle structural repairs, re-panelling, repainting, and full interior refits for single vehicles or entire fleets.",
  },
] as const;

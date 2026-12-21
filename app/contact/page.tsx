import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, PrefilledContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { ORBIT_TAG_POSITIONS } from "@/components/GlassTag";
import { OrbitEmblem } from "@/components/HeroVisuals";
import { PageHeader } from "@/components/PageHeader";
import { primaryPhone, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Contact Imran Brothers · Request a Bus Body Quotation" },
  description:
    "Contact Imran Brothers Bus Body Makers in Lahore for a customized bus body quotation. Call, WhatsApp or send your chassis and seating details.",
  alternates: { canonical: "/contact" },
};

type Line = { text: string; href?: string; external?: boolean };

const channels: { icon: typeof MailIcon; label: string; lines: Line[] }[] = [
  {
    icon: MailIcon,
    label: "Email",
    lines: [{ text: site.email, href: `mailto:${site.email}` }],
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    lines: site.phones.map((phone) => ({
      text: phone.display,
      href: phone.href,
    })),
  },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    lines: [
      {
        text: `WhatsApp ${site.whatsapp.display}`,
        href: site.whatsapp.href,
        external: true,
      },
    ],
  },
  {
    icon: PinIcon,
    label: "Workshop",
    lines: [
      { text: site.workshop.address },
      {
        text: "Get directions",
        href: site.workshop.directionsHref,
        external: true,
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Let's Build"
        highlight="Your Next Bus"
        description="Share your chassis details, seating capacity, design preferences and project requirements for a customized quotation."
        visual={
          <OrbitEmblem
            tags={[
              {
                label: primaryPhone.display,
                detail: "Call us",
                className: ORBIT_TAG_POSITIONS[0],
              },
              {
                label: site.whatsapp.display,
                detail: "WhatsApp",
                className: ORBIT_TAG_POSITIONS[1],
              },
              {
                label: "Request a quotation",
                detail: "Form below",
                className: ORBIT_TAG_POSITIONS[2],
              },
            ]}
          >
            <PinIcon className="mx-auto h-9 w-9 text-white drop-shadow-[0_0_12px_rgb(255_90_95/0.8)] sm:h-11 sm:w-11" />
            <p className="mt-2 font-serif text-xl text-white sm:text-2xl">
              Lahore
            </p>
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
              Pakistan
            </p>
          </OrbitEmblem>
        }
      />

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-gold uppercase">
              <span className="h-px w-8 bg-current" />
              Get in touch
            </p>
            <h2 className="mt-5 text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Talk to our <span className="text-brand-bright">team.</span>
            </h2>

            <ul className="mt-10 space-y-3">
              {channels.map(({ icon: Icon, label, lines }) => (
                <li
                  key={label}
                  className="flex gap-4 rounded-2xl border border-line bg-white/[0.02] p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand-bright">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                      {label}
                    </p>
                    {lines.map((line) =>
                      line.href ? (
                        <a
                          key={line.text}
                          href={line.href}
                          {...(line.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className="mt-1 block break-all text-ink transition hover:text-brand-bright"
                        >
                          {line.text}
                        </a>
                      ) : (
                        <p key={line.text} className="mt-1 text-ink">
                          {line.text}
                        </p>
                      ),
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Imran Brothers Bus Body Makers workshop on Google Maps"
                src={site.workshop.mapEmbedSrc}
                className="block h-72 w-full border-0 grayscale-[0.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <Suspense fallback={<ContactForm />}>
            <PrefilledContactForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

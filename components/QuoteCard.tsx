import { Button } from "@/components/Button";
import { ArrowRight, PhoneIcon } from "@/components/icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { primaryPhone } from "@/lib/site";

/** Red call-to-action box on detail pages: quote, WhatsApp and phone. */
export function QuoteCard({
  eyebrow,
  title,
  description,
  href,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  href: string;
  /** Label of the primary button. */
  action: string;
}) {
  return (
    <div className="relative mt-9 overflow-hidden rounded-[1.75rem] border border-brand/30 bg-linear-to-br from-brand/20 via-panel to-panel p-6 sm:p-7">
      <div
        aria-hidden
        className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand/30 blur-3xl"
      />
      <div className="relative">
        <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
          {eyebrow}
        </p>
        <p className="mt-1 font-serif text-2xl text-white">{title}</p>
        {description ? (
          <p className="mt-2 text-sm leading-6 text-white/65">{description}</p>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={href} className="group grow">
            {action}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Button>
          <WhatsAppButton className="grow" />
        </div>
        <a
          href={primaryPhone.href}
          className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
        >
          <PhoneIcon className="h-4 w-4 text-brand-bright" />
          Or call {primaryPhone.display}
        </a>
      </div>
    </div>
  );
}

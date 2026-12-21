import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/** Outline pill that opens a WhatsApp chat; pairs with the primary Button. */
export function WhatsAppButton({
  className,
  children = "Chat on WhatsApp",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-6 py-3 text-sm font-medium text-ink transition hover:border-[#25d366] hover:bg-[#25d366]/10",
        className,
      )}
    >
      <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
      {children}
    </a>
  );
}

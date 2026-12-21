import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/cn";

/** Small outline link with an arrow, for related pages. */
export function PillLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink transition hover:border-brand hover:text-brand-bright",
        className,
      )}
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  );
}

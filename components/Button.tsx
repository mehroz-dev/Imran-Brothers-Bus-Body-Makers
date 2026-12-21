import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_10px_30px_-8px_rgb(166_0_2/0.7)] hover:bg-brand-bright",
  outline:
    "border border-line-strong bg-white/[0.03] text-ink hover:border-white/40 hover:bg-white/[0.07]",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

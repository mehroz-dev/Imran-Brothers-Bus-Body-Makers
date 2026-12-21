import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 leading-none", className)}
      aria-label={`${site.name} · Home`}
    >
      {/* Red mark with a white wordmark on transparency, made for dark backgrounds. */}
      <Image
        src="/images/logo.png"
        alt={site.name}
        width={686}
        height={176}
        priority
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}

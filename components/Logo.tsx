import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 leading-none"
      aria-label={`${site.name} · Home`}
    >
      {/* Red mark with a white wordmark on transparency, made for dark backgrounds. */}
      <Image
        src="/images/logo.png"
        alt={site.name}
        width={686}
        height={176}
        loading="eager"
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}

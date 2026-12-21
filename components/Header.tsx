"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import {
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/cn";
import { navLinks, primaryPhone, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "liquid-glass fixed inset-x-0 top-0 z-50 text-ink transition-[background-color] duration-300",
        scrolled || open ? "bg-black/55" : "bg-black/10",
      )}
    >
      <Container className="relative flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] md:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 whitespace-nowrap transition xl:px-5",
                  active
                    ? "bg-white/10 font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]"
                    : "text-white/65 hover:bg-white/[0.06] hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#25d366] hover:bg-[#25d366]/15 lg:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
            WhatsApp
          </a>
          <a
            href={primaryPhone.href}
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgb(166_0_2/0.8)] transition hover:bg-brand-bright md:inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            Call us
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="relative border-t border-white/10 md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-base transition",
                  isActive(pathname, link.href)
                    ? "bg-white/10 font-medium text-white"
                    : "text-white/75 hover:bg-white/5",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a
                href={primaryPhone.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-medium text-white"
              >
                <PhoneIcon className="h-4 w-4" />
                Call us
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
                WhatsApp
              </a>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

/**
 * Fixed WhatsApp shortcut shown on every page. A green glow, ripple rings
 * and a periodic nudge draw the eye; a "Chat with us" label slides out once
 * after load and again on hover. Motion is off under reduced motion.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-float group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-7 sm:bottom-7"
    >
      {/* Label */}
      <span
        aria-hidden
        className="wa-label pointer-events-none hidden rounded-full border border-white/10 bg-panel/90 py-2 pr-4 pl-3 text-sm font-medium whitespace-nowrap text-white shadow-[0_12px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur sm:flex sm:items-center sm:gap-2"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25d366] opacity-70 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25d366]" />
        </span>
        Chat with us
      </span>

      {/* Button */}
      <span className="relative grid h-14 w-14 shrink-0 place-items-center sm:h-16 sm:w-16">
        <span
          aria-hidden
          className="wa-ripple absolute inset-0 rounded-full bg-[#25d366]"
        />
        <span
          aria-hidden
          className="wa-ripple absolute inset-0 rounded-full bg-[#25d366] [animation-delay:1.2s]"
        />
        <span className="wa-nudge relative grid h-full w-full place-items-center rounded-full bg-linear-to-br from-[#4be37f] via-[#25d366] to-[#128c4b] text-white shadow-[0_0_0_4px_rgb(37_211_102/0.18),0_14px_34px_-6px_rgb(37_211_102/0.65),0_6px_14px_-4px_rgb(0_0_0/0.6)] ring-1 ring-white/25 transition duration-300 ring-inset group-hover:scale-110 group-hover:shadow-[0_0_0_6px_rgb(37_211_102/0.25),0_18px_44px_-6px_rgb(37_211_102/0.85),0_6px_14px_-4px_rgb(0_0_0/0.6)]">
          <WhatsAppIcon className="h-7 w-7 drop-shadow-[0_2px_3px_rgb(0_0_0/0.3)] sm:h-8 sm:w-8" />
        </span>
      </span>
    </a>
  );
}

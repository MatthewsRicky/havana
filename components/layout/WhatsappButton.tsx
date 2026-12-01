"use client";

import { usePathname } from "next/navigation";

export default function WhatsAppButton() {
  const pathname = usePathname();

  const phone = pathname.startsWith("/nairobi")
    ? "254795984345"
    : "254724803452";

  const message = encodeURIComponent(
    "Hello Havana! I'd like to make an enquiry.",
  );

  const whatsappUrl = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Havana on WhatsApp"
      className="fixed bottom-6 right-5 z-[60] flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] sm:bottom-8 sm:right-8"
    >
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-6 w-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M16.04 3C8.86 3 3.02 8.82 3.02 15.98c0 2.29.6 4.53 1.75 6.51L3 29l6.69-1.75a13.1 13.1 0 0 0 6.35 1.62h.01c7.17 0 13.01-5.82 13.01-12.98A12.91 12.91 0 0 0 25.24 6.7 12.94 12.94 0 0 0 16.04 3Zm.01 23.67h-.01a10.8 10.8 0 0 1-5.5-1.5l-.39-.23-3.97 1.04 1.06-3.86-.25-.4a10.7 10.7 0 0 1-1.64-5.74c0-5.92 4.82-10.74 10.73-10.74 2.86 0 5.55 1.11 7.57 3.14a10.65 10.65 0 0 1 3.14 7.59c0 5.92-4.81 10.7-10.74 10.7Zm5.89-8.03c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.22.33-.83 1.05-1.02 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.57.16-.19.22-.33.32-.54.11-.22.06-.41-.02-.57-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.33c.16.21 2.28 3.47 5.53 4.87.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z" />
      </svg>

      <span className="hidden text-sm font-semibold sm:inline">
        Chat with us
      </span>
    </a>
  );
}

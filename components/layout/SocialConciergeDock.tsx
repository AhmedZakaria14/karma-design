"use client";
import { useStudio } from "@/components/Studio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getChannelIcon } from "@/components/ui/SocialLinksRow";
import { ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
export function SocialConciergeDock() {
  const { STUDIO_CONTACT } = useStudio();
  const { pick, locale } = useLanguage();
  const [show, set] = useState(false);
  useEffect(() => {
    const scroll = () => set(window.scrollY > 450);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <>
      <div className="direct">
        {["phone", "whatsapp", "instagram"].map((id) => {
          const c = STUDIO_CONTACT.channels.find((x) => x.id === id && x.href);
          if (!c) return null;
          const Icon = getChannelIcon(c.id);
          return (
            <a
              key={id}
              href={c.href}
              aria-label={pick(c.label)}
              title={pick(c.label)}
            >
              <Icon size={22} />
            </a>
          );
        })}
      </div>
      {show && (
        <button
          className="toTop"
          aria-label={locale === "ar" ? "للأعلى" : "Back to top"}
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <ChevronUp />
        </button>
      )}
    </>
  );
}

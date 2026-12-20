"use client";
import { useStudio } from "@/components/Studio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getChannelIcon } from "@/components/ui/SocialLinksRow";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Header() {
  const { BRAND_ASSETS, STUDIO_CONTACT, films, services } = useStudio();
  const { t, locale, pick, toggleLocale } = useLanguage();
  const path = usePathname();
  const [open, set] = useState(false);
  useEffect(() => {
    set(false);
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [path]);
  function channels(ids: string[]) {
    return ids.map((id) => {
      const c = STUDIO_CONTACT.channels.find((x) => x.id === id && x.href);
      if (!c) return null;
      const Icon = getChannelIcon(c.id);
      return (
        <a key={id} href={c.href} aria-label={pick(c.label)}>
          <Icon size={16} />
          {ids.includes("email") && <bdi dir="ltr">{c.value}</bdi>}
        </a>
      );
    });
  }
  const links = [
    ["/", t.nav.home],
    ["/about", t.nav.about],
    ["/services", t.nav.services],
    ["/projects", t.nav.projects],
    ["/contact", t.nav.contact],
    ...(films.length ? [["/films", t.nav.films]] : []),
  ];
  return (
    <>
      <div className="linebar">
        <div className="wrap">{channels(["email", "phone"])}</div>
      </div>
      <header className="mast">
        <div className="wrap">
          <Link href="/" className="identity" onClick={() => set(false)}>
            <img src={BRAND_ASSETS.logo} alt="" />
            <span>
              {t.brand.top}
              <small>{t.brand.bottom}</small>
            </span>
          </Link>
          <nav
            id="primary"
            className={open ? "expanded" : ""}
            onClick={() => set(false)}
          >
            {links.map(([url, label]) => (
              <div key={url}>
                <Link
                  href={url}
                  aria-current={path === url ? "page" : undefined}
                >
                  {label}
                  {url === "/services" && <ChevronDown size={14} />}
                </Link>
                {url === "/services" && (
                  <div className="subnav">
                    {services.map((s) => (
                      <Link key={s.id} href={"/services#" + s.id}>
                        {pick(s.title)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button onClick={toggleLocale}>
              {locale === "ar" ? "English" : "العربية"}
            </button>
          </nav>
          <div className="networks">{channels(["facebook", "instagram"])}</div>
          <button
            className="hamb"
            aria-controls="primary"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {open && (
        <button
          className="shade"
          aria-label={t.nav.close}
          onClick={() => set(false)}
        />
      )}
    </>
  );
}

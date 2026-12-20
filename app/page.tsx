"use client";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedFilmsSection } from "@/components/home/FeaturedFilmsSection";
import { TransformationsSection } from "@/components/home/TransformationsSection";
import { useStudio } from "@/components/Studio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

function Inquiry() {
  const {
    locale,
    t: { contactPage: c },
  } = useLanguage();
  const [busy, set] = useState(false);
  const [reference, receipt] = useState("");
  const [error, fail] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    set(true);
    fail(false);
    try {
      const body = JSON.stringify({
        ...Object.fromEntries(new FormData(e.currentTarget)),
        locale,
      });
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.referenceCode) throw Error();
      receipt(data.referenceCode);
    } catch {
      fail(true);
    } finally {
      set(false);
    }
  }
  return (
    <div className="brief">
      <h2>
        {locale === "ar"
          ? "أرسل لنا تفاصيل مشروعك"
          : "Tell us about your project"}
      </h2>
      {reference ? (
        <div role="status">
          <p>
            {c.successTitle} <bdi>{reference}</bdi>
          </p>
          <button onClick={() => receipt("")}>{c.sendAnother}</button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <input
            required
            name="name"
            autoComplete="name"
            aria-label={c.name}
            placeholder={c.name}
            maxLength={120}
            pattern=".*\S.*"
          />
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-label={c.phone}
            placeholder={c.phone}
            maxLength={40}
            pattern=".*[0-9٠-٩].*"
          />
          <select
            name="projectType"
            required
            defaultValue=""
            aria-label={c.projectType}
          >
            <option value="" disabled>
              {c.selectProjectType}
            </option>
            {c.projectTypes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <textarea
            name="details"
            placeholder={c.details}
            aria-label={c.details}
            rows={3}
            maxLength={3000}
          />
          {error && (
            <p role="alert">
              {locale === "ar"
                ? "تعذر تأكيد الحفظ. راجع البيانات وحاول مجددًا."
                : "Unable to confirm receipt. Check your details and retry."}
            </p>
          )}
          <button className="outlineLink gold" disabled={busy}>
            {busy ? c.submitting : c.submit}
          </button>
        </form>
      )}
    </div>
  );
}

export default function HomePage() {
  const {
    BRAND_ASSETS,
    services,
    projects,
    HERO_SLIDES,
    TRANSFORMATION_STUDIES,
    films,
  } = useStudio();
  const { pick, t } = useLanguage();
  const used = new Set(HERO_SLIDES.map((s) => s.image));
  TRANSFORMATION_STUDIES.forEach((s) => {
    used.add(s.afterImage);
    if (s.beforeImage) used.add(s.beforeImage);
  });
  films.forEach((f) => used.add(f.poster));
  const works = projects
    .filter((p) => p.featured && !used.has(p.heroImage))
    .slice(0, 4);
  works.forEach((p) => used.add(p.heroImage));
  const cards = services
    .filter((s) => {
      if (used.has(s.previewImage)) return false;
      used.add(s.previewImage);
      return true;
    })
    .slice(0, 4);
  const backdrop = projects.find((p) => !used.has(p.heroImage));
  return (
    <>
      <HeroSection />
      <div className="portfolio">
        <div className="profile">
          <div className="wrap">
            <Reveal>
              <div className="portrait">
                <Image
                  src={BRAND_ASSETS.founderPortrait}
                  fill
                  sizes="(min-width:900px) 44vw,100vw"
                  alt={t.sections.designerName}
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <small>{t.sections.designerProfile}</small>
              <h2>{t.sections.designerName}</h2>
              <p>{t.sections.designerBio1}</p>
              <div className="actions">
                <Link href="/about" className="outlineLink">
                  {t.sections.readFullProfile}
                </Link>
                <Link className="outlineLink gold" href="/contact">
                  {t.nav.contact}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="wrap collection">
          <Reveal>
            <small>{t.nav.services}</small>
            <h2>{t.sections.expertise}</h2>
            <p>{t.sections.expertiseSubtitle}</p>
          </Reveal>
          <div className="tiles">
            {cards.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.08}>
                <Link href={"/services#" + s.id}>
                  <Image
                    src={s.previewImage}
                    alt={pick(s.title)}
                    fill
                    sizes="(max-width:850px) 50vw,25vw"
                  />
                  <span>
                    {pick(s.title)}
                    <ArrowUpRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Link href="/services" className="outlineLink">
            {t.sections.exploreServices}
          </Link>
        </div>
        <div className="requestBand">
          {backdrop && (
            <Image src={backdrop.heroImage} fill sizes="100vw" alt="" />
          )}
          <div className="wrap">
            <Reveal>
              <Inquiry />
            </Reveal>
          </div>
        </div>
        {TRANSFORMATION_STUDIES.length > 0 && <TransformationsSection />}
        <div className="wrap collection" id="selected-projects">
          <Reveal>
            <small>{t.nav.projects}</small>
            <h2>{t.sections.selectedWorks}</h2>
          </Reveal>
          <div className="tiles works">
            {works.map((p) => (
              <Reveal key={p.slug}>
                <Link href={"/projects/" + p.slug}>
                  <Image
                    src={p.heroImage}
                    alt={pick(p.title)}
                    fill
                    sizes="(max-width:650px) 100vw,50vw"
                  />
                  <span>
                    {pick(p.title)}
                    <ArrowUpRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Link className="outlineLink" href="/projects">
            {t.sections.viewAllProjects}
          </Link>
        </div>
        <FeaturedFilmsSection />
      </div>
    </>
  );
}

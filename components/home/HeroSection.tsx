"use client";
import { useStudio } from "@/components/Studio";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useEffect, useState, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  const { HERO_SLIDES: slides } = useStudio();
  const { t, pick, locale } = useLanguage();
  const [index, go] = useState(0);
  const [pause, stop] = useState<boolean | null>(null);
  const reduce = useReducedMotion();
  const paused = pause ?? reduce;
  const start = useRef(0);
  const n = slides.length;
  useEffect(() => {
    if (paused || n < 2) return;
    const timer = setTimeout(() => go((i) => (i + 1) % n), 7000);
    return () => clearTimeout(timer);
  }, [index, n, paused]);
  const slide = slides[index];
  if (!slide) return null;
  const ar = locale === "ar";
  return (
    <section
      className="showcase"
      aria-label={t.brand.full}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 60)
          go((index + Math.sign(dx) * (ar ? -1 : 1) + n) % n);
      }}
    >
      {slides.map((s, i) => (
        <Image
          key={s.id}
          className={i === index ? "lit" : ""}
          src={s.image}
          fill
          priority={i === 0}
          sizes="100vw"
          style={{ objectPosition: s.objectPosition || "center" }}
          alt={pick(s.caption)}
        />
      ))}
      <div className="wrap">
        <div key={slide.id} className="headline">
          <h1>
            {t.brand.top} <em>{t.brand.bottom}</em>
          </h1>
          <p>{pick(slide.caption)}</p>
          <Link className="outlineLink" href={"/projects/" + slide.projectSlug}>
            {t.hero.viewProject}
            <ArrowRight size={18} />
          </Link>
        </div>
        {n > 1 && (
          <div className="slides">
            {slides.map((s, i) => (
              <button
                key={s.id}
                aria-label={pick(s.caption)}
                aria-pressed={index === i}
                onClick={() => go(i)}
              />
            ))}
            <button
              aria-label={
                paused ? (ar ? "تشغيل" : "Play") : ar ? "إيقاف مؤقت" : "Pause"
              }
              onClick={() => stop(!paused)}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

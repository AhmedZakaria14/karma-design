'use client';
import { useStudio } from '@/components/Studio';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT, buildWhatsAppHref } from '@/data/contact';
import { getProjectBySlug } from '@/data/projects';
import { services } from '@/data/services';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { Reveal } from '@/components/ui/Reveal';
import { getChannelIcon } from '@/components/ui/SocialLinksRow';





export function ContactPageClient() {
  const { services, STUDIO_CONTACT, SCOPE_OPTIONS, MOOD_OPTIONS, additionalText, buildWhatsAppHref, getProjectBySlug } = useStudio();
  const { t, pick, locale } = useLanguage();
  const searchParams = useSearchParams();

  const projectSlug = searchParams.get('project') || '';
  const serviceId = searchParams.get('service') || '';
  const highlightedChannel = searchParams.get('channel') || '';

  const referencedProject = useMemo(
    () => (projectSlug ? getProjectBySlug(projectSlug) : undefined),
    [projectSlug]
  );

  const referencedService = useMemo(
    () => (serviceId ? services.find((s) => s.id === serviceId) : undefined),
    [serviceId]
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [budget, setBudget] = useState('');
  const [selectedScope, setSelectedScope] = useState<string>('');
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [details, setDetails] = useState(() =>
    referencedService
      ? locale === 'ar'
        ? `استفسار حول خدمة: ${referencedService.title.ar}\n`
        : `Inquiry regarding discipline: ${referencedService.title.en}\n`
      : ''
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const composedBriefText = useMemo(() => {
    const scopeItem = SCOPE_OPTIONS.find((s) => s.id === selectedScope);
    const moodItem = MOOD_OPTIONS.find((m) => m.id === selectedMood);

    const lines = [
      additionalText.ContactPageClient23[locale],
      name ? `${t.contactPage.name}: ${name}` : '',
      phone ? `${t.contactPage.phone}: ${phone}` : '',
      projectType ? `${t.contactPage.projectType}: ${projectType}` : '',
      scopeItem
        ? `${additionalText.ContactPageClient24[locale]}: ${locale === 'ar' ? scopeItem.ar : scopeItem.en}`
        : '',
      moodItem
        ? `${additionalText.ContactPageClient25[locale]}: ${locale === 'ar' ? moodItem.ar : moodItem.en}`
        : '',
      location ? `${t.contactPage.location}: ${location}` : '',
      area ? `${t.contactPage.area}: ${area}` : '',
      budget ? `${t.contactPage.budget}: ${budget}` : '',
      referencedProject
        ? `${t.contactPage.referencingProject} ${pick(referencedProject.title)}`
        : '',
      details.trim() ? `${t.contactPage.details}: ${details.trim()}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  }, [
    locale,
    name,
    phone,
    projectType,
    selectedScope,
    selectedMood,
    location,
    area,
    budget,
    referencedProject,
    details,
    t,
    pick,
  ]);

  const whatsAppDirectHref = buildWhatsAppHref(composedBriefText);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(composedBriefText);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !phone.trim() || !projectType.trim()) {
      setErrorMsg(t.contactPage.requiredError);
      return;
    }

    const enrichedDetails = [
      selectedScope
        ? `Scope: ${SCOPE_OPTIONS.find((s) => s.id === selectedScope)?.en || ''}`
        : '',
      selectedMood
        ? `Atmosphere: ${MOOD_OPTIONS.find((m) => m.id === selectedMood)?.en || ''}`
        : '',
      details.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          projectType,
          location,
          area,
          budget,
          details: enrichedDetails,
          referenceProject: referencedProject?.slug || '',
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || t.contactPage.requiredError);
      } else {
        setSubmittedRef(data.referenceCode || 'KAD');
      }
    } catch {
      setErrorMsg(t.contactPage.requiredError);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setProjectType('');
    setLocation('');
    setArea('');
    setBudget('');
    setSelectedScope('');
    setSelectedMood('');
    setDetails('');
    setSubmittedRef(null);
    setErrorMsg('');
  };

  return (
    <div className="bg-paper pt-32 pb-28 lg:pt-40 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <Reveal className="pb-12 hairline-b">
          <p className="text-xs tracking-[0.26em] uppercase text-umber">
            {t.brand.full}
          </p>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-ink text-balance">
              {t.contactPage.title}
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-umber">
              {t.contactPage.lead}
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Project Brief Form + Architectural Scope Selector */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.24em] uppercase text-umber">
              01 · {t.contactPage.formTitle}
            </p>

            {referencedProject && (
              <div className="mt-5 py-3 hairline-y text-xs text-umber">
                <span className="text-muted">{t.contactPage.referencingProject} </span>
                <span className="text-ink">{pick(referencedProject.title)}</span>
              </div>
            )}

            {submittedRef ? (
              <div className="mt-10 py-14 px-8 bg-linen hairline-border">
                <div className="flex h-11 w-11 items-center justify-center border border-umber text-ink">
                  <Check className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h2 className="mt-6 font-serif text-3xl font-light text-ink">
                  {t.contactPage.successTitle}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-umber">
                  {t.contactPage.successMessage}
                </p>
                <p className="mt-4 text-xs tabular-nums tracking-[0.2em] uppercase text-muted">
                  REF · {submittedRef}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[44px] items-center border border-ink/30 px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-ink transition-colors hover:border-umber hover:text-umber"
                  >
                    {t.contactPage.sendAnother}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-ink/20 px-5 py-2.5 text-xs tracking-[0.18em] uppercase text-umber transition-colors hover:border-umber hover:text-ink"
                  >
                    {copiedBrief ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    )}
                    <span>
                      {copiedBrief
                        ? additionalText.ContactPageClient26[locale]
                        : additionalText.ContactPageClient27[locale]}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-9">
                {/* Interactive Architectural Scope Selector */}
                <div className="pb-8 hairline-b space-y-6">
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-umber">
                      {additionalText.ContactPageClient28[locale]}
                    </p>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SCOPE_OPTIONS.map((option) => {
                        const active = selectedScope === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() =>
                              setSelectedScope((prev) => (prev === option.id ? '' : option.id))
                            }
                            className={`min-h-[44px] px-4 py-2.5 text-start text-xs transition-colors border ${
                              active
                                ? 'border-ink bg-ink text-paper font-medium'
                                : 'border-ink/15 bg-linen text-umber hover:border-umber hover:text-ink'
                            }`}
                          >
                            {locale === 'ar' ? option.ar : option.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-umber">
                      {additionalText.ContactPageClient29[locale]}
                    </p>
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {MOOD_OPTIONS.map((mood) => {
                        const active = selectedMood === mood.id;
                        return (
                          <button
                            key={mood.id}
                            type="button"
                            onClick={() =>
                              setSelectedMood((prev) => (prev === mood.id ? '' : mood.id))
                            }
                            className={`flex min-h-[46px] items-center gap-3 px-3.5 py-2.5 text-start text-xs transition-colors border ${
                              active
                                ? 'border-ink bg-linen text-ink'
                                : 'border-ink/15 bg-linen text-umber hover:border-umber'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 border border-ink/25"
                              style={{ backgroundColor: mood.swatch }}
                            />
                            <span className="leading-snug">
                              {locale === 'ar' ? mood.ar : mood.en}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs tracking-[0.18em] uppercase text-umber"
                    >
                      {t.contactPage.name} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contactPage.namePlaceholder}
                      className="mt-3 w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-umber focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs tracking-[0.18em] uppercase text-umber"
                    >
                      {t.contactPage.phone} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.contactPage.phonePlaceholder}
                      className="mt-3 w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-umber focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs tracking-[0.18em] uppercase text-umber"
                    >
                      {t.contactPage.projectType} *
                    </label>
                    <select
                      id="contact-type"
                      required
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-3 w-full border-b border-ink/20 bg-paper py-3 text-sm text-ink transition-colors focus:border-umber focus:outline-none"
                    >
                      <option value="" className="bg-paper text-muted">
                        {t.contactPage.selectProjectType}
                      </option>
                      {t.contactPage.projectTypes.map((option) => (
                        <option key={option} value={option} className="bg-paper text-ink">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs tracking-[0.18em] uppercase text-umber"
                    >
                      {t.contactPage.location}
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={t.contactPage.locationPlaceholder}
                      className="mt-3 w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-umber focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-area"
                      className="block text-xs tracking-[0.18em] uppercase text-umber"
                    >
                      {t.contactPage.area}
                    </label>
                    <input
                      id="contact-area"
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder={t.contactPage.areaPlaceholder}
                      className="mt-3 w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-umber focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs tracking-[0.18em] uppercase text-umber"
                    >
                      {t.contactPage.budget}
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder={t.contactPage.budgetPlaceholder}
                      className="mt-3 w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-umber focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs tracking-[0.18em] uppercase text-umber"
                  >
                    {t.contactPage.details}
                  </label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={t.contactPage.detailsPlaceholder}
                    className="mt-3 w-full border-b border-ink/20 bg-transparent py-3 text-sm leading-relaxed text-ink placeholder:text-muted transition-colors focus:border-umber focus:outline-none resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs text-clay">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 bg-ink px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-paper transition-colors hover:bg-umber disabled:opacity-60 whitespace-nowrap"
                  >
                    <span>
                      {submitting ? t.contactPage.submitting : t.contactPage.submit}
                    </span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
                  </button>

                  {whatsAppDirectHref ? (
                    <a
                      href={whatsAppDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-ink/25 px-6 py-3.5 text-xs tracking-[0.18em] uppercase text-ink transition-colors hover:border-umber hover:text-umber whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-umber" strokeWidth={1.5} />
                      <span>
                        {additionalText.ContactPageClient30[locale]}
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-ink/20 px-6 py-3.5 text-xs tracking-[0.18em] uppercase text-umber transition-colors hover:border-umber hover:text-ink whitespace-nowrap"
                    >
                      {copiedBrief ? (
                        <Check className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <Copy className="h-4 w-4" strokeWidth={1.5} />
                      )}
                      <span>
                        {copiedBrief
                          ? additionalText.ContactPageClient31[locale]
                          : additionalText.ContactPageClient32[locale]}
                      </span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Editable Direct Studio & Social Media Channels */}
          <div id="direct-channels" className="lg:col-span-5 scroll-mt-28">
            <Reveal delay={0.1}>
              <p className="text-xs tracking-[0.24em] uppercase text-umber">
                02 · {t.contactPage.directChannels}
              </p>

              <div className="mt-8 divide-y divide-ink/12 border-y border-ink/12">
                {STUDIO_CONTACT.channels.map((channel) => {
                  const Icon = getChannelIcon(channel.id);
                  if (!channel.href) return null;
                  const isHighlighted = highlightedChannel === channel.id;

                  return (
                    <div
                      key={channel.id}
                      className={`py-5 px-3 -mx-3 flex items-center justify-between gap-4 transition-colors ${
                        isHighlighted ? 'bg-linen' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-ink/15 bg-linen text-umber">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-serif text-2xl font-light text-ink">
                            {pick(channel.label)}
                          </p>
                          <p className="mt-1 text-xs text-muted break-words">
                            {channel.value || pick(channel.shortAction)}
                          </p>
                        </div>
                      </div>

                      <a
                        href={channel.href}
                        target={
                          channel.id === 'phone' || channel.id === 'email'
                            ? undefined
                            : '_blank'
                        }
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs tracking-[0.18em] uppercase text-ink transition-colors hover:text-umber whitespace-nowrap shrink-0"
                      >
                        <span>{t.contactPage.openChannel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
                      </a>
                    </div>
                  );
                })}
              </div>

            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

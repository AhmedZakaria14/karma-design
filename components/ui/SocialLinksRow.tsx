'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { STUDIO_CONTACT, type ContactChannelId } from '@/data/contact';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function getChannelIcon(id: ContactChannelId) {
  switch (id) {
    case 'whatsapp':
      return MessageCircle;
    case 'instagram':
      return Instagram;
    case 'facebook':
      return Facebook;
    case 'phone':
      return Phone;
    case 'email':
      return Mail;
  }
}

interface SocialLinksRowProps {
  variant?: 'compact' | 'detailed';
  onNavigate?: () => void;
}

export function SocialLinksRow({
  variant = 'compact',
  onNavigate,
}: SocialLinksRowProps) {
  const { STUDIO_CONTACT } = useStudio();
  const { pick } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-3">
      {STUDIO_CONTACT.channels.map((channel) => {
        const Icon = getChannelIcon(channel.id);
        const isConfigured = Boolean(channel.href);

        if (isConfigured) {
          return (
            <a
              key={channel.id}
              href={channel.href}
              target={
                channel.id === 'phone' || channel.id === 'email' ? undefined : '_blank'
              }
              rel="noopener noreferrer"
              onClick={onNavigate}
              aria-label={pick(channel.shortAction)}
              className="group inline-flex min-h-[42px] items-center gap-2.5 border border-ink/15 bg-linen px-3.5 py-2 text-xs text-ink/85 transition-colors hover:border-umber hover:text-ink"
            >
              <Icon className="h-4 w-4 text-umber shrink-0" strokeWidth={1.5} />
              <span>{pick(channel.label)}</span>
              {variant === 'detailed' && (
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-umber rtl:-scale-x-100"
                  strokeWidth={1.5}
                />
              )}
            </a>
          );
        }

        // When unconfigured, route gracefully to /contact#channels so there are zero dead clicks
        return (
          <Link
            key={channel.id}
            href={`/contact?channel=${channel.id}#direct-channels`}
            onClick={onNavigate}
            aria-label={pick(channel.shortAction)}
            className="group inline-flex min-h-[42px] items-center gap-2.5 border border-ink/15 bg-linen px-3.5 py-2 text-xs text-ink/85 transition-colors hover:border-umber hover:text-ink"
          >
            <Icon className="h-4 w-4 text-umber shrink-0" strokeWidth={1.5} />
            <span>{pick(channel.label)}</span>
            {variant === 'detailed' && (
              <ArrowUpRight
                className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-umber rtl:-scale-x-100"
                strokeWidth={1.5}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}

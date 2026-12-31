import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import CardThemeShell from './CardThemeShell';

export const dynamic = 'force-dynamic';

type CardRow = {
  id?: string | number;
  slug: string;
  full_name?: string | null;
  role?: string | null;
  title?: string | null;
  company?: string | null;
  bio?: string | null;
  avatar_url?: string | null;
  primary_color?: string | null;
  bg_color?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  whatsapp?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  snapchat?: string | null;
  tiktok?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
  google_reviews?: string | null;
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

const ICON_MAP: Record<string, string> = {
  whatsapp: '/icons/whatsapp.png',
  facebook: '/icons/facebook.png',
  instagram: '/icons/instagram.png',
  snapchat: '/icons/snapchat.png',
  tiktok: '/icons/tiktok.png',
  linkedin: '/icons/linkedin.png',
  youtube: '/icons/youtube.png',
  google_reviews: '/icons/google.png',
  website: '/icons/website.png',
  email: '/icons/email.png',
  phone: '/icons/phone.png',
};

function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

function cleanUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function cleanWhatsAppUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  let digits = trimmed.replace(/[^\d]/g, '');
  if (!digits) return null;

  if (digits.startsWith('0') && digits.length === 10) {
    digits = `213${digits.slice(1)}`;
  }

  return `https://wa.me/${digits}`;
}

function normalizeHex(raw?: string | null, fallback = '#36A14A'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

async function getCardBySlug(slug: string): Promise<CardRow | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('nfc_cards')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error || !data) return null;
  return data as CardRow;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = await getCardBySlug(slug);

  if (!card) {
    return { title: 'Card Not Found | TAP&GO' };
  }

  const title = card.full_name ? `${card.full_name} | TAP&GO` : `${card.slug} | TAP&GO`;
  const description =
    card.bio?.trim() ||
    card.role?.trim() ||
    card.title?.trim() ||
    'Digital NFC business card powered by TAP&GO.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: card.avatar_url ? [{ url: card.avatar_url }] : undefined,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const card = await getCardBySlug(slug);

  if (!card) {
    notFound();
  }

  const primaryColor = normalizeHex(card.primary_color, '#36A14A');
  const bgColor = normalizeHex(card.bg_color, '#0E2412');
  const displayName = (card.full_name || card.slug).trim();
  const subtitle = (card.role || card.title || card.company || '').trim();
  const avatarUrl = card.avatar_url?.trim() || null;
  const initial = displayName.charAt(0).toUpperCase() || 'T';

  const links: Array<{
    key: string;
    label: string;
    href: string;
    icon: string;
  }> = [];

  const whatsappUrl = cleanWhatsAppUrl(card.whatsapp);
  if (whatsappUrl) {
    links.push({ key: 'whatsapp', label: 'WhatsApp', href: whatsappUrl, icon: ICON_MAP.whatsapp });
  }

  const instagramUrl = cleanUrl(card.instagram);
  if (instagramUrl) {
    links.push({ key: 'instagram', label: 'Instagram', href: instagramUrl, icon: ICON_MAP.instagram });
  }

  const facebookUrl = cleanUrl(card.facebook);
  if (facebookUrl) {
    links.push({ key: 'facebook', label: 'Facebook', href: facebookUrl, icon: ICON_MAP.facebook });
  }

  const tiktokUrl = cleanUrl(card.tiktok);
  if (tiktokUrl) {
    links.push({ key: 'tiktok', label: 'TikTok', href: tiktokUrl, icon: ICON_MAP.tiktok });
  }

  const snapchatUrl = cleanUrl(card.snapchat);
  if (snapchatUrl) {
    links.push({ key: 'snapchat', label: 'Snapchat', href: snapchatUrl, icon: ICON_MAP.snapchat });
  }

  const linkedinUrl = cleanUrl(card.linkedin);
  if (linkedinUrl) {
    links.push({ key: 'linkedin', label: 'LinkedIn', href: linkedinUrl, icon: ICON_MAP.linkedin });
  }

  const youtubeUrl = cleanUrl(card.youtube);
  if (youtubeUrl) {
    links.push({ key: 'youtube', label: 'YouTube', href: youtubeUrl, icon: ICON_MAP.youtube });
  }

  const websiteUrl = cleanUrl(card.website);
  if (websiteUrl) {
    links.push({ key: 'website', label: 'Website', href: websiteUrl, icon: ICON_MAP.website });
  }

  const googleReviewsUrl = cleanUrl(card.google_reviews);
  if (googleReviewsUrl) {
    links.push({
      key: 'google_reviews',
      label: 'Google Reviews',
      href: googleReviewsUrl,
      icon: ICON_MAP.google_reviews,
    });
  }

  if (card.email?.trim()) {
    links.push({
      key: 'email',
      label: 'Email',
      href: `mailto:${card.email.trim()}`,
      icon: ICON_MAP.email,
    });
  }

  if (card.phone?.trim()) {
    links.push({
      key: 'phone',
      label: 'Call',
      href: `tel:${card.phone.trim()}`,
      icon: ICON_MAP.phone,
    });
  }

  return (
    <CardThemeShell
      slug={card.slug}
      displayName={displayName}
      subtitle={subtitle}
      bio={card.bio?.trim() || null}
      avatarUrl={avatarUrl}
      initial={initial}
      phone={card.phone || card.whatsapp || ''}
      website={websiteUrl || instagramUrl || ''}
      initialPrimaryColor={primaryColor}
      initialBgColor={bgColor}
      links={links}
    />
  );
}
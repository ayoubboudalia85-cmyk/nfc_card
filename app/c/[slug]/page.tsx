import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import CardActions from './CardActions';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

type SocialKey =
  | 'whatsapp'
  | 'instagram'
  | 'snapchat'
  | 'facebook'
  | 'tiktok'
  | 'website'
  | 'google_reviews';

const ICON_PATHS: Record<SocialKey, string> = {
  whatsapp: '/icons/whatsapp.png',
  instagram: '/icons/instagram.png',
  snapchat: '/icons/snapchat.png',
  facebook: '/icons/facebook.png',
  tiktok: '/icons/tiktok.png',
  website: '/icons/website.png',
  google_reviews: '/icons/google.png',
};

function cleanUrl(url?: string | null) {
  if (!url) return null;
  const trimmed = url.trim().replace(/\?+$/, '');
  if (!trimmed) return null;
  return trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
}

function normalizePhone(phone?: string | null) {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('0')) digits = `213${digits.slice(1)}`;
  return digits;
}

function whatsappUrl(phone?: string | null) {
  const digits = normalizePhone(phone);
  return digits ? `https://wa.me/${digits}` : null;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: card, error } = await supabase
    .from('nfc_cards')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !card) {
    notFound();
  }

  const displayName = card.full_name || card.name || card.slug;
  const bgColor = card.bg_color || '#0E0E11';
  const primaryColor = card.primary_color || '#E18DA4';
  const phoneInternational = normalizePhone(card.whatsapp);
  const waLink = whatsappUrl(card.whatsapp);

  const igLink = cleanUrl(card.instagram);
  const snapLink = cleanUrl(card.snapchat);
  const fbLink = cleanUrl(card.facebook);
  const ttLink = cleanUrl(card.tiktok);
  const webLink = cleanUrl(card.website);
  const reviewsLink = cleanUrl(card.google_reviews);

  const links = [
    waLink
      ? {
          key: 'whatsapp' as SocialKey,
          label: 'WhatsApp',
          sublabel: card.whatsapp || 'Direct message',
          href: waLink,
          featured: true,
        }
      : null,
    igLink
      ? {
          key: 'instagram' as SocialKey,
          label: 'Instagram',
          sublabel: 'Social profile',
          href: igLink,
          featured: false,
        }
      : null,
    snapLink
      ? {
          key: 'snapchat' as SocialKey,
          label: 'Snapchat',
          sublabel: 'Quick add',
          href: snapLink,
          featured: false,
        }
      : null,
    fbLink
      ? {
          key: 'facebook' as SocialKey,
          label: 'Facebook',
          sublabel: 'Official page',
          href: fbLink,
          featured: false,
        }
      : null,
    ttLink
      ? {
          key: 'tiktok' as SocialKey,
          label: 'TikTok',
          sublabel: 'Short videos',
          href: ttLink,
          featured: false,
        }
      : null,
    webLink
      ? {
          key: 'website' as SocialKey,
          label: 'Website',
          sublabel: 'Explore more',
          href: webLink,
          featured: false,
        }
      : null,
    reviewsLink
      ? {
          key: 'google_reviews' as SocialKey,
          label: 'Google Reviews',
          sublabel: 'Rate & review',
          href: reviewsLink,
          featured: false,
        }
      : null,
  ].filter(Boolean) as {
    key: SocialKey;
    label: string;
    sublabel: string;
    href: string;
    featured: boolean;
  }[];

  const initials = String(displayName)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <main
      dir="ltr"
      style={{
        minHeight: '100vh',
        backgroundColor: bgColor,
        backgroundImage: `
          radial-gradient(ellipse 80% 45% at 50% -10%, ${primaryColor}36, transparent 70%),
          linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 100%)
        `,
        color: '#F6F6F8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <article
        style={{
          width: '100%',
          maxWidth: '420px',
          borderRadius: '32px',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, rgba(26,26,32,0.88) 0%, rgba(15,15,19,0.95) 100%)',
          border: '1px solid rgba(255,255,255,0.09)',
          boxShadow: `0 30px 90px rgba(0,0,0,0.65), 0 0 0 1px ${primaryColor}1A inset`,
          backdropFilter: 'blur(20px)',
        }}
      >
        <div
          style={{
            height: '4px',
            width: '100%',
            background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)`,
          }}
        />

        <div style={{ padding: '28px 24px 26px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.22em',
                color: primaryColor,
                textTransform: 'uppercase',
              }}
            >
              TAP&amp;GO
            </span>
            <span
              style={{
                fontSize: '11px',
                color: 'rgba(246,246,248,0.45)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Digital Card
            </span>
          </div>

          <header
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '92px',
                height: '92px',
                borderRadius: '28px',
                padding: '3px',
                background: `linear-gradient(145deg, ${primaryColor}, rgba(255,255,255,0.18))`,
                boxShadow: `0 18px 40px ${primaryColor}2E`,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '25px',
                  backgroundColor: '#141418',
                  color: primaryColor,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '30px',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                }}
              >
                {initials || 'TG'}
              </div>
            </div>

            <div style={{ maxWidth: '340px' }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: '26px',
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                }}
              >
                {displayName}
              </h1>
              {card.role_title && (
                <p
                  style={{
                    margin: '6px 0 0',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: primaryColor,
                    letterSpacing: '0.02em',
                  }}
                >
                  {card.role_title}
                </p>
              )}
              {card.bio && (
                <p
                  style={{
                    margin: '8px 0 0',
                    fontSize: '13px',
                    lineHeight: 1.65,
                    color: 'rgba(246,246,248,0.68)',
                  }}
                >
                  {card.bio}
                </p>
              )}
            </div>
          </header>

          <CardActions
            fullName={displayName}
            slug={card.slug}
            phone={phoneInternational ? `+${phoneInternational}` : card.whatsapp || ''}
            website={webLink || igLink || ''}
            accentColor={primaryColor}
          />

          <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.07)' }} />

          <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {links.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '13px 15px',
                  borderRadius: '18px',
                  textDecoration: 'none',
                  background: item.featured
                    ? `linear-gradient(135deg, ${primaryColor}, ${primaryColor}CC)`
                    : 'rgba(255,255,255,0.035)',
                  color: item.featured ? '#101014' : '#F6F6F8',
                  border: item.featured ? 'none' : '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '13px' }}>
                  <span
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '11px',
                      backgroundColor: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={ICON_PATHS[item.key]}
                      alt={item.label}
                      width={22}
                      height={22}
                      style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                    />
                  </span>

                  <span style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                    <span style={{ fontSize: '14.5px', fontWeight: 700, lineHeight: 1.2 }}>
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontSize: '11.5px',
                        marginTop: '2px',
                        opacity: item.featured ? 0.78 : 0.58,
                      }}
                    >
                      {item.sublabel}
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  style={{
                    fontSize: '15px',
                    fontWeight: 700,
                    opacity: item.featured ? 0.9 : 0.55,
                  }}
                >
                  ↗
                </span>
              </a>
            ))}
          </section>

          <footer
            style={{
              paddingTop: '4px',
              textAlign: 'center',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: 'rgba(246,246,248,0.35)',
              textTransform: 'uppercase',
            }}
          >
            TAP&amp;GO
          </footer>
        </div>
      </article>
    </main>
  );
}
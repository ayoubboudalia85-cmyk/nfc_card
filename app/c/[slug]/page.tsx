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
  google_reviews: '/icons/google_reviews.png',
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
  const bgColor = card.bg_color || '#121215';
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
          label: 'واتساب',
          sublabel: card.whatsapp || '',
          href: waLink,
          featured: true,
        }
      : null,
    igLink
      ? {
          key: 'instagram' as SocialKey,
          label: 'إنستغرام',
          sublabel: 'ملف الحساب',
          href: igLink,
          featured: false,
        }
      : null,
    snapLink
      ? {
          key: 'snapchat' as SocialKey,
          label: 'سناب شات',
          sublabel: 'إضافة مباشرة',
          href: snapLink,
          featured: false,
        }
      : null,
    fbLink
      ? {
          key: 'facebook' as SocialKey,
          label: 'فيسبوك',
          sublabel: 'الصفحة الرسمية',
          href: fbLink,
          featured: false,
        }
      : null,
    ttLink
      ? {
          key: 'tiktok' as SocialKey,
          label: 'تيك توك',
          sublabel: 'الفيديوهات',
          href: ttLink,
          featured: false,
        }
      : null,
    webLink
      ? {
          key: 'website' as SocialKey,
          label: 'الموقع الإلكتروني',
          sublabel: 'زيارة الموقع',
          href: webLink,
          featured: false,
        }
      : null,
    reviewsLink
      ? {
          key: 'google_reviews' as SocialKey,
          label: 'تقييمات جوجل',
          sublabel: 'اترك تقييماً',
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
      dir="rtl"
      style={{
        minHeight: '100vh',
        background: `linear-gradient(180deg, ${primaryColor}22 0%, ${bgColor} 38%, ${bgColor} 100%)`,
        color: '#F5F5F7',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '28px 16px 40px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '410px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              padding: '6px 14px',
              borderRadius: '999px',
              color: primaryColor,
              backgroundColor: 'rgba(255,255,255,0.05)',
              border: `1px solid ${primaryColor}40`,
            }}
          >
            TAP&amp;GO
          </span>
        </div>

        <header
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '28px',
              background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}B8)`,
              color: '#121215',
              display: 'grid',
              placeItems: 'center',
              fontSize: '30px',
              fontWeight: 900,
              boxShadow: `0 16px 36px ${primaryColor}33`,
            }}
          >
            {initials || 'TG'}
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800 }}>{displayName}</h1>
            {card.role_title && (
              <p
                style={{
                  margin: '6px 0 0',
                  color: primaryColor,
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {card.role_title}
              </p>
            )}
            {card.bio && (
              <p
                style={{
                  margin: '8px 0 0',
                  color: 'rgba(245,245,247,0.72)',
                  fontSize: '14px',
                  lineHeight: 1.6,
                }}
              >
                {card.bio}
              </p>
            )}
          </div>

          {links.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '10px',
                marginTop: '4px',
              }}
            >
              {links.map((item) => (
                <a
                  key={`quick-${item.key}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'grid',
                    placeItems: 'center',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    src={ICON_PATHS[item.key]}
                    alt={item.label}
                    width={22}
                    height={22}
                    style={{
                      width: '22px',
                      height: '22px',
                      objectFit: 'contain',
                      borderRadius: '6px',
                      backgroundColor: '#FFFFFF',
                      padding: '2px',
                    }}
                  />
                </a>
              ))}
            </div>
          )}
        </header>

        <CardActions
          fullName={displayName}
          slug={card.slug}
          phone={phoneInternational ? `+${phoneInternational}` : card.whatsapp || ''}
          website={webLink || igLink || ''}
          accentColor={primaryColor}
        />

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
                padding: '14px 16px',
                borderRadius: '18px',
                textDecoration: 'none',
                backgroundColor: item.featured ? primaryColor : 'rgba(255,255,255,0.05)',
                color: item.featured ? '#121215' : '#F5F5F7',
                border: item.featured ? 'none' : '1px solid rgba(255,255,255,0.09)',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={ICON_PATHS[item.key]}
                  alt={item.label}
                  width={26}
                  height={26}
                  style={{
                    width: '26px',
                    height: '26px',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    backgroundColor: '#FFFFFF',
                    padding: '3px',
                  }}
                />
                <span style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
                  <span style={{ fontWeight: 700, fontSize: '15px', lineHeight: 1.2 }}>
                    {item.label}
                  </span>
                  {item.sublabel && (
                    <span
                      style={{
                        fontSize: '12px',
                        opacity: item.featured ? 0.8 : 0.65,
                        marginTop: '2px',
                      }}
                    >
                      {item.sublabel}
                    </span>
                  )}
                </span>
              </span>
              <span aria-hidden="true" style={{ fontSize: '16px', fontWeight: 700 }}>
                →
              </span>
            </a>
          ))}
        </section>

        <footer
          style={{
            marginTop: '6px',
            textAlign: 'center',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: 'rgba(245,245,247,0.45)',
          }}
        >
          TAP&amp;GO
        </footer>
      </div>
    </main>
  );
}
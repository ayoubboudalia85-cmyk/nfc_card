import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import ShareButton from "@/components/ShareButton";
import QRCode from "@/components/QRCode";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

type NfcCard = {
  id?: string;
  slug: string;
  full_name: string;
  phone?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  snapchat?: string | null;
  tiktok?: string | null;
  facebook?: string | null;
  website?: string | null;
  google?: string | null;
  google_reviews?: string | null;
  status?: string | null;
  primary_color?: string | null;
  bg_color?: string | null;
};

function normalizeUrl(value?: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function buildVCard(card: NfcCard): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${card.full_name}`,
    card.phone ? `TEL;TYPE=CELL:${card.phone}` : null,
    card.website ? `URL:${normalizeUrl(card.website) ?? card.website}` : null,
    "END:VCARD",
  ].filter(Boolean);
  return lines.join("\r\n");
}

function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Missing Supabase environment variables");
  }
  return createClient(url, key);
}

export default async function CardPage({ params }: Props) {
  const { slug } = await params;
  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase
    .from("nfc_cards")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    notFound();
  }

  await supabase.rpc("increment_card_views", { target_slug: slug });

  const card = data as NfcCard;

  const bgColor = card.bg_color || "#09090b";
  const primaryColor = card.primary_color || "#E18DA4";

  const links = [
    {
      key: "instagram",
      label: "Instagram",
      href: normalizeUrl(card.instagram),
      icon: "/icons/instagram.png",
    },
    {
      key: "snapchat",
      label: "Snapchat",
      href: normalizeUrl(card.snapchat),
      icon: "/icons/snapchat.png",
    },
    {
      key: "tiktok",
      label: "TikTok",
      href: normalizeUrl(card.tiktok),
      icon: "/icons/tiktok.png",
    },
    {
      key: "facebook",
      label: "Facebook",
      href: normalizeUrl(card.facebook),
      icon: "/icons/facebook.png",
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: card.whatsapp
        ? /^https?:\/\//i.test(card.whatsapp.trim())
          ? card.whatsapp.trim()
          : `https://wa.me/${card.whatsapp.replace(/\D/g, "")}`
        : null,
      icon: "/icons/whatsapp.png",
    },
    {
      key: "website",
      label: "الموقع الإلكتروني",
      href: normalizeUrl(card.website),
      icon: "/icons/website.png",
    },
    {
      key: "google",
      label: "Google Maps",
      href: normalizeUrl(card.google),
      icon: "/icons/google.png",
    },
    {
      key: "google_reviews",
      label: "Google Reviews",
      href: normalizeUrl(card.google_reviews),
      icon: "/icons/google.png",
    },
  ].filter(
    (item): item is { key: string; label: string; href: string; icon: string } =>
      Boolean(item.href)
  );

  const vcardDataUrl = `data:text/vcard;charset=utf-8,${encodeURIComponent(
    buildVCard(card)
  )}`;

  const shareUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? `${process.env.NEXT_PUBLIC_SITE_URL}/c/${slug}`
    : `http://localhost:3000/c/${slug}`;

  return (
    <main
      dir="rtl"
      className="min-h-screen text-white px-4 py-10"
      style={{ backgroundColor: bgColor }}
    >
      <div 
        className="mx-auto w-full max-w-md rounded-3xl border p-6 shadow-xl transition-colors duration-300"
        style={{ 
          backgroundColor: "#18181b", 
          borderColor: primaryColor 
        }}
      >
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-neutral-400">
            Tap&Go
          </p>
          <h1 className="mt-1 text-2xl font-bold">{card.full_name}</h1>
          {card.phone && (
            <a
              href={`tel:${card.phone}`}
              className="mt-2 inline-block text-sm font-semibold hover:underline"
              style={{ color: primaryColor }}
            >
              {card.phone}
            </a>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {links.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border bg-neutral-950 px-4 py-3 font-medium transition hover:border-neutral-400"
              style={{ borderColor: `${primaryColor}50` }}
            >
              <img
                src={item.icon}
                alt={item.label}
                className="h-7 w-7 shrink-0 rounded-md object-contain"
              />
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {card.phone && (
            <a
              href={vcardDataUrl}
              download={`${card.slug}.vcf`}
              className="block w-full rounded-xl px-4 py-3 text-center font-semibold text-neutral-950 transition hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              حفظ الرقم (vCard)
            </a>
          )}

          <ShareButton title={card.full_name} url={shareUrl} />

          <QRCode url={shareUrl} title={card.full_name} />
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-neutral-400 hover:underline">
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </main>
  );
}
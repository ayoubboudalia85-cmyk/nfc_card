'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';

const PRODUCTION_URL = 'https://tap-and-go-seven.vercel.app';

export default function DigitalCardPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  const content = {
    ar: {
      name: 'أيوب بودالية',
      title: 'Digital Identity & NFC Card',
      bio: 'بطاقة أعمال ذكية متصلة، تتيح لك مشاركة معلوماتك بلمسة واحدة.',
      whatsapp: 'تواصل عبر واتساب',
      call: 'اتصال مباشر',
      share: 'مشاركة البطاقة',
      showQr: 'إظهار QR Code',
      hideQr: 'إخفاء QR Code',
      copy: 'نسخ الرابط',
      copied: 'تم النسخ!',
      switchLang: 'English / العربية',
      scanText: 'امسح الكود ضوئياً لفتح البطاقة',
    },
    en: {
      name: 'Ayoub Boudalia',
      title: 'Digital Identity & NFC Card',
      bio: 'A smart connected business card allowing you to share your info with one tap.',
      whatsapp: 'Contact via WhatsApp',
      call: 'Direct Call',
      share: 'Share Card',
      showQr: 'Show QR Code',
      hideQr: 'Hide QR Code',
      copy: 'Copy Link',
      copied: 'Copied!',
      switchLang: 'العربية / EN',
      scanText: 'Scan the code to open the card',
    },
  };

  const t = content[lang];

  // رابط المشاركة والـ QR ثابت على دومين الإنتاج حتى لا يظهر localhost
  const shareUrl =
    typeof window !== 'undefined' && !window.location.hostname.includes('localhost')
      ? window.location.href
      : `${PRODUCTION_URL}${slug ? `/c/${slug}` : ''}`;

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: t.name,
          text: t.bio,
          url: shareUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex min-h-screen items-center justify-center bg-neutral-950 p-6 text-white">
      <div className="relative w-full max-w-sm rounded-[2rem] border border-neutral-800 bg-neutral-900/90 p-8 shadow-2xl backdrop-blur-xl text-center">
        
        {/* شريط الأدوات العلوي: تبديل اللغة والمشاركة */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="rounded-full border border-neutral-700 bg-neutral-800/60 px-3 py-1 text-xs font-medium text-neutral-300 hover:bg-neutral-800 transition"
          >
            {t.switchLang}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-800/60 px-3 py-1 text-xs font-medium text-neutral-300 hover:bg-neutral-800 transition"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            <span>{t.share}</span>
          </button>
        </div>

        {/* الدائرة الملونة */}
        <div className="mx-auto my-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-red-500 p-0.5 shadow-lg shadow-orange-500/20">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-neutral-950 text-4xl font-bold text-white">
            A
          </div>
        </div>

        {/* الاسم والمسمى الوظيفي */}
        <h1 className="text-3xl font-bold tracking-tight text-white">
          {t.name}
        </h1>
        <p className="mt-1 text-sm font-medium text-amber-500">
          {t.title}
        </p>

        {/* نبذة مختصرة */}
        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          {t.bio}
        </p>

        {/* أزرار التواصل */}
        <div className="mt-7 space-y-3">
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 font-bold text-white shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-500"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>{t.whatsapp}</span>
          </a>

          <a
            href="tel:+213000000000"
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-neutral-700 bg-neutral-800/80 px-5 py-4 font-semibold text-neutral-200 transition hover:bg-neutral-800"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{t.call}</span>
          </a>
        </div>

        {/* زر إظهار QR Code ونسخ الرابط */}
        <div className="mt-6 flex flex-col gap-2">
          <button
            onClick={() => setShowQr(!showQr)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800/40 py-2.5 px-4 text-xs font-medium text-neutral-300 hover:bg-neutral-800 transition"
          >
            <svg className="h-4 w-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>{showQr ? t.hideQr : t.showQr}</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-xl py-2 px-4 text-xs font-medium text-neutral-400 hover:text-white transition"
          >
            {copied ? (
              <>
                <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-emerald-400">{t.copied}</span>
              </>
            ) : (
              <>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>{t.copy}</span>
              </>
            )}
          </button>
        </div>

        {/* قسم QR Code التفاعلي */}
        {showQr && (
          <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6 flex flex-col items-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-xl bg-white p-3 shadow-inner">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shareUrl)}`}
                alt="QR Code"
                className="h-full w-full"
              />
            </div>
            <p className="mt-3 text-xs text-neutral-400">{t.scanText}</p>
          </div>
        )}

        {/* تذييل البطاقة */}
        <div className="mt-8 pt-6 border-t border-neutral-800 text-xs text-neutral-500">
          Powered by NFC • Tap & Go
        </div>
      </div>
    </div>
  );
}
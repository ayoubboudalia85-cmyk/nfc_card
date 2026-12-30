'use client';

import { useEffect, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

interface CardActionsProps {
  fullName: string;
  slug: string;
  phone: string;
  website: string;
  accentColor: string;
}

export default function CardActions({
  fullName,
  slug,
  phone,
  website,
  accentColor,
}: CardActionsProps) {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [cardUrl, setCardUrl] = useState('');
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCardUrl(window.location.href);
    }
  }, []);

  const handleSaveVCard = () => {
    const profileUrl = cardUrl || (typeof window !== 'undefined' ? window.location.href : '');
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${fullName}`,
      `N:${fullName};;;;`,
      phone ? `TEL;TYPE=CELL:${phone}` : '',
      website ? `URL:${website}` : '',
      profileUrl ? `NOTE:Digital Card (${slug}) - ${profileUrl}` : '',
      'END:VCARD',
    ].filter(Boolean);

    const blob = new Blob([lines.join('\n')], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug || 'contact'}.vcf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyLink = async () => {
    const targetUrl = cardUrl || (typeof window !== 'undefined' ? window.location.href : '');
    if (!targetUrl) return;
    await navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = () => {
    const canvas = qrWrapperRef.current?.querySelector('canvas');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `tap-and-go-${slug || 'qr'}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          type="button"
          onClick={handleSaveVCard}
          style={{
            padding: '13px 14px',
            borderRadius: '16px',
            border: 'none',
            backgroundColor: 'rgba(255,255,255,0.1)',
            color: '#F5F5F7',
            fontWeight: 700,
            fontSize: '14px',
            cursor: 'pointer',
            boxShadow: `inset 0 0 0 1px ${accentColor}88`,
          }}
        >
          حفظ جهة الاتصال
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          style={{
            padding: '13px 14px',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.12)',
            backgroundColor: 'rgba(255,255,255,0.04)',
            color: '#F5F5F7',
            fontWeight: 700,
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          {copied ? 'تم النسخ ✓' : 'نسخ الرابط'}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setShowQr((prev) => !prev)}
        style={{
          width: '100%',
          padding: '12px 14px',
          borderRadius: '16px',
          border: `1px solid ${accentColor}55`,
          backgroundColor: showQr ? `${accentColor}1F` : 'rgba(255,255,255,0.04)',
          color: '#F5F5F7',
          fontWeight: 700,
          fontSize: '14px',
          cursor: 'pointer',
        }}
      >
        {showQr ? 'إخفاء رمز QR' : 'إظهار رمز QR'}
      </button>

      {showQr && cardUrl && (
        <div
          style={{
            marginTop: '2px',
            padding: '20px 16px',
            borderRadius: '20px',
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            ref={qrWrapperRef}
            style={{
              backgroundColor: '#FFFFFF',
              padding: '14px',
              borderRadius: '18px',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <QRCodeCanvas
              value={cardUrl}
              size={172}
              bgColor="#FFFFFF"
              fgColor="#121215"
              level="H"
            />
          </div>

          <span
            style={{
              fontSize: '12px',
              color: 'rgba(245,245,247,0.68)',
              wordBreak: 'break-all',
              textAlign: 'center',
            }}
          >
            {cardUrl}
          </span>

          <button
            type="button"
            onClick={handleDownloadQr}
            style={{
              padding: '9px 16px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: accentColor,
              color: '#121215',
              fontWeight: 800,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            تحميل QR (PNG)
          </button>
        </div>
      )}
    </div>
  );
}
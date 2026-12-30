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

function sanitizeVCardValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/;/g, '\\;').trim();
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
    const safeName = sanitizeVCardValue(fullName || slug || 'Contact');
    const safePhone = sanitizeVCardValue(phone || '');
    const safeWebsite = sanitizeVCardValue(website || '');
    const safeNote = sanitizeVCardValue(
      profileUrl ? `Digital Card (${slug}) - ${profileUrl}` : ''
    );

    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${safeName}`,
      `N:${safeName};;;;`,
      safePhone ? `TEL;TYPE=CELL:${safePhone}` : '',
      safeWebsite ? `URL:${safeWebsite}` : '',
      safeNote ? `NOTE:${safeNote}` : '',
      'END:VCARD',
    ].filter(Boolean);

    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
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

    try {
      await navigator.clipboard.writeText(targetUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = targetUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }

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
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
        <button
          type="button"
          onClick={handleSaveVCard}
          style={{
            padding: '12px 10px',
            borderRadius: '14px',
            border: `1px solid ${accentColor}66`,
            backgroundColor: `${accentColor}1A`,
            color: '#F6F6F8',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer',
          }}
        >
          Save Contact
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          style={{
            padding: '12px 10px',
            borderRadius: '14px',
            border: '1px solid rgba(255,255,255,0.1)',
            backgroundColor: 'rgba(255,255,255,0.04)',
            color: '#F6F6F8',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer',
          }}
        >
          {copied ? 'Copied ✓' : 'Copy Link'}
        </button>

        <button
          type="button"
          onClick={() => setShowQr((prev) => !prev)}
          style={{
            padding: '12px 10px',
            borderRadius: '14px',
            border: `1px solid ${showQr ? accentColor : 'rgba(255,255,255,0.1)'}`,
            backgroundColor: showQr ? `${accentColor}26` : 'rgba(255,255,255,0.04)',
            color: showQr ? accentColor : '#F6F6F8',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer',
          }}
        >
          {showQr ? 'Hide QR' : 'QR Code'}
        </button>
      </div>

      {showQr && cardUrl && (
        <div
          style={{
            marginTop: '4px',
            padding: '20px 16px',
            borderRadius: '20px',
            backgroundColor: 'rgba(255,255,255,0.035)',
            border: '1px solid rgba(255,255,255,0.09)',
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
              padding: '12px',
              borderRadius: '16px',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <QRCodeCanvas
              value={cardUrl}
              size={168}
              bgColor="#FFFFFF"
              fgColor="#101014"
              level="H"
            />
          </div>

          <span
            style={{
              fontSize: '11.5px',
              color: 'rgba(246,246,248,0.62)',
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
              padding: '9px 18px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: accentColor,
              color: '#101014',
              fontWeight: 800,
              fontSize: '12.5px',
              cursor: 'pointer',
            }}
          >
            Download QR (PNG)
          </button>
        </div>
      )}
    </div>
  );
}
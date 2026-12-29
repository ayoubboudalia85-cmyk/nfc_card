"use client";

import React, { useState } from "react";

export default function QRCode({ url, title }: { url: string; title: string }) {
  const [showQr, setShowQr] = useState(false);
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={() => setShowQr(!showQr)}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-95"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2a2 2 0 002-2v-6a2 2 0 00-2-2H4a2 2 0 00-2 2v6a2 2 0 002 2h2m4-10h4M4 12h4m10 8H6a2 2 0 01-2-2V10a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2z" />
        </svg>
        <span>{showQr ? "إخفاء رمز QR" : "عرض رمز QR"}</span>
      </button>

      {showQr && (
        <div className="mt-2 flex flex-col items-center rounded-2xl border border-neutral-800 bg-white p-4 shadow-xl">
          <img
            src={qrImageUrl}
            alt={`QR Code for ${title}`}
            className="h-48 w-48 object-contain"
          />
          <p className="mt-2 text-xs text-neutral-600">
            امسح الرمز لزيارة البطاقة
          </p>
        </div>
      )}
    </div>
  );
}
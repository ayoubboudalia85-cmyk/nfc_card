"use client";

import React from "react";

export default function ShareButton({ title, url }: { title: string; url: string }) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (err) {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("تم نسخ الرابط!");
      } catch (err) {
        console.error("Failed to copy", err);
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-95"
    >
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8.684 13.342C8.887 12.938 9 12.482 9 12c0-.482-.113-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6.632l6.632-6.316m0 0a3 3 0 105.367 2.013 3 3 0 00-5.367-2.013zm0 0h.01"
        />
      </svg>
      <span>مشاركة البطاقة</span>
    </button>
  );
}

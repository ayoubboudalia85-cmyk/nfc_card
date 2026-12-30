'use client';

import React from 'react';

export default function DigitalCardPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950 p-6 text-white">
      <div className="w-full max-w-sm rounded-[2rem] border border-neutral-800 bg-neutral-900 p-8 shadow-2xl text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 text-3xl font-bold text-neutral-950">
          A
        </div>
        <h1 className="text-2xl font-bold text-white">Ayoub Boudalia</h1>
        <p className="mt-1 text-sm font-medium text-amber-500">
          بطاقتي الرقمية • Tap & Go
        </p>
        <p className="mt-4 text-sm text-neutral-400">
          مرحباً بك في بطاقتي الرقمية الذكية.
        </p>
        <div className="mt-6">

          <a
            href="https://wa.me/"
            className="block w-full rounded-xl bg-amber-500 py-3.5 px-4 font-bold text-neutral-950 transition hover:bg-amber-400"

          >
            تواصل عبر واتساب
          </a>
        </div>
      </div>
    </div>
  );
}
'use client';

import React from 'react';

export default function HomePage() {
  const cardData = {
    name: 'Ayoub Boudalia',
    role: 'بطاقتي الرقمية • Tap & Go',
    phone: '',
    bio: 'مرحباً بك في بطاقتي الرقمية الذكية.',
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm bg-neutral-900 border border-neutral-800 rounded-3xl p-6 shadow-2xl text-center space-y-4">
        {/* الدائرة الخاصة بالاسم */}
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-3xl font-bold text-neutral-950">
          {cardData.name.charAt(0)}
        </div>
        
        <div>
          <h1 className="text-2xl font-bold">{cardData.name}</h1>
          <p className="text-amber-500 text-sm font-medium">{cardData.role}</p>
        </div>

        <p className="text-neutral-400 text-sm">{cardData.bio}</p>

        <div className="pt-4 space-y-3">
          <a
            href="https://wa.me/"
            className="block w-full py-3 px-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-xl transition"
          >
            تواصل عبر واتساب
          </a>
        </div>
      </div>
    </div>
  );
}
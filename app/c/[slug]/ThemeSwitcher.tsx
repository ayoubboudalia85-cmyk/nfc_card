'use client';

import { useEffect, useState } from 'react';

export type ThemePreset = {
  id: string;
  name: string;
  primary: string;
  bg: string;
  accent: string;
  surface: string;
};

export const NANO_THEME_PRESETS: ThemePreset[] = [
  {
    id: 'lime',
    name: 'Lime Texture',
    primary: '#B5CC2E',
    bg: '#162409',
    accent: '#D9EC5A',
    surface: '#1F330E',
  },
  {
    id: 'aqua',
    name: 'Aqua Mosaic',
    primary: '#1FA2E0',
    bg: '#082030',
    accent: '#63D2FF',
    surface: '#0E3147',
  },
  {
    id: 'iris',
    name: 'Iris Prism',
    primary: '#A88BFA',
    bg: '#191333',
    accent: '#D8C7FF',
    surface: '#241C47',
  },
  {
    id: 'ember',
    name: 'Sunset Ember',
    primary: '#F36B38',
    bg: '#2A1109',
    accent: '#FF9E5E',
    surface: '#3B180E',
  },
  {
    id: 'emerald',
    name: 'Emerald Glass',
    primary: '#36A14A',
    bg: '#0E2412',
    accent: '#74D680',
    surface: '#15341B',
  },
];

type Props = {
  slug: string;
  primaryColor: string;
  bgColor: string;
  onChangeTheme: (preset: ThemePreset) => void;
};

export default function ThemeSwitcher({
  slug,
  primaryColor,
  bgColor,
  onChangeTheme,
}: Props) {
  const [, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedId = window.localStorage.getItem(`theme-${slug}`);
    if (savedId) {
      const found = NANO_THEME_PRESETS.find((p) => p.id === savedId);
      if (found) onChangeTheme(found);
    }
  }, [slug, onChangeTheme]);

  function handleSelect(preset: ThemePreset) {
    onChangeTheme(preset);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(`theme-${slug}`, preset.id);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
      <span className="text-[11px] font-medium tracking-wider text-white/75">
        Choose a Theme
      </span>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        {NANO_THEME_PRESETS.map((preset) => {
          const isActive =
            preset.primary.toLowerCase() === primaryColor.toLowerCase() &&
            preset.bg.toLowerCase() === bgColor.toLowerCase();

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelect(preset)}
              title={preset.name}
              aria-label={preset.name}
              className={`h-9 w-9 rounded-full border transition-all duration-200 ${
                isActive
                  ? 'scale-110 border-white ring-2 ring-white/60'
                  : 'border-white/25 opacity-85 hover:scale-105 hover:opacity-100'
              }`}
              style={{
                background: `conic-gradient(from 140deg, ${preset.accent}, ${preset.primary}, ${preset.bg}, ${preset.accent})`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
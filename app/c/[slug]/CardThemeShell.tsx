'use client';

import { useMemo, useState } from 'react';
import CardActions from './CardActions';
import ThemeSwitcher, { NANO_THEME_PRESETS, type ThemePreset } from './ThemeSwitcher';

type LinkItem = {
  key: string;
  label: string;
  href: string;
  icon: string;
};

type CardThemeShellProps = {
  slug: string;
  displayName: string;
  subtitle: string;
  bio: string | null;
  avatarUrl: string | null;
  initial: string;
  phone: string;
  website: string;
  initialPrimaryColor: string;
  initialBgColor: string;
  links: LinkItem[];
};

export default function CardThemeShell({
  slug,
  displayName,
  subtitle,
  bio,
  avatarUrl,
  initial,
  phone,
  website,
  initialPrimaryColor,
  initialBgColor,
  links,
}: CardThemeShellProps) {
  const [primaryColor, setPrimaryColor] = useState(initialPrimaryColor);
  const [bgColor, setBgColor] = useState(initialBgColor);
  const [surfaceColor, setSurfaceColor] = useState<string>(() => {
    const matched = NANO_THEME_PRESETS.find(
      (p) => p.bg.toLowerCase() === initialBgColor.toLowerCase()
    );
    return matched?.surface ?? '#121914';
  });

  const glowStyle = useMemo(
    () => ({
      backgroundColor: bgColor,
      backgroundImage: `radial-gradient(circle at 50% 0%, ${primaryColor}38, transparent 55%), linear-gradient(180deg, ${bgColor} 0%, #070b08 100%)`,
    }),
    [bgColor, primaryColor]
  );

  function handleThemeChange(preset: ThemePreset) {
    setPrimaryColor(preset.primary);
    setBgColor(preset.bg);
    setSurfaceColor(preset.surface);
  }

  return (
    <main
      className="flex min-h-screen w-full items-center justify-center px-4 py-10 text-[#F6F6F8] transition-colors duration-300"
      style={glowStyle}
    >
      <article
        className="w-full max-w-md rounded-[30px] border p-7 shadow-2xl backdrop-blur-md transition-all duration-300"
        style={{
          backgroundColor: `${surfaceColor}E6`,
          borderColor: `${primaryColor}66`,
          boxShadow: `0 24px 60px rgba(0,0,0,0.55), inset 0 0 0 1px ${primaryColor}22`,
        }}
      >
        <header className="flex flex-col items-center text-center">
          <div
            className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border-2 bg-black/40 shadow-lg"
            style={{
              borderColor: primaryColor,
              boxShadow: `0 0 28px ${primaryColor}38`,
            }}
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName}
                className="h-full w-full scale-110 object-cover"
              />
            ) : (
              <span
                className="text-4xl font-semibold tracking-wide"
                style={{ color: primaryColor }}
              >
                {initial}
              </span>
            )}
          </div>

          <h1 className="mt-5 text-2xl font-semibold tracking-wide text-[#F6F6F8]">
            {displayName}
          </h1>

          {subtitle ? (
            <p
              className="mt-1.5 text-xs font-medium uppercase tracking-[0.2em]"
              style={{ color: primaryColor }}
            >
              {subtitle}
            </p>
          ) : null}

          {bio ? (
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#F6F6F8]/75">
              {bio}
            </p>
          ) : null}
        </header>

        <section className="mt-6">
          <CardActions
            slug={slug}
            fullName={displayName}
            phone={phone}
            website={website}
            accentColor={primaryColor}
          />
        </section>

        <section className="mt-4">
          <ThemeSwitcher
            slug={slug}
            primaryColor={primaryColor}
            bgColor={bgColor}
            onChangeTheme={handleThemeChange}
          />
        </section>

        {links.length > 0 ? (
          <section className="mt-6 flex flex-col gap-3" aria-label="Social and contact links">
            {links.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.key === 'email' || item.key === 'phone' ? undefined : '_blank'}
                rel={item.key === 'email' || item.key === 'phone' ? undefined : 'noopener noreferrer'}
                className="group flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'rgba(10, 16, 12, 0.55)',
                  borderColor: `${primaryColor}45`,
                  boxShadow: `inset 0 -10px 22px ${primaryColor}16`,
                }}
              >
                <span className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1.5 ${
                      item.key === 'tiktok' ? 'bg-white' : 'bg-black/45'
                    }`}
                  >
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="text-sm font-medium tracking-wide text-[#F6F6F8]">
                    {item.label}
                  </span>
                </span>

                <span
                  className="text-xs font-medium transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ color: primaryColor }}
                >
                  Open →
                </span>
              </a>
            ))}
          </section>
        ) : null}

        <footer className="mt-8 border-t border-white/10 pt-5 text-center">
          <p
            className="text-[11px] font-medium tracking-[0.28em]"
            style={{ color: 'rgba(246,246,248,0.42)', textTransform: 'uppercase' }}
          >
            TAP&GO
          </p>
        </footer>
      </article>
    </main>
  );
}
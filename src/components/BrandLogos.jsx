import React from 'react';

export function BrozzoLogo({ theme = 'dark', size = 'md' }) {
  const isLight = theme === 'light';
  const heightClass =
    size === 'sm'
      ? 'h-9 sm:h-11'
      : size === 'lg'
      ? 'h-14 sm:h-16'
      : 'h-11 sm:h-13';

  return (
    <div className="inline-flex items-center shrink-0 select-none">
      <img
        src={isLight ? '/images/brozzo-logo-light.png' : '/images/brozzo-logo-dark.png'}
        alt="BROZZO Men's Wear"
        className={`${heightClass} w-auto object-contain`}
      />
    </div>
  );
}

export function GenzerLogo({ theme = 'dark', size = 'md' }) {
  const isLight = theme === 'light';
  const heightClass =
    size === 'sm'
      ? 'h-9 sm:h-11'
      : size === 'lg'
      ? 'h-14 sm:h-16'
      : 'h-11 sm:h-13';

  return (
    <div
      className={`inline-flex items-center shrink-0 select-none ${
        isLight ? 'bg-[#0B0B0B] px-2.5 py-1 rounded-md' : ''
      }`}
    >
      <img
        src="/images/genzer-logo.png"
        alt="GENZER Clothing Brand"
        className={`${heightClass} w-auto object-contain`}
      />
    </div>
  );
}

export function BrandLogosPair({ theme = 'dark', size = 'md', onClick }) {
  const dividerColor = theme === 'dark' ? 'bg-white/30' : 'bg-black/25';

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-3.5 sm:gap-5 text-left focus:outline-none group shrink-0"
      aria-label="BROZZO Men's Wear and GENZER Clothing Brand Home"
    >
      <BrozzoLogo theme={theme} size={size} />
      <span className={`h-9 sm:h-10 w-[1px] ${dividerColor}`} aria-hidden="true" />
      <GenzerLogo theme={theme} size={size} />
    </button>
  );
}

import React from 'react';

/**
 * Tutarlı çizgi ikon seti — emoji yerine kullanılır.
 * Hepsi currentColor kullanır; boyut `size` prop'u ile ayarlanır.
 */
const base = (size, extra = {}) => ({
  width: size, height: size, viewBox: '0 0 24 24',
  fill: 'none', stroke: 'currentColor', strokeWidth: 1.7,
  strokeLinecap: 'round', strokeLinejoin: 'round', ...extra,
});

export const HomeIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>
);

export const BeadsIcon = ({ size = 20 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="4" r="1.6"/><circle cx="17.7" cy="6.3" r="1.6"/><circle cx="20" cy="12" r="1.6"/>
    <circle cx="17.7" cy="17.7" r="1.6"/><circle cx="6.3" cy="17.7" r="1.6"/><circle cx="4" cy="12" r="1.6"/>
    <circle cx="6.3" cy="6.3" r="1.6"/><path d="M12 19.4v2.8"/>
  </svg>
);

export const MosqueIcon = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M12 3c2.8 2 4.5 3.6 4.5 6H7.5C7.5 6.6 9.2 5 12 3Z"/>
    <path d="M5 21v-9M19 21v-9"/><path d="M5 12V9.5M19 12V9.5"/>
    <path d="M7.5 21v-4a4.5 4.5 0 0 1 9 0v4"/><path d="M3.5 21h17"/>
  </svg>
);

export const BookIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M12 6c-1.8-1.6-4.2-2-8-2v14c3.8 0 6.2.4 8 2 1.8-1.6 4.2-2 8-2V4c-3.8 0-6.2.4-8 2Z"/><path d="M12 6v14"/></svg>
);

export const SparkleIcon = ({ size = 20 }) => (
  <svg {...base(size, { fill: 'currentColor', stroke: 'none' })}>
    <path d="M12 2.5c.7 4.6 2.9 6.8 7.5 7.5-4.6.7-6.8 2.9-7.5 7.5-.7-4.6-2.9-6.8-7.5-7.5 4.6-.7 6.8-2.9 7.5-7.5Z"/>
  </svg>
);

export const MoonIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M20 13.2A8.2 8.2 0 1 1 10.8 4 6.6 6.6 0 0 0 20 13.2Z"/></svg>
);

export const GearIcon = ({ size = 20 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="3.2"/>
    <path d="M19.2 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7.3 7.3 0 0 0-2-1.2L14.4 3h-4l-.4 2.5a7.3 7.3 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5a7 7 0 0 0 0 2.5l-2 1.5 2 3.4 2.3-1a7.3 7.3 0 0 0 2 1.2l.4 2.5h4l.4-2.5a7.3 7.3 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.06-.4.1-.8.1-1.2Z"/>
  </svg>
);

export const SunIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
);

export const SunriseIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4 18h16"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 6V3M5.2 9.2 3.8 7.8M18.8 9.2l1.4-1.4"/><path d="m9.5 3.8 2.5-2 2.5 2" transform="translate(0,1.5)"/></svg>
);

export const SunLowIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="12" cy="14" r="4"/><path d="M12 5.5v2M4.9 7.9l1.4 1.4M17.7 9.3l1.4-1.4M3 14h2M19 14h2"/></svg>
);

export const SunsetIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4 18h16"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 3v4M9.5 5.5 12 8l2.5-2.5"/></svg>
);

export const NightIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M18 12.8A6.8 6.8 0 1 1 10.2 5 5.4 5.4 0 0 0 18 12.8Z"/><path d="M19 4.5v3M17.5 6h3"/></svg>
);

export const VolumeOnIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>
);

export const VolumeOffIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z"/><path d="m15.5 9.5 5 5M20.5 9.5l-5 5"/></svg>
);

export const VibrateIcon = ({ size = 20 }) => (
  <svg {...base(size)}><rect x="9" y="5" width="6" height="14" rx="1.5"/><path d="M5.5 8.5v7M2.8 10v4M18.5 8.5v7M21.2 10v4"/></svg>
);

export const FlameIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M12 21c3.9 0 6.5-2.4 6.5-6 0-2.5-1.3-4.6-2.8-6.2-.4 1-1 1.8-1.9 2.3C13.4 8.8 13 5.5 10 3c.3 2.5-.7 4-2.1 5.6C6.5 10.2 5.5 12 5.5 15c0 3.6 2.6 6 6.5 6Z"/><path d="M12 21c-1.7 0-2.8-1.1-2.8-2.7 0-1.2.7-2 1.4-2.8.5-.6 1-1.2 1.2-2 .8 1 2.9 2.2 2.9 4.8 0 1.6-1 2.7-2.7 2.7Z"/></svg>
);

export const SearchIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/></svg>
);

export const PinIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M12 21s6.5-5.7 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.3 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.3"/></svg>
);

export const GpsIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/></svg>
);

export const CompassIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>
);

export const PaletteIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2.2-.9 2.2-2 0-.9-.5-1.3-.5-2 0-1 .8-1.8 2-1.8h1.8A3.5 3.5 0 0 0 21 12a9 9 0 0 0-9-9Z"/><circle cx="7.8" cy="10.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="16.2" cy="10.2" r="1.1" fill="currentColor" stroke="none"/></svg>
);

export const ChartIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4 20V4"/><path d="M4 20h16"/><path d="M8.5 16v-5M13 16V7.5M17.5 16v-3"/></svg>
);

export const NoAdsIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg>
);

export const CloudIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.6 4.2 4.2 0 0 1 16.8 18H7Z"/></svg>
);

export const BellIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M18 15.5H6c1-1.2 1.5-2 1.5-5a4.5 4.5 0 0 1 9 0c0 3 .5 3.8 1.5 5Z"/><path d="M10.3 18.5a1.8 1.8 0 0 0 3.4 0"/></svg>
);

export const CheckIcon = ({ size = 20 }) => (
  <svg {...base(size, { strokeWidth: 2.2 })}><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
);

export const ChevronRightIcon = ({ size = 16 }) => (
  <svg {...base(size, { strokeWidth: 2 })}><path d="m9 6 6 6-6 6"/></svg>
);

export const ChevronDownIcon = ({ size = 16 }) => (
  <svg {...base(size, { strokeWidth: 2 })}><path d="m6 9 6 6 6-6"/></svg>
);

export const ChevronUpIcon = ({ size = 16 }) => (
  <svg {...base(size, { strokeWidth: 2 })}><path d="m6 15 6-6 6 6"/></svg>
);

export const LockIcon = ({ size = 20 }) => (
  <svg {...base(size)}><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>
);

export const KeyIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="8" cy="15.5" r="4"/><path d="m11 12.5 8.5-8.5"/><path d="M16.5 7.5 19 10M14 10l1.8 1.8"/></svg>
);

export const UserIcon = ({ size = 20 }) => (
  <svg {...base(size)}><circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
);

export const TrashIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4.5 7h15"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/><path d="M6.5 7 7 19a1.8 1.8 0 0 0 1.8 1.5h6.4A1.8 1.8 0 0 0 17 19l.5-12"/><path d="M10 11v6M14 11v6"/></svg>
);

export const LogoutIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9"/><path d="m14.5 7.5 4.5 4.5-4.5 4.5"/><path d="M19 12H9"/></svg>
);

export const MicIcon = ({ size = 20 }) => (
  <svg {...base(size)}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/></svg>
);

export const ShieldIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4.5"/></svg>
);

export const StarIcon = ({ size = 20, filled = false }) => (
  <svg {...base(size, filled ? { fill: 'currentColor' } : {})}><path d="m12 3.5 2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.1l-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7L12 3.5Z"/></svg>
);

export const PlayStoreIcon = ({ size = 20 }) => (
  <svg {...base(size, { fill: 'currentColor', stroke: 'none' })}>
    <path d="M5 3.5v17c0 .5.55.8 1 .55l14.5-8.2a.62.62 0 0 0 0-1.1L6 3c-.45-.3-1 0-1 .5Z" fillOpacity="0.9"/>
  </svg>
);

export const KaabaIcon = ({ size = 20 }) => (
  <svg {...base(size)}><path d="M4.5 7.5 12 4l7.5 3.5v9L12 20l-7.5-3.5v-9Z"/><path d="M4.5 7.5 12 11l7.5-3.5"/><path d="M12 11v9"/><path d="M4.5 10.2 12 13.7l7.5-3.5" opacity="0.5"/></svg>
);

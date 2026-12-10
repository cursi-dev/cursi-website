'use client';

import { translations, type Locale } from '@/lib/i18n';
import { useSyncExternalStore } from 'react';
import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react';

type Theme = 'system' | 'light' | 'dark';
const key = 'cursi-theme';
const eventName = 'cursi-theme-change';
const order = ['system', 'light', 'dark'] as const;
let memoryTheme: Theme = 'system';
const subscribe = (callback: () => void) => {
  const onStorage = () => {
    const theme = getTheme();
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(eventName, callback);
  };
};
function getTheme(): Theme {
  try {
    const value = localStorage.getItem(key);
    if (value === 'light' || value === 'dark') return value;
  } catch { return memoryTheme; }
  return 'system';
}
const getServerTheme = (): Theme => 'system';

export function ThemeSwitch({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next = order[(order.indexOf(theme) + 1) % order.length];
  const Icon = theme === 'light' ? SunIcon : theme === 'dark' ? MoonIcon : DesktopIcon;

  function selectTheme(value: Theme) {
    memoryTheme = value;
    if (value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    try { localStorage.setItem(key, value); } catch { /* Optional persistence. */ }
    window.dispatchEvent(new Event(eventName));
  }

  return (
    <button type="button" className="theme-toggle" aria-label={`${copy.appearance}: ${copy.themes[theme]}`} onClick={() => selectTheme(next)}>
      <Icon size={18} weight="regular" aria-hidden="true" />
    </button>
  );
}

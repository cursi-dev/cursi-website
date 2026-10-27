'use client';

import { translations, type Locale } from '@/lib/i18n';
import { useSyncExternalStore } from 'react';
import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react';

type Theme = 'system' | 'light' | 'dark';
const key = 'cursi-theme';
const eventName = 'cursi-theme-change';
let memoryTheme: Theme = 'system';
const subscribe = (callback: () => void) => {
  const onStorage = () => {
    document.documentElement.dataset.theme = getTheme();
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
  const options = [
    { value: 'light', label: copy.themes.light, icon: SunIcon },
    { value: 'system', label: copy.themes.system, icon: DesktopIcon },
    { value: 'dark', label: copy.themes.dark, icon: MoonIcon },
  ] as const;

  function selectTheme(next: Theme) {
    memoryTheme = next;
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(key, next); } catch { /* Optional persistence. */ }
    window.dispatchEvent(new Event(eventName));
  }

  return (
    <div className="theme-switch" role="group" aria-label={copy.appearance}>
      {options.map(({ value, label, icon: Icon }) => (
        <button key={value} type="button" aria-label={label} title={label}
          aria-pressed={theme === value} onClick={() => selectTheme(value)}>
          <Icon size={16} weight="regular" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

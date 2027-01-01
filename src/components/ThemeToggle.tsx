import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
type Props = { lightLabel: string; darkLabel: string };

export default function ThemeToggle({ lightLabel, darkLabel }: Props) {
  const [theme, setTheme] = useState<Theme>('dark');
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* Storage can be unavailable. */ }
    setTheme(next);
  }
  const label = theme === 'dark' ? lightLabel : darkLabel;
  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="5" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : <path d="M21.5 14A10 10 0 0 1 10 2.5 10 10 0 1 0 21.5 14Z" />}
      </svg>
    </button>
  );
}

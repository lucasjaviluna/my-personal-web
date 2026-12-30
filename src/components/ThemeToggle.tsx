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
  return <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}><span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span></button>;
}

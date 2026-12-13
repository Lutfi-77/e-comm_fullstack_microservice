import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import Navbar from '~/components/Navbar';

export default function UserLayout() {
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => {
    const nextMode = !isDark;
    setIsDark(nextMode);

    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');

    const systemPrefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="h-20" aria-hidden="true" />
      <main>
        <Outlet />
      </main>

      <div
        suppressHydrationWarning
        className="dark-mode bg-red-500 p-5 right-0 fixed bottom-0"
        onClick={toggleDark}
      >
        Dark
      </div>
    </div>
  );
}

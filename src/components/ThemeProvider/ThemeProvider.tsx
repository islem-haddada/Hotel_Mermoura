'use client';

import { useEffect, useState } from 'react';

import ThemeContext from '@/context/themeContext';

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // Server and first client render always agree (false), so there is no
  // hydration mismatch — the saved theme is applied right after mount.
  const [darkTheme, setDarkTheme] = useState<boolean>(false);

  useEffect(() => {
    const themeFromStorage = localStorage.getItem('hotel-theme');
    if (themeFromStorage) {
      setDarkTheme(JSON.parse(themeFromStorage));
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ darkTheme, setDarkTheme }}>
      <div className={`${darkTheme ? 'dark' : ''} min-h-screen`}>
        <div className='dark:text-white dark:bg-black text-[#1E1E1E]'>
          {children}
        </div>
      </div>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

'use client';

import Link from 'next/link';
import { useContext, useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { MdDarkMode, MdOutlineLightMode } from 'react-icons/md';
import { useSession } from 'next-auth/react';

import ThemeContext from '@/context/themeContext';
import Image from 'next/image';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/#contact', label: 'Contact' },
];

const Header = () => {
  const { darkTheme, setDarkTheme } = useContext(ThemeContext);
  const { data: session } = useSession();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-black/85 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-6'
      } px-4 container mx-auto text-lg flex flex-wrap md:flex-nowrap items-center justify-between rounded-b-2xl`}
    >
      <div className='flex items-center w-full md:w-2/3'>
        <Link
          href='/'
          className='font-black text-xl md:text-2xl text-tertiary-dark tracking-tight'
        >
          Hotel Mermoura
        </Link>

        <ul className='flex items-center ml-5 gap-3'>
          <li className='flex items-center'>
            {session?.user ? (
              <Link
                href={`/users/${session.user.id}`}
                aria-label='Your profile'
                className='block w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary/40 hover:ring-primary transition-all'
              >
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? 'Profile'}
                    width={40}
                    height={40}
                    className='scale-animation img'
                  />
                ) : (
                  <FaUserCircle className='w-full h-full text-gray-400' />
                )}
              </Link>
            ) : (
              <Link href='/auth' aria-label='Sign in'>
                <FaUserCircle className='cursor-pointer text-2xl hover:text-primary transition-colors' />
              </Link>
            )}
          </li>

          <li>
            <button
              aria-label='Toggle dark mode'
              className='w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors'
              onClick={() => {
                const next = !darkTheme;
                setDarkTheme(next);
                if (next) {
                  localStorage.setItem('hotel-theme', 'true');
                } else {
                  localStorage.removeItem('hotel-theme');
                }
              }}
            >
              {darkTheme ? (
                <MdOutlineLightMode className='cursor-pointer text-xl' />
              ) : (
                <MdDarkMode className='cursor-pointer text-xl' />
              )}
            </button>
          </li>
        </ul>
      </div>

      <ul className='flex items-center justify-between w-full md:w-1/3 mt-4 md:mt-0 gap-6'>
        {navLinks.map(link => (
          <li
            key={link.href}
            className='relative hover:-translate-y-0.5 duration-300 transition-all group'
          >
            <Link href={link.href} className='font-medium'>
              {link.label}
            </Link>
            <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-tertiary-dark group-hover:w-full transition-all duration-300' />
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Header;

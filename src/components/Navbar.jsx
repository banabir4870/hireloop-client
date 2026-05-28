'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@heroui/react';
import Image from 'next/image';
import { authClient, useSession } from '@/lib/auth-client';
import { redirect, useRouter } from 'next/navigation';

const navLinks = [
  {
    name: 'Browse Jobs',
    href: '/jobs',
  },
  {
    name: 'Company',
    href: '/company',
  },
  {
    name: 'Pricing',
    href: '/pricing',
  },
];



const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const userData = authClient.useSession()
  const user = userData.data?.user;


  const handleSignOut = async () => {
    await authClient.signOut();
    redirect('/auth/signin')
  }
  console.log('user: ', user)

  return (
    <nav className="sticky top-0 z-50 bg-[#0B0B12]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-24 w-11/12 md:w-10/12 items-center justify-between">

        {/* LEFT SIDE LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Programming Hero"
            width={170}
            height={50}
            className="object-contain"
          />
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-4 backdrop-blur-xl md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition hover:text-white"
              >
                {link.name}
              </Link>
            ))}

            <div className="h-5 w-px bg-white/10" />

            {
              user ?
                <div className='flex gap-4 items-center'>
                  <h1>{user?.name}</h1>
                  <Button onClick={handleSignOut} variant='ghost'>Sign Out</Button>
                </div>
                :
                <div className='flex gap-4 items-center'>
                  <Link
                    href="/auth/signin"
                    className="font-medium text-violet-400 transition hover:text-violet-300"
                  >
                    Sign In
                  </Link>

                  <Link href={'/auth/signup'}>
                    <Button
                      radius="lg"
                      className="bg-white px-6 font-semibold text-black"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
            }
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-lg p-2 text-white md:hidden"
            aria-label="Toggle Menu"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B0B12] md:hidden">
          <div className="space-y-1 px-4 py-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-4 py-3 text-base text-white/80 transition hover:bg-white/5 hover:text-white"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/auth/signin"
              className="block rounded-xl px-4 py-3 text-violet-400 transition hover:bg-white/5"
            >
              Sign In
            </Link>

            <Link href={'/auth/signup'}>
              <Button
                fullWidth
                radius="lg"
                className="mt-4 bg-white font-semibold text-black"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
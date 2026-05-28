'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { PiPinterestLogoFill } from 'react-icons/pi';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="mx-auto flex w-10/12 flex-col gap-16 py-16">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* LEFT */}
          <div className="space-y-6">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="Programming Hero"
                width={170}
                height={50}
                className="object-contain"
              />
            </Link>

            <p className="max-w-xs text-sm leading-7 text-white/45">
              The AI-native career platform. Built for
              people who take their work seriously.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-3 pt-10">
              <Link
                href="/"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-violet-600"
              >
                <FaFacebookF size={16} />
              </Link>

              <Link
                href="/"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600 text-white transition hover:opacity-80"
              >
                <PiPinterestLogoFill size={18} />
              </Link>

              <Link
                href="/"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-violet-600"
              >
                <FaLinkedinIn size={16} />
              </Link>
            </div>
          </div>

          {/* PRODUCT */}
          <div className="space-y-5">
            <h3 className="text-lg font-medium text-violet-500">
              Product
            </h3>

            <ul className="space-y-4 text-sm text-white/55">
              <li>
                <Link href="/" className="hover:text-white">
                  Job discovery
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Worker AI
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Companies
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Salary data
                </Link>
              </li>
            </ul>
          </div>

          {/* NAVIGATIONS */}
          <div className="space-y-5">
            <h3 className="text-lg font-medium text-violet-500">
              Navigations
            </h3>

            <ul className="space-y-4 text-sm text-white/55">
              <li>
                <Link href="/" className="hover:text-white">
                  Help center
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Career library
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div className="space-y-5">
            <h3 className="text-lg font-medium text-violet-500">
              Resources
            </h3>

            <ul className="space-y-4 text-sm text-white/55">
              <li>
                <Link href="/" className="hover:text-white">
                  Brand Guideline
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Newsroom
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/5 pt-7 text-sm text-white/40 md:flex-row">
          <p>
            Copyright 2026 — HireLoop
          </p>

          <div className="flex items-center gap-3">
            <Link href="/" className="hover:text-white">
              Terms & Policy
            </Link>

            <span>-</span>

            <Link href="/" className="hover:text-white">
              Privacy Guideline
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
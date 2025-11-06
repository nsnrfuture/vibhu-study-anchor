'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { usePathname } from 'next/navigation';

const ACCENT = '#891a43';

type HeaderProps = {
  /** Optional: pass a cart count from your app state.
   * If not provided, we read from localStorage key "tsa_cart".
   */
  cartCount?: number;
};

export default function Header({ cartCount: externalCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [localCount, setLocalCount] = useState(0);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Derive cart count (localStorage fallback)
  useEffect(() => {
    if (typeof window === 'undefined' || externalCount !== undefined) return;
    try {
      const raw = localStorage.getItem('tsa_cart');
      const items = raw ? (JSON.parse(raw) as any[]) : [];
      setLocalCount(Array.isArray(items) ? items.length : 0);
    } catch {
      setLocalCount(0);
    }
  }, [externalCount]);

  // small helper styles
  const linkBase = 'text-gray-700 font-medium transition-colors';
  const linkHover = `hover:text-[${ACCENT}]`;
  const active = `text-[${ACCENT}]`;

  const count = externalCount ?? localCount;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="The Study Anchor Home">
          <div className="relative w-9 h-9">
            <Image src="/logo.png" alt="The Study Anchor" fill className="object-contain" priority />
          </div>
          <span className="text-lg sm:text-xl font-semibold text-gray-900">The Study Anchor</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/courses"
            className={`${linkBase} ${linkHover} ${pathname === '/courses' ? active : ''}`}
          >
            Courses
          </Link>
          <Link
            href="/tests"
            className={`${linkBase} ${linkHover} ${pathname === '/tests' ? active : ''}`}
          >
            Tests
          </Link>
        </nav>

        {/* Right cluster (Desktop): Cart + Auth */}
        <div className="hidden md:flex items-center gap-4">
          {/* Cart */}
          <Link
            href="/cart"
            className={`relative inline-flex items-center ${linkBase} ${linkHover} ${pathname === '/cart' ? active : ''}`}
            aria-label="Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="ml-1">Cart</span>
            <span
              aria-hidden
              className="ml-2 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-semibold rounded-full bg-gray-900 text-white"
              style={{ backgroundColor: ACCENT }}
            >
              {count}
            </span>
          </Link>

          {/* Auth */}
          <Link href="/login" className={`${linkBase} ${linkHover}`}>
            Login
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 rounded-md font-medium text-white transition"
            style={{ backgroundColor: ACCENT }}
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden p-2 text-gray-700 transition ${linkHover}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Overlay + Drawer */}
      {menuOpen && (
        <div className="md:hidden">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/30" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <div
            id="mobile-menu"
            className="fixed top-0 right-0 h-full w-80 max-w-[85%] bg-white shadow-xl border-l border-gray-100 animate-in slide-in-from-right"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8">
                  <Image src="/logo.png" alt="The Study Anchor" fill className="object-contain" />
                </div>
                <span className="font-semibold text-gray-900">The Study Anchor</span>
              </div>
              <button className="p-2 text-gray-700" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col items-start px-6 py-4 gap-4">
              <Link
                href="/courses"
                className={`${linkBase} ${linkHover} w-full`}
                onClick={() => setMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                href="/tests"
                className={`${linkBase} ${linkHover} w-full`}
                onClick={() => setMenuOpen(false)}
              >
                Tests
              </Link>

              {/* Cart (Mobile) */}
              <Link
                href="/cart"
                className={`${linkBase} ${linkHover} w-full inline-flex items-center gap-2`}
                onClick={() => setMenuOpen(false)}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Cart</span>
                <span
                  aria-hidden
                  className="ml-auto inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-semibold rounded-full text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  {count}
                </span>
              </Link>

              <hr className="w-full border-gray-200 my-2" />

              <Link href="/login" className={`${linkBase} ${linkHover} w-full`} onClick={() => setMenuOpen(false)}>
                Login
              </Link>
              <Link
                href="/signup"
                className="w-full text-center text-white px-4 py-2 rounded-md font-medium transition"
                style={{ backgroundColor: ACCENT }}
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

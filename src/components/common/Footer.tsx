'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin

 } from 'lucide-react';

const ACCENT = '#891a43';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              {/* ✅ Logo Image */}
              <div className="relative w-10 h-10">
                <Image
                  src="/logo.png"
                  alt="The Study Anchor Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                The Study Anchor
              </h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your trusted exam prep hub for CUET, CAT, and CLAT/AILET.
              Learn, practice, and achieve your academic goals with confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/courses" className="transition-colors hover:underline">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/tests" className="transition-colors hover:underline">
                  Tests
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/faq" className="transition-colors hover:underline">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="transition-colors hover:underline">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Get in Touch</h3>
            <address className="not-italic text-sm text-gray-600 mb-4 leading-relaxed">
              <a
                href="mailto:support@thestudyanchor.com"
                className="hover:underline focus:outline-none focus:ring-2 rounded-sm"
                style={{
                  color: 'inherit',
                  textDecorationColor: ACCENT,
                  outlineColor: ACCENT as any,
                }}
              >
                support@thestudyanchor.com
              </a>
              <br />
              <a
                href="tel:+919999999999"
                className="hover:underline focus:outline-none focus:ring-2 rounded-sm"
                style={{
                  color: 'inherit',
                  textDecorationColor: ACCENT,
                  outlineColor: ACCENT as any,
                }}
              >
                +91 99999 99999
              </a>
            </address>

            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/thestudyanchor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 transition hover:text-gray-900 focus:outline-none focus:ring-2 rounded-sm"
                aria-label="Facebook"
                style={{ outlineColor: ACCENT as any }}
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/thestudyanchor/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 transition hover:text-gray-900 focus:outline-none focus:ring-2 rounded-sm"
                aria-label="Instagram"
                style={{ outlineColor: ACCENT as any }}
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 transition hover:text-gray-900 focus:outline-none focus:ring-2 rounded-sm"
                aria-label="LinkedIn"
                style={{ outlineColor: ACCENT as any }}
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} The Study Anchor. All rights reserved.</p>
          <p>
            Designed with <span role="img" aria-label="love">❤️</span> by{' '}
            <span className="font-medium" style={{ color: ACCENT }}>
              The Study Anchor Team
            </span>
          </p>
        </div>
      </div>

      {/* Focus/hover color override */}
      <style jsx>{`
        a:hover { color: ${ACCENT}; }
        a:focus-visible { outline-color: ${ACCENT}; }
      `}</style>
    </footer>
  );
}

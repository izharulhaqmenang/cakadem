'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAspirasi: () => void;
}

const NAV_LINKS = [
  { label: 'Beranda', href: '/#beranda' },
  { label: 'Profil', href: '/alat-kelengkapan-dewan' },
  { label: 'JDIH Kampus', href: '/jdih' },
  { label: 'E-Aspirasi', href: '/e-aspirasi' },
  { label: 'Agenda Sidang', href: '/#agenda' },
];

export default function Navbar({ onOpenAspirasi }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, no descriptor/pill) */}
        <Link
          href="/"
          className="font-serif text-sm sm:text-base xl:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap truncate min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-sm"
        >
          DPM HIMA IPAI Universitas Pendidikan Indonesia
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama portal DPM"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.href === '/alat-kelengkapan-dewan' &&
                pathname === '/alat-kelengkapan-dewan') ||
              (link.href === '/jdih' && pathname === '/jdih') ||
              (link.href === '/e-aspirasi' && pathname === '/e-aspirasi') ||
              (link.href === '/#beranda' && pathname === '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded-sm ${
                  isActive
                    ? 'text-[#0F172A] font-semibold border-[#D97706]'
                    : 'text-slate-700 hover:text-[#0F172A] border-transparent hover:border-[#D97706]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAspirasi}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] border border-[#0F172A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] cursor-pointer"
          >
            Sampaikan Aspirasi
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-100 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-sm"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-100 hover:text-[#0F172A] rounded-lg transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAspirasi();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 cursor-pointer"
            >
              Sampaikan Aspirasi
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

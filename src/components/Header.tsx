'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { MeterMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex w-44 flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <MeterMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-full border-2 border-sky-700/25 bg-white px-4 py-2 text-xs font-bold text-sky-900 hover:border-sky-700 sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/95 shadow-[0_2px_16px_rgba(10,31,61,0.07)] backdrop-blur">
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-navy-deep px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <MeterMark className="h-4 w-4 text-accent" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-sky-200">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center" aria-label="USA IPTV Stream home">
          <Image src="/logo-usa-iptv-stream.svg" alt="USA IPTV Stream logo" width={210} height={40} className="h-9 w-auto sm:h-10" priority />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full bg-sky-50 px-2 py-1.5 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                pathname === n.href ? 'bg-navy-deep text-white' : 'text-slate-700 hover:bg-white hover:text-sky-800'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <HeaderCtas />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-full border-2 border-sky-700/20 px-3 py-2 font-bold text-sky-900 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-sky-100 bg-navy-deep px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-bold text-white">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <HeaderCtas onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}

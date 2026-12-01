import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { MeterMark } from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300">
      {/* Footer CTA band — stacked Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <div className="mx-auto flex w-fit items-end gap-1 text-accent" aria-hidden="true">
            <span className="block h-3 w-2 rounded-sm bg-accent" />
            <span className="block h-5 w-2 rounded-sm bg-accent" />
            <span className="block h-7 w-2 rounded-sm bg-accent" />
            <span className="block h-9 w-2 rounded-sm bg-accent" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Cancel anytime &nbsp;•&nbsp; ✓ Pay only when convinced</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-2xl bg-white px-3 py-2">
            <Image src="/logo-usa-iptv-stream.svg" alt="USA IPTV Stream logo" width={210} height={40} className="h-9 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            IPTV streaming for the USA, built around picture quality: 57,000+ live channels, 185,000+ movies and 49,000+ series in HD, 4K and 8K — with a free 24-hour trial before you pay anything.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm font-bold text-sky-200">
            <MeterMark className="h-4 w-4 text-accent" /> Quality first, every stream.
          </p>
        </div>
        <nav aria-label="Stream quality">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Stream quality</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/blog/iptv-stream-quality-usa" className="hover:text-white">Stream quality guide</Link></li>
            <li><Link href="/blog/iptv-stream-no-buffering-usa" className="hover:text-white">No-buffering guide</Link></li>
            <li><Link href="/blog/iptv-stream-speed-test-usa" className="hover:text-white">Speed test guide</Link></li>
            <li><Link href="/blog/iptv-stream-troubleshooting-usa" className="hover:text-white">Troubleshooting</Link></li>
            <li><Link href="/blog/iptv-stream-4k-usa" className="hover:text-white">4K streaming</Link></li>
            <li><Link href="/blog" className="hover:text-white">All guides</Link></li>
          </ul>
        </nav>
        <nav aria-label="Explore">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About USA IPTV Stream</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/install" className="hover:text-white">Install</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('hello usa-iptv-stream.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-slate-400">
        © 2026 USA IPTV Stream. All rights reserved. USA IPTV Stream is an independent IPTV guide website and is not affiliated with any channel owner, broadcaster, or IPTV provider brand mentioned on this site. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}

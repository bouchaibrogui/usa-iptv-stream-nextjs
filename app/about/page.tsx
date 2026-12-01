import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Image from 'next/image';
import PricingSection from '@/components/PricingSection';
import CtaPair, { MeterMark } from '@/components/CtaPair';

export const metadata: Metadata = {
  title: 'About USA IPTV Stream — Quality First',
  description:
    'About USA IPTV Stream: IPTV streaming in the USA built around picture quality — 57,000+ channels, 185,000+ movies and 49,000+ series in HD, 4K and 8K. Free 24-hour trial and support on WhatsApp.',
  alternates: { canonical: 'https://usa-iptv-stream.com/about', languages: { en: 'https://usa-iptv-stream.com/about' } },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('About', '/about')} />
      <p className="mx-auto w-fit rounded-full border border-sky-600/40 bg-sky-50 px-4 py-1 text-xs font-bold tracking-widest text-brand-dark">QUALITY FIRST</p>
      <h1 className="mt-4 text-center font-display text-4xl font-extrabold tracking-tight text-navy-deep sm:text-5xl">About USA IPTV Stream</h1>
      <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-slate-600">
        USA IPTV Stream is an IPTV service built for viewers in the United States who care about one thing above everything else: the picture. Live TV from around the world, all major sports and a movie and series library big enough to replace several streaming apps — for a fraction of the price of cable TV — with the quality checked first, not promised afterwards.
      </p>
      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-3xl">
        <Image src="/hero-usa-iptv-stream.jpg" alt="Movie night at home with USA IPTV Stream" width={1600} height={865} className="w-full object-cover" priority />
      </div>
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className="font-display text-2xl font-extrabold text-navy-deep">What quality means here</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { t: 'Resolution that holds', d: 'HD, Full HD, 4K and 8K where the channel supports it — and honest guidance about the speed each one needs.' },
            { t: 'Buffering, explained', d: 'Most buffering is fixable at home. Our guides walk through Wi-Fi, wiring, and settings step by step.' },
            { t: 'Test before you pay', d: 'Every plan starts with a free 24-hour trial. Your TV, your Wi-Fi, your evening — then you decide.' },
          ].map((c) => (
            <div key={c.t} className="card p-5">
              <MeterMark className="h-5 w-5 text-sky-600" />
              <h3 className="mt-2 text-base font-bold text-slate-900">{c.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className="font-display text-2xl font-extrabold text-navy-deep">Basic vs Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-sky-50 text-left text-brand-dark"><th className="border border-slate-200 p-3">Feature</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Live channels</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">57,000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Movies &amp; series (VOD)</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">185,000</td></tr>
              <tr><td className="border border-slate-200 p-3">Quality</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Sports &amp; PPV</td><td className="border border-slate-200 p-3">NFL / NBA / Champions League</td><td className="border border-slate-200 p-3">All sports &amp; PPV</td></tr>
              <tr><td className="border border-slate-200 p-3">12 months</td><td className="border border-slate-200 p-3">$59.99</td><td className="border border-slate-200 p-3">$99.99</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <div className="mx-auto mt-12 max-w-3xl text-center">
        <h2 className="font-display text-2xl font-extrabold text-navy-deep">Try it free for 24 hours</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">No card details needed. Test every channel, every movie and every game on your own TV first.</p>
        <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
      </div>
      <div className="mt-12"><PricingSection /></div>
    </div>
  );
}

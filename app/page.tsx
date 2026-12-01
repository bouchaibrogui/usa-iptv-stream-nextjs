import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { MeterMark } from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'USA IPTV Stream | Live TV in 4K, Without Buffering',
  },
  description:
    'USA IPTV Stream: 57,000+ channels, 185,000+ movies, 49,000+ series in HD, 4K and 8K — live TV, sports and movies that hold their quality on your Wi-Fi. Free 24-hour trial.',
  alternates: { canonical: 'https://usa-iptv-stream.com/', languages: { en: 'https://usa-iptv-stream.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'USA IPTV Stream Premium IPTV Subscription',
  description: 'IPTV streaming subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in HD, 4K and 8K.',
  image: 'https://usa-iptv-stream.com/hero-usa-iptv-stream.jpg',
  brand: { '@type': 'Brand', name: 'USA IPTV Stream' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

/* What the quality meter checks — qualitative levels, no invented scores. */
const METERS = [
  { label: 'Resolution', value: 'Up to 4K & 8K', width: '92%', note: 'HD, Full HD, 4K and 8K where the channel supports it.' },
  { label: 'Buffering', value: 'Smooth on good Wi-Fi', width: '88%', note: 'Stable playback when your line holds its speed.' },
  { label: 'Start time', value: 'Seconds, not minutes', width: '84%', note: 'Channels open fast; the guide loads with them.' },
  { label: 'Guide accuracy', value: 'EPG that matches', width: '80%', note: 'Programmes and times that line up with what is on.' },
];

const SPEED_GUIDE = [
  { res: 'SD (480p)', need: 'Around 3 Mbps', use: 'Small screens, slow lines' },
  { res: 'HD (720p)', need: 'Around 5 Mbps', use: 'Everyday live TV' },
  { res: 'Full HD (1080p)', need: 'Around 5–10 Mbps', use: 'Sharp picture on big TVs' },
  { res: '4K Ultra HD', need: 'Around 25 Mbps', use: 'Movies, sports, big screens' },
  { res: '8K', need: 'Around 50 Mbps', use: 'Top-end TVs, wired connection' },
];

const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'Sports', channels: ['ESPN', 'ESPN2', 'NFL Network', 'NBA TV', 'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN'] },
  { title: 'Premium movies & series', channels: ['HBO', 'Showtime', 'Starz', 'Cinemax', 'Paramount+'] },
  { title: 'Broadcast networks', channels: ['ABC', 'NBC', 'CBS', 'FOX'] },
  { title: 'Entertainment', channels: ['TNT', 'TBS', 'AMC', 'FX'] },
];

const WHY_QUALITY = [
  ['01', 'Picture that holds up at 8 PM', 'Evening is when most streams struggle — everyone is home, everyone is watching. Our guides show you how to test a service at the exact hour you watch, on your own Wi-Fi, before you pay.'],
  ['02', 'The right speed, not the biggest number', 'A 4K stream needs around 25 Mbps of steady speed — not a headline number from a speed test at 3 AM. We explain what each resolution actually needs and how to check your own line.'],
  ['03', 'Buffering has a cause — find it', 'Weak Wi-Fi, a crowded router, the wrong band, an old app: buffering is usually fixable at home. Our troubleshooting guides walk through each check in order, plainly, with no jargon.'],
  ['04', 'Try it free, on your own TV', 'No card details, no pressure. The 24-hour trial is the honest test: your channels, your evening, your internet. If the picture holds, you have your answer.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('Home', '/')]} />
      {/* HERO — split layout: copy left, live quality-meter panel right */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-deep via-[#0a2a52] to-sky-800 text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-14 sm:pt-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-sky-200">
              <MeterMark className="h-4 w-4 text-accent" /> Streaming quality, first
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              USA IPTV Stream: live TV that <span className="text-sky-300">holds its quality</span> — no buffering, no blur
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-sky-100">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Worried about paying before you see the quality? You do not have to: test the real service free for 24 hours, on your own TV and your own Wi-Fi, and pay only when you are 100% convinced. No card details, no risk, no pressure.
            </p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-sky-200/80">✓ No card details needed &nbsp;•&nbsp; ✓ Cancel anytime &nbsp;•&nbsp; ✓ Pay only when convinced</p>
          </div>
          {/* Quality-meter panel */}
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur sm:p-8" aria-label="Stream quality meter">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-sky-300">The quality meter</p>
                <h2 className="mt-1 font-display text-2xl font-extrabold">What we check on every stream</h2>
              </div>
              <div className="flex items-end gap-1" aria-hidden="true">
                <span className="signal-bar block h-4 w-2 rounded-sm bg-accent" style={{ animationDelay: '0s' }} />
                <span className="signal-bar block h-6 w-2 rounded-sm bg-accent" style={{ animationDelay: '0.3s' }} />
                <span className="signal-bar block h-8 w-2 rounded-sm bg-accent" style={{ animationDelay: '0.6s' }} />
                <span className="signal-bar block h-10 w-2 rounded-sm bg-accent" style={{ animationDelay: '0.9s' }} />
              </div>
            </div>
            <div className="mt-6 space-y-5">
              {METERS.map((m) => (
                <div key={m.label}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-bold text-white">{m.label}</span>
                    <span className="font-bold text-sky-200">{m.value}</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/15">
                    <div className="meter-fill h-full rounded-full bg-gradient-to-r from-sky-400 to-accent" style={{ width: m.width }} />
                  </div>
                  <p className="mt-1 text-xs text-sky-200/80">{m.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-xl bg-white/10 px-4 py-3 text-sm leading-relaxed text-sky-100">
              The honest way to judge any stream: run the free trial at the time you normally watch — your channels, your evening, your internet.
            </p>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-14">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/hero-usa-iptv-stream.jpg"
              alt="USA IPTV Stream — 4K sports and movies at home in the USA"
              width={1600}
              height={900}
              className="kenburns h-64 w-full object-cover sm:h-80 lg:h-96"
              priority
            />
          </div>
        </div>
      </section>

      {/* SPEED GUIDE — speed-test-style stat tiles */}
      <section className="border-b border-slate-200 bg-white" aria-label="What speed each resolution needs">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Speed-test style guide</p>
          <h2 className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight text-navy-deep sm:text-4xl">What speed does each picture actually need?</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Typical recommended minimums most streaming guides use — a steady speed, not a one-second peak. Test your own line with the free trial at the time you watch.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SPEED_GUIDE.map((s) => (
              <div key={s.res} className="card p-5 text-center">
                <p className="font-display text-lg font-extrabold text-navy-deep">{s.res}</p>
                <p className="mt-2 font-display text-2xl font-extrabold grad-text">{s.need}</p>
                <p className="mt-2 text-sm text-slate-500">{s.use}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Not sure where you stand? Read the <Link href="/blog/iptv-stream-speed-test-usa" className="font-bold text-brand-dark">speed test guide</Link> or the <Link href="/blog/iptv-stream-internet-speed-usa" className="font-bold text-brand-dark">internet speed guide</Link> — then try the trial and see the real picture.
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-sky-50/60">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Our IPTV plans</p>
          <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-navy-deep">Simple prices, full quality</h2>
          <p className="mt-2 text-center text-slate-500">Pick a plan — every Buy button opens WhatsApp with your exact plan. Every plan starts with a free 24-hour trial, no card details needed.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* CHANNELS — grouped chips */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">What you can watch</p>
        <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-navy-deep">Every channel that matters</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Local US networks, premium movie channels, every major sport and international channels — all in one subscription.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold tracking-wide text-navy-deep">
                <MeterMark className="h-5 w-5 text-sky-600" />{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (
                  <li key={c} className="rounded-full bg-sky-50 px-3 py-1.5 text-sm font-bold text-sky-900">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* WHY QUALITY — meter cards */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Why quality first</p>
          <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-navy-deep">A stream is only as good as the evening it survives</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {WHY_QUALITY.map(([n, t, d]) => (
              <div key={t} className="card p-6">
                <p className="font-display text-4xl font-extrabold grad-text">{n}</p>
                <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-navy-deep">{t}</h3>
                <p className="mt-2 leading-relaxed text-slate-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRIAL BANNER */}
      <TrialBanner title="Still unsure? Try before you pay" />

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-extrabold tracking-tight text-navy-deep">Frequently asked questions</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES — 3-column grid */}
      <section className="border-t border-slate-200 bg-sky-50/60">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Streaming quality guides</p>
          <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-navy-deep">Latest quality guides</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on IPTV streaming quality in the USA — speed, buffering, 4K, Wi-Fi, VPN, EPG and troubleshooting.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-extrabold uppercase tracking-wide text-brand-dark">See all guides →</Link></p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <MeterMark className="mx-auto h-9 w-9 text-sky-600" />
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-deep">Ready to watch tonight — in full quality?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Buy now and get activated in minutes — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Disclaimer for USA IPTV Stream: an independent IPTV guide website, not affiliated with any channel owner, broadcaster, or IPTV provider brand. Read how our reviews, prices and channel information work.',
  alternates: { canonical: 'https://usa-iptv-stream.com/disclaimer', languages: { en: 'https://usa-iptv-stream.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Disclaimer', '/disclaimer')} />
      <h1 className="text-4xl font-bold text-slate-900">Disclaimer</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        USA IPTV Stream is an independent IPTV guide website. We are <strong className="text-slate-900">not affiliated with any channel owner, broadcaster, or IPTV provider brand</strong> mentioned on this site, and we do not operate, host, or stream any channel. All trademarks, channel names, and logos mentioned here belong to their respective owners.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">What this site is</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Our articles review, compare, and explain IPTV streaming for viewers in the United States — with a focus on stream quality: speed, buffering, resolution, Wi-Fi, and troubleshooting. Our subscription pages describe the IPTV service sold through this website, with a free 24-hour trial so you can test it on your own TV before you pay. We do not sell access to any third-party service&apos;s streams.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Prices and availability can change</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Prices, channel lists, features, and device compatibility on this site reflect what was available when each page was written. Channel line-ups change over time, and a channel listed in a review may move, rename, or leave a line-up. The prices shown on our <Link href="/plans" className="font-bold text-brand-dark">plans page</Link> are the prices that apply at the time you order. If anything looks out of date, message us on <Link href="/contact" className="font-bold text-brand-dark">WhatsApp</Link> and we will confirm it before you pay.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Reviews are opinions, not guarantees</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Our reviews describe our own testing and the experience of using the service on typical home internet in the USA. Your experience depends on your internet speed, your device, your Wi-Fi, and your local network. That is why every plan starts with a free 24-hour trial: test your own channels, in your own home, in the evening, before you spend anything.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Stream quality depends on your setup</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The picture quality you get depends on your internet speed, your Wi-Fi, your device, and the resolution you choose. The speed figures in our guides are typical recommended minimums, not a promise about any single connection. Use the free trial to see how the service performs on your own setup before you buy.
      </p>
      <p className="mt-6 text-sm text-slate-500">Questions? Contact us on WhatsApp or email info@usa-iptv-stream.com.</p>
    </article>
  );
}

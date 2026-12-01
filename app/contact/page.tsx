import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact USA IPTV Stream on WhatsApp: +212 604 034 330 or info@usa-iptv-stream.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://usa-iptv-stream.com/contact', languages: { en: 'https://usa-iptv-stream.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}

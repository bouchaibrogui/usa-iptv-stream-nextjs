import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/** Quality-meter mark: four ascending signal bars (the site's icon). */
export function MeterMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="3" y="14" width="3.6" height="7" rx="1" />
      <rect x="8.2" y="10.5" width="3.6" height="10.5" rx="1" />
      <rect x="13.4" y="7" width="3.6" height="14" rx="1" />
      <rect x="18.6" y="3.5" width="3.6" height="17.5" rx="1" />
    </svg>
  );
}

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath, same width. Used by every CTA group on the site (hero,
 * pricing, footer, article CTAs, install/reseller pages). The sticky
 * banner stays trial-only.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  dark = false,
  buyHref,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  dark?: boolean;
  buyHref?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref ?? BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <MeterMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-sky-700/30 bg-white text-sky-900 hover:border-sky-700'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}

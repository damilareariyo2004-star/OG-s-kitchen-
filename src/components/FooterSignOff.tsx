import React, { useState } from 'react';
import { BRAND_CONFIG } from '../data/menuConfig';
import { buildWhatsAppUrl } from '../utils/receipt';
import {
  BrandLogo,
  IconCheck,
  IconWhatsApp,
  MotionReveal,
} from './BrandPrimitives';

interface FooterSignOffProps {
  onReplayWelcome: () => void;
}

export const FooterSignOff: React.FC<FooterSignOffProps> = ({
  onReplayWelcome,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.phoneLocal);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <>
      {/* Compact 2-Column Editorial Sign-Off flowing straight into Footer */}
      <section className="border-t border-[#E5DFD7] bg-[#FAF8F4] py-16 sm:py-20">
        <MotionReveal className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Left: Headline + WhatsApp & Copy CTAs */}
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-[10.5px] uppercase tracking-[0.22em] text-[#C81010]">
              {BRAND_CONFIG.audienceLabel.toUpperCase()}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.8rem,6.5vw,5rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[#141110]">
              Oya, take am.
            </h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-[1.65] text-[#635B54] sm:text-[16px]">
              Your pot is waiting. Every order takes{' '}
              <span className="font-semibold text-[#141110]">
                {BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} minutes
              </span>
              , cooked fresh to order.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={buildWhatsAppUrl(
                  `Hello OG's Kitchen! I'd like to place an order (aware of ${BRAND_CONFIG.prepTimeMin}–${BRAND_CONFIG.prepTimeMax} min fresh prep time).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#C81010] px-7 py-3.5 text-[13.5px] font-semibold tracking-[0.02em] text-[#FAF8F4] transition-colors hover:bg-[#9E0B0B] sm:w-auto"
              >
                <IconWhatsApp className="h-4 w-4" />
                <span>Order on WhatsApp ↗</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="font-mono-tabular inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#141110] px-6 py-3.5 text-[12px] uppercase tracking-[0.1em] text-[#141110] transition-colors hover:bg-[#141110] hover:text-[#FAF8F4] sm:w-auto"
              >
                {copied ? (
                  <>
                    <IconCheck className="h-3.5 w-3.5 text-[#257942]" />
                    <span>Copied {BRAND_CONFIG.phoneLocal}</span>
                  </>
                ) : (
                  <span>Copy {BRAND_CONFIG.phoneLocal}</span>
                )}
              </button>
            </div>
          </div>

          {/* Right: Structured Editorial Info Card */}
          <div className="border border-[#E5DFD7] bg-[#FFFDF9] p-6 sm:p-7 lg:col-span-5">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#C81010]">
              DIRECT ORDER DESK
            </p>
            <dl className="mt-4 divide-y divide-[#E5DFD7] text-[14px]">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#635B54]">
                  Location
                </dt>
                <dd className="text-right font-medium text-[#141110]">
                  {BRAND_CONFIG.location}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#635B54]">
                  Hours
                </dt>
                <dd className="text-right">
                  <span className="block font-medium text-[#141110]">
                    {BRAND_CONFIG.openingStatus}
                  </span>
                  <span className="font-mono-tabular block text-[10px] text-[#635B54]">
                    {BRAND_CONFIG.prepSubline}
                  </span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#635B54]">
                  Phone
                </dt>
                <dd className="font-mono-tabular text-right font-medium text-[#141110]">
                  {BRAND_CONFIG.phoneDisplay}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-3">
                <dt className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#635B54]">
                  Lounge
                </dt>
                <dd className="text-right text-[#141110]">
                  DStv Matchdays &amp; PS4 Setup
                </dd>
              </div>
            </dl>
          </div>
        </MotionReveal>
      </section>

      {/* Minimal Espresso Footer Strip with real white OG PNG logo */}
      <footer className="bg-[#141110] pb-20 pt-9 text-[#FAF8F4] md:pb-9">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row lg:px-10">
          <div className="flex items-center gap-2.5">
            <BrandLogo
              variant="white"
              className="h-8 w-auto object-contain"
              alt="OG's Kitchen"
            />
            <span className="font-display text-[15px] font-bold tracking-[-0.02em]">
              {BRAND_CONFIG.name}
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="font-mono-tabular flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10.5px] uppercase tracking-[0.14em] text-[#B8AEA5]"
          >
            <a href="#menu" className="transition-colors hover:text-[#FAF8F4]">
              Menu
            </a>
            <a href="#combo" className="transition-colors hover:text-[#FAF8F4]">
              ₦1,000 Combo
            </a>
            <a href="#lounge" className="transition-colors hover:text-[#FAF8F4]">
              The Lounge
            </a>
            <a href="#visit" className="transition-colors hover:text-[#FAF8F4]">
              Visit
            </a>
            <button
              type="button"
              onClick={onReplayWelcome}
              className="cursor-pointer border-b border-[#635B54] uppercase transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
            >
              Replay Welcome
            </button>
          </nav>

          <p className="font-mono-tabular text-[10.5px] tracking-[0.08em] text-[#8E847B]">
            © {new Date().getFullYear()} {BRAND_CONFIG.name}
          </p>
        </div>
      </footer>
    </>
  );
};

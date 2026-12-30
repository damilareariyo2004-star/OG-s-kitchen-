import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND_CONFIG, BRAND_MEDIA } from '../data/menuConfig';
import type { OrderType } from '../types';
import { DishImage, EditorialEase, MotionReveal } from './BrandPrimitives';

interface SpotlightComboProps {
  onAddCombo: (mode: OrderType) => void;
}

export const SpotlightCombo: React.FC<SpotlightComboProps> = ({ onAddCombo }) => {
  const [comboMode, setComboMode] = useState<'delivery' | 'dine-in'>('delivery');
  const isDelivery = comboMode === 'delivery';
  const comboTotal = isDelivery ? 1000 : 800;

  return (
    <section
      id="combo"
      className="bg-crimson-spotlight relative overflow-hidden py-16 text-[#FAF8F4] sm:py-20 lg:py-24"
    >
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.04]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top editorial index strip */}
        <div className="mb-10 flex items-center justify-between border-b border-[#FAF8F4]/20 pb-3.5">
          <span className="font-mono-tabular text-[10.5px] uppercase tracking-[0.2em] text-[#FAF8F4]/85">
            SIGNATURE SPOTLIGHT &nbsp;·&nbsp; THE ₦1,000 COMBO
          </span>
          <span className="font-mono-tabular text-[10.5px] uppercase tracking-[0.18em] text-[#FAF8F4]/75">
            01 / VALUE PLATE
          </span>
        </div>

        {/* All elements balanced to fit comfortably in one viewport */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean aspect-[4/3] tray showcase with overlapping tilted thermal receipt */}
          <div className="relative pb-10 sm:pb-8 lg:col-span-7">
            <div className="relative mx-auto max-w-[600px] lg:mx-0">
              <div className="overflow-hidden border border-[#FAF8F4]/20 bg-[#141110] p-2 shadow-[0_24px_60px_rgba(20,17,16,0.38)] sm:p-2.5">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <DishImage
                    src={BRAND_MEDIA.fufuCombo}
                    alt="Two smooth white fufu wraps, golden egusi soup, and tender ponmo in a matte black takeaway tray"
                    initials="FE"
                    fallbackLabel="FUFU & EGUSI COMBO"
                    objectPosition="object-center"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[#FAF8F4]/80 sm:max-w-[58%]">
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em]">
                  2 FUFU · EGUSI · PONMO
                </span>
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em]">
                  MATTE TRAY
                </span>
              </div>

              {/* Tilted #FFFDF9 Thermal Paper Receipt overlapping bottom-right edge */}
              <motion.div
                initial={{ rotate: -2 }}
                whileHover={{ rotate: 0, y: -4 }}
                transition={{ duration: 0.36, ease: EditorialEase }}
                className="receipt-edge-bottom relative mt-8 w-full max-w-[300px] bg-[#FFFDF9] px-5 pb-6 pt-7 text-[#141110] shadow-[0_18px_40px_rgba(20,17,16,0.32)] sm:absolute sm:-bottom-4 sm:-right-4 sm:mt-0 sm:w-[270px] lg:-right-10"
              >
                {/* Solid dark binder clip at top center */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3.5 left-1/2 flex h-6 w-12 -translate-x-1/2 items-center justify-center rounded-[2px] border border-[#0A0808] bg-[#141110]"
                >
                  <div className="h-[3px] w-6 rounded-full bg-[#FAF8F4]/35" />
                </div>

                <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.03]" />

                <div className="relative">
                  <div className="text-center">
                    <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.2em] text-[#141110]">
                      {BRAND_CONFIG.name.toUpperCase()}
                    </p>
                    <p className="font-mono-tabular mt-0.5 text-[9px] tracking-[0.22em] text-[#635B54]">
                      ORDER RECEIPT
                    </p>
                  </div>

                  <div className="my-3 border-t border-dashed border-[#BFB6AA]" />

                  <div className="font-mono-tabular space-y-2 text-[11.5px]">
                    <div className="flex items-baseline gap-2">
                      <span className="shrink-0">2 Fufu + Egusi</span>
                      <span className="receipt-leader h-3 flex-1" />
                      <span className="shrink-0 font-medium">₦500</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="shrink-0">Protein (Ponmo)</span>
                      <span className="receipt-leader h-3 flex-1" />
                      <span className="shrink-0 font-medium">₦300</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="shrink-0">Takeaway Pack</span>
                      <span className="receipt-leader h-3 flex-1" />
                      <span className="shrink-0 font-medium">
                        {isDelivery ? '₦200' : '₦0'}
                      </span>
                    </div>
                  </div>

                  <div className="my-3 border-t-2 border-double border-[#141110]/70" />

                  <div className="font-mono-tabular flex items-baseline justify-between text-[14px] font-semibold tracking-[0.04em]">
                    <span>TOTAL:</span>
                    <span className="text-[#C81010]">
                      ₦{comboTotal.toLocaleString('en-NG')}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Expressive Fraunces headline + Live Toggle + Matte Black CTA */}
          <MotionReveal className="flex flex-col items-start lg:col-span-5 lg:pl-8">
            <h2 className="font-display text-[clamp(2.6rem,5.4vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#FAF8F4]">
              {BRAND_CONFIG.pidginTagline}
            </h2>
            <p className="mt-3 text-[17px] font-medium text-[#FAF8F4]/92 sm:text-[19px]">
              {BRAND_CONFIG.fufuTagline}
            </p>
            <p className="mt-4 max-w-[400px] text-[14.5px] leading-[1.65] text-[#FAF8F4]/80">
              Two smooth wraps of fresh fufu, thick leafy egusi soup, and tender
              ponmo — priced cleanly so every student plate hits right.
            </p>

            {/* Live Delivery · ₦1,000 / Dine-In · ₦800 Toggle */}
            <div className="mt-8 grid w-full max-w-[360px] grid-cols-2 border border-[#FAF8F4]/30 bg-[#9E0B0B]/50 p-1">
              <button
                type="button"
                onClick={() => setComboMode('delivery')}
                className={`font-mono-tabular cursor-pointer py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                  isDelivery
                    ? 'bg-[#FFFDF9] text-[#141110]'
                    : 'text-[#FAF8F4]/85 hover:text-[#FAF8F4]'
                }`}
              >
                Delivery · ₦1,000
              </button>
              <button
                type="button"
                onClick={() => setComboMode('dine-in')}
                className={`font-mono-tabular cursor-pointer py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                  !isDelivery
                    ? 'bg-[#FFFDF9] text-[#141110]'
                    : 'text-[#FAF8F4]/85 hover:text-[#FAF8F4]'
                }`}
              >
                Dine-In · ₦800
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddCombo(comboMode)}
              className="mt-4 w-full max-w-[360px] cursor-pointer border border-[#141110] bg-[#141110] px-7 py-4 text-[13.5px] font-semibold tracking-[0.02em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#FFFDF9] hover:text-[#141110]"
            >
              Add Combo to Bag — ₦{comboTotal.toLocaleString('en-NG')}
            </button>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};

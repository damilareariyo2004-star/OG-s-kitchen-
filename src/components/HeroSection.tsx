import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BRAND_CONFIG, BRAND_MEDIA, MARQUEE_ITEMS } from '../data/menuConfig';
import { DishImage, EditorialEase } from './BrandPrimitives';

interface HeroSectionProps {
  ready: boolean;
  onScrollToMenu: () => void;
  onScrollToCombo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  onScrollToMenu,
  onScrollToCombo,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <>
      <section
        id="top"
        ref={heroRef}
        className="relative flex items-center overflow-hidden bg-[#FAF8F4] py-8 sm:py-10 lg:min-h-[calc(100svh-68px)] lg:max-h-[800px] lg:py-8"
      >
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
          {/* Left Column */}
          <div className="order-1 flex flex-col lg:col-span-7 lg:pr-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: EditorialEase }}
              className="mb-4 flex items-center gap-2 md:hidden"
            >
              <span className="animate-status-dot h-[7px] w-[7px] rounded-full bg-[#257942]" />
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-[#635B54]">
                Open · {BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} min fresh prep
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EditorialEase }}
              className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#635B54] sm:text-[11px]"
            >
              {BRAND_CONFIG.audienceLabel.toUpperCase()} &nbsp;·&nbsp;{' '}
              {BRAND_CONFIG.location.toUpperCase()}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EditorialEase }}
              className="font-display mt-5 text-[clamp(3.2rem,8.4vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[#141110]"
            >
              The Aroma
              <br />
              <span className="relative inline-block pb-2 italic">
                Calls.
                <svg
                  viewBox="0 0 260 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="pointer-events-none absolute -bottom-0.5 left-0 h-[14px] w-full sm:h-[18px]"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M4 15.5C58 4.5 162 2.5 256 12.5"
                    stroke="#F4B400"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      ready
                        ? { pathLength: 1, opacity: 1 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={{
                      duration: 0.9,
                      delay: 0.55,
                      ease: EditorialEase,
                    }}
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.72, delay: 0.24, ease: EditorialEase }}
              className="mt-6 max-w-[490px] text-[15.5px] leading-[1.68] text-[#635B54] sm:text-[16.5px]"
            >
              Freshly simmered catfish pepper soup, rich egusi with smooth fufu,
              and grilled plates — cooked to order in{' '}
              <span className="font-semibold text-[#141110]">40–45 minutes</span>.
              Delivery anytime, or pull up to the lounge.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.72, delay: 0.34, ease: EditorialEase }}
              className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7"
            >
              <button
                type="button"
                onClick={onScrollToMenu}
                className="w-full cursor-pointer bg-[#C81010] px-8 py-4 text-center text-[13.5px] font-semibold tracking-[0.02em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#9E0B0B] sm:w-auto"
              >
                Explore Menu
              </button>

              <button
                type="button"
                onClick={onScrollToCombo}
                className="group cursor-pointer border-b border-[#141110] pb-1 text-[13.5px] font-semibold text-[#141110] transition-colors hover:border-[#C81010] hover:text-[#C81010]"
              >
                Order the ₦1,000 Combo{' '}
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: EditorialEase }}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5DFD7] pt-5"
            >
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#635B54]">
                DELIVERY ANYTIME
              </span>
              <span className="text-[#C81010]" aria-hidden="true">·</span>
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#635B54]">
                40–45 MIN FRESH COOK
              </span>
              <span className="text-[#C81010]" aria-hidden="true">·</span>
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#635B54]">
                WHATSAPP CHECKOUT
              </span>
            </motion.div>
          </div>

          {/* Right Column: Fits cleanly above the fold on laptops */}
          <div className="order-2 relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={
                ready
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.97, y: 18 }
              }
              transition={{ duration: 0.85, delay: 0.16, ease: EditorialEase }}
              className="relative mx-auto w-full max-w-[440px] lg:max-w-[460px]"
            >
              <div className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-full w-full border border-[#E5DFD7] sm:block" />

              <div className="relative aspect-[4/5] w-full max-h-[600px] overflow-hidden border border-[#141110]/10 bg-[#1D1816]">
                <motion.div style={{ y: photoY }} className="h-[110%] w-full -mt-[5%]">
                  <DishImage
                    src={BRAND_MEDIA.heroCatfish}
                    alt="Steaming whole catfish pepper soup served in a matte charcoal ceramic bowl at OG's Kitchen"
                    initials="CP"
                    fallbackLabel="CATFISH PEPPER SOUP"
                    objectPosition="object-center"
                    loading="eager"
                    className="h-full w-full"
                    imgClassName="scale-[1.03]"
                  />
                </motion.div>

                {/* Subtle inner dark edge vignette */}
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(20,17,16,0.35)]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141110]/65 to-transparent" />

                {/* Compact pill badge pinned bottom-left INSIDE the photo frame */}
                <div className="absolute bottom-4 left-4 inline-flex w-fit flex-col border border-[#FAF8F4]/15 bg-[#141110]/92 px-3.5 py-2.5 text-[#FAF8F4] backdrop-blur-sm">
                  <span className="font-mono-tabular text-[9px] font-medium uppercase tracking-[0.2em] text-[#C81010]">
                    SIGNATURE CATCH
                  </span>
                  <span className="font-mono-tabular mt-0.5 text-[11.5px] font-semibold tracking-[0.06em] text-[#FAF8F4]">
                    PREP: {BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} MINS
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Slow Marquee Ticker Strip */}
      <div
        className="marquee-wrapper relative overflow-hidden border-y border-[#1F1A18] bg-[#141110] py-3.5 text-[#FAF8F4]"
        aria-label="OG's Kitchen highlights"
      >
        <div className="animate-marquee flex items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex shrink-0 items-center"
              >
                <span className="font-mono-tabular px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF8F4]/92">
                  {item}
                </span>
                <span
                  className="inline-block h-[4px] w-[4px] rounded-full bg-[#C81010]"
                  aria-hidden="true"
                />
              </span>
            )
          )}
        </div>
      </div>
    </>
  );
};

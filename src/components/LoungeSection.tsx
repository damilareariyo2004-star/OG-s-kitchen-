import React, { useState } from 'react';
import { BRAND_CONFIG, BRAND_MEDIA } from '../data/menuConfig';
import { DishImage, IconCheck, MotionReveal } from './BrandPrimitives';

export const LoungeSection: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <section
      id="lounge"
      className="relative overflow-hidden bg-[#141110] py-20 text-[#FAF8F4] sm:py-28 lg:py-32"
    >
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.045]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(200,16,16,0.32) 0%, rgba(20,17,16,0) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Lounge Main + Dual Secondary Cards */}
          <MotionReveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3">
              {/* Main Feature Card: /images/bbq.jpg */}
              <div className="relative col-span-12 aspect-[16/10] overflow-hidden border border-[#2C2623] bg-[#1C1816]">
                <DishImage
                  src={BRAND_MEDIA.loungeMain}
                  alt="Charcoal-grilled whole fish BBQ glazed in house pepper sauce with roasted plantain"
                  initials="BQ"
                  fallbackLabel="BBQ GRILL"
                  objectPosition="object-center"
                  className="h-full w-full"
                  imgClassName="brightness-[0.92] contrast-[1.04] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono-tabular text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF8F4]">
                    EVENING TABLE · HOT OFF THE GRILL
                  </span>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#F4B400]">
                    01
                  </span>
                </div>
              </div>

              {/* Left Secondary Card: /images/goat-meat-peppersoup.jpg (graceful fallback until dropped in) */}
              <div className="relative col-span-6 aspect-[4/3] overflow-hidden border border-[#2C2623] bg-[#1C1816]">
                <DishImage
                  src={BRAND_MEDIA.loungeSecondaryLeft}
                  alt="Goat meat pepper soup simmered to order"
                  initials="GM"
                  fallbackLabel="GOAT PEPPER SOUP"
                  objectPosition="object-center"
                  className="h-full w-full"
                  imgClassName="brightness-[0.9] contrast-[1.06] transition-transform duration-700 hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="font-mono-tabular absolute bottom-2.5 left-3 text-[9px] uppercase tracking-[0.16em] text-[#FAF8F4]/90">
                  SIMMERED TO ORDER
                </span>
              </div>

              {/* Right Secondary Card: /images/asun-peppersoup.jpg */}
              <div className="relative col-span-6 aspect-[4/3] overflow-hidden border border-[#2C2623] bg-[#1C1816]">
                <DishImage
                  src={BRAND_MEDIA.loungeSecondaryRight}
                  alt="Smoky Asun pepper soup served hot"
                  initials="AP"
                  fallbackLabel="ASUN PEPPER SOUP"
                  objectPosition="object-center"
                  className="h-full w-full"
                  imgClassName="brightness-[0.9] contrast-[1.06] transition-transform duration-700 hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="font-mono-tabular absolute bottom-2.5 left-3 text-[9px] uppercase tracking-[0.16em] text-[#FAF8F4]/90">
                  40–45 MIN FRESH POT
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[#B8AEA5]">
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.18em]">
                DSTV &nbsp;·&nbsp; PS4 &nbsp;·&nbsp; COLD DRINKS
              </span>
              <span className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#C81010]">
                DINE-IN
              </span>
            </div>
          </MotionReveal>

          {/* Right: Editorial story + structured hairline info table */}
          <MotionReveal delay={0.1} className="lg:col-span-6">
            <p className="font-mono-tabular text-[10.5px] uppercase tracking-[0.2em] text-[#C81010]">
              DINE-IN EXPERIENCE
            </p>
            <h2 className="font-display mt-4 text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#FAF8F4]">
              Eat. Watch. Play.
            </h2>
            <p className="mt-5 max-w-[500px] text-[15.5px] leading-[1.7] text-[#B8AEA5] sm:text-[16.5px]">
              OG&apos;s Kitchen isn&apos;t just a delivery plug. Come wait out your
              fresh 40–45 minute cook inside — cold drinks on ice, live{' '}
              <span className="text-[#FAF8F4]">DStv</span> matchdays, and{' '}
              <span className="text-[#FAF8F4]">PS4</span> sessions with the squad.
            </p>

            <dl
              id="visit"
              className="mt-10 divide-y divide-[#2B2522] border-y border-[#2B2522]"
            >
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                <dt className="font-mono-tabular text-[10.5px] uppercase tracking-[0.16em] text-[#8E847B] sm:col-span-4">
                  LOCATION
                </dt>
                <dd className="text-[14.5px] text-[#FAF8F4] sm:col-span-8">
                  {BRAND_CONFIG.location}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                <dt className="font-mono-tabular text-[10.5px] uppercase tracking-[0.16em] text-[#8E847B] sm:col-span-4">
                  HOURS &amp; DELIVERY
                </dt>
                <dd className="sm:col-span-8">
                  <span className="block text-[14.5px] text-[#FAF8F4]">
                    {BRAND_CONFIG.openingStatus}
                  </span>
                  <span className="font-mono-tabular mt-0.5 block text-[11px] text-[#8E847B]">
                    {BRAND_CONFIG.prepSubline}
                  </span>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                <dt className="font-mono-tabular text-[10.5px] uppercase tracking-[0.16em] text-[#8E847B] sm:col-span-4">
                  HANGOUT
                </dt>
                <dd className="text-[14.5px] text-[#FAF8F4] sm:col-span-8">
                  Live DStv Screening &amp; PS4 Console Setup
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
                <dt className="font-mono-tabular text-[10.5px] uppercase tracking-[0.16em] text-[#8E847B] sm:col-span-4">
                  DIRECT LINE
                </dt>
                <dd className="flex flex-wrap items-center justify-between gap-3 sm:col-span-8">
                  <a
                    href={`tel:${BRAND_CONFIG.whatsappNumber}`}
                    className="font-mono-tabular text-[14.5px] text-[#FAF8F4] transition-colors hover:text-[#F4B400]"
                  >
                    {BRAND_CONFIG.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="font-mono-tabular inline-flex cursor-pointer items-center gap-1.5 border border-[#3B3431] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#FAF8F4]/85 transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
                  >
                    {copiedPhone ? (
                      <>
                        <IconCheck className="h-3 w-3 text-[#4ADE80]" />
                        Copied
                      </>
                    ) : (
                      'Copy'
                    )}
                  </button>
                </dd>
              </div>
            </dl>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};

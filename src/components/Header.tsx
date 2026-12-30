import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND_CONFIG } from '../data/menuConfig';
import { formatNaira } from '../utils/receipt';
import { BrandLogo, IconBag } from './BrandPrimitives';

interface HeaderProps {
  cartCount: number;
  cartTotal: number;
  bagPulseKey: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#combo', label: '₦1,000 Combo' },
  { href: '#lounge', label: 'The Lounge' },
  { href: '#visit', label: 'Visit' },
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  cartTotal,
  bagPulseKey,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasItems = cartCount > 0;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E5DFD7] bg-[#FAF8F4]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAF8F4]/96'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Real red OG PNG logo + compact lockup */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="OG's Kitchen home"
        >
          <BrandLogo
            variant="red"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:-translate-y-0.5 md:h-10"
            alt="OG's Kitchen monogram"
          />
          <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-[#141110]">
            {BRAND_CONFIG.name}
          </span>
        </a>

        {/* Center (desktop): Minimal text links with animated bottom hairline */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium tracking-[-0.005em] text-[#141110]/85 transition-colors hover:text-[#141110]"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#C81010] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right: Live status chip + Bag counter */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-2 md:flex">
            <span className="animate-status-dot h-[7px] w-[7px] rounded-full bg-[#257942]" />
            <span className="font-mono-tabular text-[10.5px] uppercase tracking-[0.06em] text-[#635B54]">
              Open · {BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} min fresh prep
            </span>
          </div>

          <motion.button
            key={bagPulseKey}
            initial={bagPulseKey > 0 ? { scale: 1.08 } : false}
            animate={{ scale: 1 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            type="button"
            onClick={onOpenCart}
            className={`font-mono-tabular flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 sm:px-4 ${
              hasItems
                ? 'border-[#141110] bg-[#141110] text-[#FAF8F4] hover:border-[#C81010] hover:bg-[#C81010]'
                : 'border-[#141110] bg-transparent text-[#141110] hover:bg-[#141110] hover:text-[#FAF8F4]'
            }`}
            aria-label={`Open order receipt bag, ${cartCount} items`}
          >
            <IconBag className="h-3.5 w-3.5" />
            <span>BAG [{cartCount}]</span>
            {hasItems && (
              <span className="hidden border-l border-[#FAF8F4]/25 pl-2 sm:inline">
                {formatNaira(cartTotal)}
              </span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG, MENU_CATEGORIES, MENU_ITEMS } from '../data/menuConfig';
import type { CartItem, MenuCategoryId, MenuItem } from '../types';
import { formatNaira } from '../utils/receipt';
import { DishImage, EditorialEase, SpiceDots } from './BrandPrimitives';

interface MenuSectionProps {
  cart: CartItem[];
  onQuickAdd: (item: MenuItem) => void;
  onUpdateSimpleQty: (menuItemId: string, delta: number) => void;
  onSelectDish: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  cart,
  onQuickAdd,
  onUpdateSimpleQty,
  onSelectDish,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuCategoryId, number> = {
      all: MENU_ITEMS.length,
      'pepper-soup': 0,
      swallows: 0,
      rice: 0,
      grills: 0,
    };
    MENU_ITEMS.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const getItemQuantityInCart = (menuItemId: string): number =>
    cart
      .filter((c) => c.menuItem.id === menuItemId)
      .reduce((sum, c) => sum + c.quantity, 0);

  return (
    <section id="menu" className="bg-[#FAF8F4] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Header + Spice Legend + Subtle Sample prices pill */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD7] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-[10.5px] uppercase tracking-[0.2em] text-[#C81010]">
              THE LEDGER &nbsp;·&nbsp; {BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} MIN FRESH COOK
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,5vw,3.9rem)] font-bold leading-[1.0] tracking-[-0.03em] text-[#141110]">
              From the Pot
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <SpiceDots level={1} showLabel />
              <SpiceDots level={2} showLabel />
              <SpiceDots level={3} showLabel />
            </div>

            {BRAND_CONFIG.isDemoPricing && (
              <span className="font-mono-tabular border border-[#E5DFD7] bg-[#F2EDE4] px-2.5 py-1 text-[10px] tracking-[0.06em] text-[#635B54]">
                Sample prices
              </span>
            )}
          </div>
        </div>

        {/* Underline Filter Tabs with sliding #C81010 underline */}
        <div className="no-scrollbar -mx-5 mt-2 flex items-center gap-6 overflow-x-auto border-b border-[#E5DFD7] px-5 sm:mx-0 sm:gap-9 sm:px-0">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-4 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#141110]'
                    : 'text-[#635B54] hover:text-[#141110]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono-tabular ml-1.5 text-[11px] ${
                    isActive ? 'text-[#C81010]' : 'text-[#9A9086]'
                  }`}
                >
                  ({categoryCounts[cat.id]})
                </span>

                {isActive && (
                  <motion.span
                    layoutId="menu-tab-underline"
                    transition={{ duration: 0.34, ease: EditorialEase }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#C81010]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Editorial Ledger Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EditorialEase }}
            className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-14"
          >
            {filteredItems.map((item) => {
              const qty = getItemQuantityInCart(item.id);

              return (
                <article
                  key={item.id}
                  className="group relative flex items-start gap-4 border-b border-[#E5DFD7] py-6 transition-colors duration-200 hover:bg-[#F2EDE4]/55 sm:gap-5 sm:px-2"
                >
                  <button
                    type="button"
                    onClick={() => onSelectDish(item)}
                    className="flex min-w-0 flex-1 cursor-pointer items-start gap-4 text-left focus:outline-none sm:gap-5"
                    aria-label={`Customize ${item.name}`}
                  >
                    {/* Crisp 72x72 rounded-[3px] thumbnail */}
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[3px] bg-[#1D1816]">
                      <DishImage
                        src={item.image}
                        alt={item.name}
                        initials={item.initials}
                        objectPosition={item.objectPosition}
                        compact
                        className="h-full w-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="font-display text-[17.5px] font-semibold leading-tight tracking-[-0.02em] text-[#141110] transition-colors group-hover:text-[#C81010] sm:text-[18.5px]">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <span className="font-mono-tabular border border-[#E5DFD7] bg-[#FAF8F4] px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-[#635B54]">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.52] text-[#635B54]">
                        {item.description}
                      </p>

                      <div className="mt-2.5 flex items-center gap-3">
                        <SpiceDots level={item.spiceLevel} />
                        <span className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-[#8E847B]">
                          Customize ↗
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex shrink-0 flex-col items-end justify-between self-stretch pl-2">
                    <div className="text-right">
                      <span className="font-mono-tabular block text-[14.5px] font-semibold text-[#141110] sm:text-[15px]">
                        {item.isFeaturedCombo
                          ? '₦1,000*'
                          : formatNaira(item.price)}
                      </span>
                      {item.isFeaturedCombo && (
                        <span className="font-mono-tabular block text-[9.5px] text-[#635B54]">
                          w/ pack
                        </span>
                      )}
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className="mt-3 flex h-8 w-8 cursor-pointer items-center justify-center border border-[#141110] bg-transparent font-mono-tabular text-[16px] leading-none text-[#141110] transition-colors duration-200 hover:border-[#C81010] hover:bg-[#C81010] hover:text-[#FAF8F4]"
                        aria-label={`Quick add ${item.name} to receipt`}
                      >
                        +
                      </button>
                    ) : (
                      <div className="mt-3 inline-flex items-center border border-[#141110] bg-[#141110] text-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateSimpleQty(item.id, -1)}
                          className="flex h-8 w-7 cursor-pointer items-center justify-center font-mono-tabular text-[15px] transition-colors hover:bg-[#C81010]"
                          aria-label={`Remove one ${item.name}`}
                        >
                          −
                        </button>
                        <span className="font-mono-tabular min-w-[24px] px-1 text-center text-[12px] font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateSimpleQty(item.id, 1)}
                          className="flex h-8 w-7 cursor-pointer items-center justify-center font-mono-tabular text-[15px] transition-colors hover:bg-[#C81010]"
                          aria-label={`Add one more ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-col justify-between gap-2 text-[#635B54] sm:flex-row sm:items-center">
          <p className="font-mono-tabular text-[10.5px] uppercase tracking-[0.12em]">
            * Fufu &amp; Egusi = ₦500 + Ponmo ₦300 + ₦{BRAND_CONFIG.takeawayPackFee} Takeaway Pack = ₦1,000 (Dine-In: ₦800)
          </p>
          <p className="font-mono-tabular text-[10.5px] uppercase tracking-[0.12em]">
            Tap any dish to add protein or spice note
          </p>
        </div>
      </div>
    </section>
  );
};

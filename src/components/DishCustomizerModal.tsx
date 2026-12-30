import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BRAND_CONFIG,
  PROTEIN_ADDONS,
  SPICE_PREFERENCES,
} from '../data/menuConfig';
import type { MenuItem, ProteinAddon, SpicePreference } from '../types';
import { formatNaira } from '../utils/receipt';
import {
  DishImage,
  EditorialEase,
  IconCheck,
  IconClose,
  SpiceDots,
} from './BrandPrimitives';

interface DishCustomizerModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onConfirm: (payload: {
    menuItem: MenuItem;
    quantity: number;
    addons: ProteinAddon[];
    spicePreference: SpicePreference;
    note: string;
  }) => void;
}

export const DishCustomizerModal: React.FC<DishCustomizerModalProps> = ({
  dish,
  onClose,
  onConfirm,
}) => {
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [spicePreference, setSpicePreference] =
    useState<SpicePreference>('Classic');
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (dish) {
      setSelectedAddonIds([]);
      setSpicePreference(
        dish.spiceLevel <= 1
          ? 'Mild'
          : dish.spiceLevel === 3
            ? 'Extra Hot'
            : 'Classic'
      );
      setNote('');
      setQuantity(1);
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dish, onClose]);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedAddons = PROTEIN_ADDONS.filter((a) =>
    selectedAddonIds.includes(a.id)
  );
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = dish ? dish.price + addonsTotal : 0;
  const totalPrice = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dish) return;
    onConfirm({
      menuItem: dish,
      quantity,
      addons: selectedAddons,
      spicePreference,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customizer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141110]/65 backdrop-blur-[2px]"
          />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ y: '100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.85 }}
            transition={{ duration: 0.36, ease: EditorialEase }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-[560px] flex-col overflow-hidden border border-[#E5DFD7] bg-[#FAF8F4] text-[#141110] sm:max-h-[88vh]"
          >
            <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#1D1816] sm:h-60">
              <DishImage
                src={dish.image}
                alt={dish.name}
                initials={dish.initials}
                fallbackLabel="IMAGE PENDING"
                objectPosition={dish.objectPosition}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141110]/65 via-transparent to-[#141110]/20" />

              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#FAF8F4]/30 bg-[#141110]/85 text-[#FAF8F4] backdrop-blur-sm transition-colors hover:bg-[#C81010]"
                aria-label="Close customizer"
              >
                <IconClose className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-[#FAF8F4]">
                <span className="font-mono-tabular border border-[#FAF8F4]/25 bg-[#141110]/80 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em]">
                  Fresh Prep: {BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} mins
                </span>
                <SpiceDots level={dish.spiceLevel} showLabel dark />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="customizer-title"
                  className="font-display text-[25px] font-bold leading-[1.1] tracking-[-0.025em] text-[#141110] sm:text-[28px]"
                >
                  {dish.name}
                </h3>
                <span className="font-mono-tabular shrink-0 text-[18px] font-semibold text-[#C81010]">
                  {formatNaira(dish.price)}
                </span>
              </div>

              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#635B54]">
                {dish.description}
              </p>

              {dish.isFeaturedCombo && dish.comboBreakdown && (
                <div className="mt-4 border border-dashed border-[#C8BFB3] bg-[#FFFDF9] px-4 py-3 font-mono-tabular text-[11.5px] text-[#635B54]">
                  Includes: 2 Fufu + Egusi ({formatNaira(dish.comboBreakdown.itemPrice)}) +{' '}
                  {dish.comboBreakdown.proteinLabel} (
                  {formatNaira(dish.comboBreakdown.proteinPrice)}). Delivery &amp;
                  pickup add ₦{BRAND_CONFIG.takeawayPackFee} takeaway pack on
                  receipt.
                </div>
              )}

              <div className="mt-7 border-t border-[#E5DFD7] pt-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <p className="font-mono-tabular text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141110]">
                    Protein &amp; Extra Add-ons
                  </p>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-[#635B54]">
                    Optional
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PROTEIN_ADDONS.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left transition-colors ${
                          checked
                            ? 'border-[#141110] bg-[#141110] text-[#FAF8F4]'
                            : 'border-[#E5DFD7] bg-[#FFFDF9] text-[#141110] hover:border-[#141110]/60'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-[13.5px] font-medium">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                              checked
                                ? 'border-[#C81010] bg-[#C81010] text-[#FAF8F4]'
                                : 'border-[#BFB6AA]'
                            }`}
                          >
                            {checked && <IconCheck className="h-2.5 w-2.5" />}
                          </span>
                          {addon.label}
                        </span>
                        <span
                          className={`font-mono-tabular text-[12px] ${
                            checked ? 'text-[#FAF8F4]/85' : 'text-[#635B54]'
                          }`}
                        >
                          +{formatNaira(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5DFD7] pt-5">
                <p className="font-mono-tabular mb-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141110]">
                  Spice Preference
                </p>
                <div className="grid grid-cols-3 border border-[#E5DFD7] bg-[#FFFDF9]">
                  {SPICE_PREFERENCES.map((pref) => {
                    const active = spicePreference === pref;
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setSpicePreference(pref)}
                        className={`cursor-pointer border-r border-[#E5DFD7] py-2.5 text-[12.5px] font-medium transition-colors last:border-r-0 ${
                          active
                            ? 'bg-[#C81010] text-[#FAF8F4]'
                            : 'text-[#635B54] hover:bg-[#F2EDE4] hover:text-[#141110]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5DFD7] pt-5">
                <label
                  htmlFor="kitchen-note"
                  className="font-mono-tabular mb-2 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141110]"
                >
                  Kitchen Note
                </label>
                <input
                  id="kitchen-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., extra uziza leaves, light oil, no onions"
                  className="w-full border-b border-[#BFB6AA] bg-transparent py-2.5 text-[14px] text-[#141110] placeholder:text-[#9A9086] focus:border-[#C81010] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 border-t border-[#E5DFD7] bg-[#FFFDF9] px-5 py-4 sm:px-7">
              <div className="flex items-center border border-[#141110]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-10 cursor-pointer items-center justify-center font-mono-tabular text-[17px] text-[#141110] transition-colors hover:bg-[#F2EDE4]"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="font-mono-tabular min-w-[30px] text-center text-[13.5px] font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-12 w-10 cursor-pointer items-center justify-center font-mono-tabular text-[17px] text-[#141110] transition-colors hover:bg-[#F2EDE4]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="submit"
                className="font-mono-tabular flex-1 cursor-pointer bg-[#C81010] px-5 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#FAF8F4] transition-colors hover:bg-[#9E0B0B]"
              >
                Add to Receipt — {formatNaira(totalPrice)}
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
};

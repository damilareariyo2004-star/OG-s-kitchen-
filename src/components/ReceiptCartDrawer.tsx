import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG } from '../data/menuConfig';
import type { CartItem, OrderType } from '../types';
import {
  buildReceiptText,
  buildWhatsAppUrl,
  formatNaira,
  formatReadyWindow,
  getGrandTotal,
  getPackFeeTotal,
  getTakeawayPackCount,
  getUnitTotal,
} from '../utils/receipt';
import {
  EditorialEase,
  IconCheck,
  IconClose,
  IconWhatsApp,
} from './BrandPrimitives';

interface ReceiptCartDrawerProps {
  open: boolean;
  items: CartItem[];
  orderType: OrderType;
  onChangeOrderType: (t: OrderType) => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onClose: () => void;
}

const ORDER_TABS: { id: OrderType; label: string; sub: string }[] = [
  { id: 'delivery', label: 'Delivery', sub: 'Anytime · +₦200 pack' },
  { id: 'pickup', label: 'Pickup', sub: '+₦200 pack' },
  { id: 'dine-in', label: 'Dine-In', sub: 'Lounge · ₦0 pack' },
];

export const ReceiptCartDrawer: React.FC<ReceiptCartDrawerProps> = ({
  open,
  items,
  orderType,
  onChangeOrderType,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onClose,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [extraNote, setExtraNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const readyWindow = formatReadyWindow(now);
  const packCount = getTakeawayPackCount(items, orderType);
  const packFee = getPackFeeTotal(items, orderType);
  const grandTotal = getGrandTotal(items, orderType);

  const receiptText = buildReceiptText({
    items,
    orderType,
    customerName,
    address,
    extraNote,
    readyWindow,
  });

  const handleCopyReceipt = async () => {
    try {
      await navigator.clipboard.writeText(receiptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleSendWhatsApp = () => {
    if (items.length === 0) return;
    window.open(buildWhatsAppUrl(receiptText), '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order receipt drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141110]/60 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: EditorialEase }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-[#F2EDE4]"
          >
            <div className="flex h-full flex-col overflow-hidden bg-[#FFFDF9] text-[#141110] sm:border-l sm:border-[#E5DFD7]">
              <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.028]" />

              {/* Receipt Header */}
              <div className="relative z-10 shrink-0 border-b border-dashed border-[#C8BFB3] px-5 pb-4 pt-5 sm:px-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono-tabular text-[13px] font-semibold tracking-[0.2em] text-[#141110]">
                      {BRAND_CONFIG.name.toUpperCase()}
                    </p>
                    <p className="font-mono-tabular mt-0.5 text-[10px] tracking-[0.24em] text-[#635B54]">
                      ORDER RECEIPT
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {items.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="font-mono-tabular cursor-pointer px-2 py-1 text-[10px] uppercase tracking-[0.1em] text-[#635B54] underline-offset-2 hover:text-[#C81010] hover:underline"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#E5DFD7] text-[#141110] transition-colors hover:border-[#141110] hover:bg-[#141110] hover:text-[#FAF8F4]"
                      aria-label="Close receipt drawer"
                    >
                      <IconClose className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Order Type Segmented Toggle */}
                <div className="mt-4 grid grid-cols-3 border border-[#E5DFD7] bg-[#FAF8F4]">
                  {ORDER_TABS.map((tab) => {
                    const active = orderType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => onChangeOrderType(tab.id)}
                        className={`cursor-pointer border-r border-[#E5DFD7] px-2 py-2.5 text-center transition-colors last:border-r-0 ${
                          active
                            ? 'bg-[#141110] text-[#FAF8F4]'
                            : 'text-[#635B54] hover:bg-[#F2EDE4] hover:text-[#141110]'
                        }`}
                      >
                        <span className="block text-[12px] font-semibold">
                          {tab.label}
                        </span>
                        <span
                          className={`font-mono-tabular mt-0.5 block text-[8.5px] ${
                            active ? 'text-[#FAF8F4]/75' : 'text-[#8E847B]'
                          }`}
                        >
                          {tab.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Fresh-Prep Ready Estimator */}
                <div className="mt-3.5 flex items-center justify-between border border-[#E5DFD7] bg-[#FAF8F4] px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="animate-status-dot h-[6px] w-[6px] rounded-full bg-[#257942]" />
                    <span className="font-mono-tabular text-[9.5px] uppercase tracking-[0.08em] text-[#635B54]">
                      Cooked fresh ({BRAND_CONFIG.prepTimeMin}–{BRAND_CONFIG.prepTimeMax} min)
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[10.5px] font-semibold text-[#141110]">
                    {readyWindow}
                  </span>
                </div>
              </div>

              {/* Scrollable Itemized Receipt Body */}
              <div className="relative z-10 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                    <p className="font-mono-tabular text-[10.5px] uppercase tracking-[0.2em] text-[#8E847B]">
                      --- EMPTY TICKET ---
                    </p>
                    <p className="font-display mt-3 text-xl font-semibold text-[#141110]">
                      Your pot is empty.
                    </p>
                    <p className="mt-2 max-w-[240px] text-[13.5px] leading-relaxed text-[#635B54]">
                      Add catfish pepper soup, the ₦1,000 Fufu &amp; Egusi Combo, or grilled BBQ to print your WhatsApp receipt.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-6 cursor-pointer border border-[#141110] px-5 py-2.5 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#141110] transition-colors hover:bg-[#141110] hover:text-[#FAF8F4]"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <div className="font-mono-tabular">
                    <ul className="space-y-4">
                      {items.map((item) => {
                        const lineTotal = getUnitTotal(item) * item.quantity;
                        const isCombo =
                          item.isPreBundledCombo && item.menuItem.comboBreakdown;

                        return (
                          <li
                            key={item.cartKey}
                            className="border-b border-dashed border-[#DFD8CE] pb-4 last:border-b-0"
                          >
                            {isCombo && item.menuItem.comboBreakdown ? (
                              <div className="space-y-1 text-[12px]">
                                <div className="flex items-baseline gap-2">
                                  <span className="shrink-0 font-semibold text-[#141110]">
                                    {item.quantity > 1 ? `${item.quantity}x ` : ''}
                                    {item.menuItem.comboBreakdown.itemLabel}
                                  </span>
                                  <span className="receipt-leader h-3 flex-1" />
                                  <span className="shrink-0 font-medium">
                                    {formatNaira(
                                      item.menuItem.comboBreakdown.itemPrice *
                                        item.quantity
                                    )}
                                  </span>
                                </div>
                                <div className="flex items-baseline gap-2 pl-3 text-[11px] text-[#635B54]">
                                  <span className="shrink-0">
                                    • {item.menuItem.comboBreakdown.proteinLabel} (+
                                    {formatNaira(
                                      item.menuItem.comboBreakdown.proteinPrice *
                                        item.quantity
                                    )}
                                    )
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-baseline gap-2 text-[12.5px]">
                                <span className="max-w-[65%] font-semibold leading-snug text-[#141110]">
                                  {item.quantity}x {item.menuItem.name}
                                </span>
                                <span className="receipt-leader h-3 flex-1" />
                                <span className="shrink-0 font-semibold text-[#141110]">
                                  {formatNaira(lineTotal)}
                                </span>
                              </div>
                            )}

                            {(item.addons.length > 0 ||
                              item.spicePreference !== 'Classic' ||
                              item.note) && (
                              <div className="mt-1.5 space-y-0.5 pl-3 text-[10.5px] text-[#635B54]">
                                {item.addons.length > 0 && (
                                  <p>
                                    •{' '}
                                    {item.addons
                                      .map(
                                        (a) =>
                                          `${a.label} (+${formatNaira(a.price)})`
                                      )
                                      .join(', ')}
                                  </p>
                                )}
                                {item.spicePreference !== 'Classic' && (
                                  <p>Spice: {item.spicePreference}</p>
                                )}
                                {item.note && (
                                  <p className="italic">&ldquo;{item.note}&rdquo;</p>
                                )}
                              </div>
                            )}

                            <div className="mt-2.5 flex items-center justify-between pl-3">
                              <div className="inline-flex items-center border border-[#BFB6AA]">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.cartKey, -1)}
                                  className="flex h-6 w-6 cursor-pointer items-center justify-center text-[13px] transition-colors hover:bg-[#141110] hover:text-[#FAF8F4]"
                                  aria-label={`Decrease quantity of ${item.menuItem.name}`}
                                >
                                  −
                                </button>
                                <span className="min-w-[24px] text-center text-[11px] font-semibold">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.cartKey, 1)}
                                  className="flex h-6 w-6 cursor-pointer items-center justify-center text-[13px] transition-colors hover:bg-[#141110] hover:text-[#FAF8F4]"
                                  aria-label={`Increase quantity of ${item.menuItem.name}`}
                                >
                                  +
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.cartKey)}
                                className="cursor-pointer text-[10px] uppercase tracking-[0.12em] text-[#8E847B] transition-colors hover:text-[#C81010]"
                              >
                                Remove
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-4 border-t border-dashed border-[#BFB6AA] pt-3.5 text-[12px]">
                      <div className="flex items-baseline gap-2">
                        <span className="shrink-0 text-[#635B54]">
                          {orderType === 'dine-in'
                            ? 'Takeaway Pack (Dine-In)'
                            : `Takeaway Pack (${packCount}x)`}
                        </span>
                        <span className="receipt-leader h-3 flex-1" />
                        <span className="shrink-0 font-medium text-[#141110]">
                          {formatNaira(packFee)}
                        </span>
                      </div>
                    </div>

                    <div className="my-3.5 border-t-2 border-double border-[#141110]/75" />
                    <div className="flex items-baseline justify-between text-[16px] font-semibold tracking-[0.04em]">
                      <span>TOTAL:</span>
                      <span className="text-[#C81010]">
                        {formatNaira(grandTotal)}
                      </span>
                    </div>

                    <div className="mt-7 space-y-4 border-t border-dashed border-[#C8BFB3] pt-5 font-sans">
                      <p className="font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.16em] text-[#635B54]">
                        Quick Details
                      </p>

                      <div>
                        <label
                          htmlFor="rcpt-name"
                          className="font-mono-tabular block text-[9.5px] uppercase tracking-[0.12em] text-[#635B54]"
                        >
                          Your Name
                        </label>
                        <input
                          id="rcpt-name"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g., Tunde"
                          className="mt-1 w-full border-b border-[#C8BFB3] bg-transparent py-1.5 text-[13.5px] text-[#141110] placeholder:text-[#9A9086] focus:border-[#C81010] focus:outline-none"
                        />
                      </div>

                      {orderType === 'delivery' && (
                        <div>
                          <label
                            htmlFor="rcpt-address"
                            className="font-mono-tabular block text-[9.5px] uppercase tracking-[0.12em] text-[#635B54]"
                          >
                            Delivery Address / Hostel / Landmark
                          </label>
                          <input
                            id="rcpt-address"
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="e.g., Opposite Sunshine Pizza, Room 12"
                            className="mt-1 w-full border-b border-[#C8BFB3] bg-transparent py-1.5 text-[13.5px] text-[#141110] placeholder:text-[#9A9086] focus:border-[#C81010] focus:outline-none"
                          />
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="rcpt-note"
                          className="font-mono-tabular block text-[9.5px] uppercase tracking-[0.12em] text-[#635B54]"
                        >
                          Extra Note (Optional)
                        </label>
                        <input
                          id="rcpt-note"
                          type="text"
                          value={extraNote}
                          onChange={(e) => setExtraNote(e.target.value)}
                          placeholder="Call when outside, extra pepper..."
                          className="mt-1 w-full border-b border-[#C8BFB3] bg-transparent py-1.5 text-[13.5px] text-[#141110] placeholder:text-[#9A9086] focus:border-[#C81010] focus:outline-none"
                        />
                      </div>
                    </div>

                    <p className="mt-5 text-center font-mono-tabular text-[9.5px] uppercase tracking-[0.12em] text-[#8E847B]">
                      Est. ready: {readyWindow} · Fresh cook
                    </p>
                  </div>
                )}
              </div>

              {/* Sticky Drawer Checkout Action with Live Total */}
              {items.length > 0 && (
                <div className="relative z-10 shrink-0 border-t border-dashed border-[#C8BFB3] bg-[#FFFDF9] px-5 pb-6 pt-4 sm:px-6">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#C81010] px-5 py-4 font-mono-tabular text-[13px] font-semibold tracking-[0.04em] text-[#FAF8F4] transition-colors hover:bg-[#9E0B0B]"
                  >
                    <IconWhatsApp className="h-4 w-4" />
                    <span>Send Receipt · {formatNaira(grandTotal)} ↗</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    className="font-mono-tabular mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 border-b border-transparent py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#635B54] transition-colors hover:text-[#141110]"
                  >
                    {copied ? (
                      <>
                        <IconCheck className="h-3.5 w-3.5 text-[#257942]" />
                        <span className="text-[#257942]">Copied ✓</span>
                      </>
                    ) : (
                      <span className="border-b border-[#C8BFB3] pb-0.5">
                        Copy Receipt Text
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

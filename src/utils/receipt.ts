import { BRAND_CONFIG } from '../data/menuConfig';
import type { CartItem, OrderType } from '../types';

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getUnitTotal(item: CartItem): number {
  const addonsTotal = item.addons.reduce((sum, a) => sum + a.price, 0);
  return item.menuItem.price + addonsTotal;
}

export function getFoodSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + getUnitTotal(item) * item.quantity, 0);
}

export function getTakeawayPackCount(items: CartItem[], orderType: OrderType): number {
  if (orderType === 'dine-in') return 0;
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getPackFeeTotal(items: CartItem[], orderType: OrderType): number {
  return getTakeawayPackCount(items, orderType) * BRAND_CONFIG.takeawayPackFee;
}

export function getGrandTotal(items: CartItem[], orderType: OrderType): number {
  return getFoodSubtotal(items) + getPackFeeTotal(items, orderType);
}

export function formatReadyWindow(now: Date): string {
  const minTime = new Date(now.getTime() + BRAND_CONFIG.prepTimeMin * 60 * 1000);
  const maxTime = new Date(now.getTime() + BRAND_CONFIG.prepTimeMax * 60 * 1000);
  const fmt = (d: Date) =>
    d.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  return `${fmt(minTime)} – ${fmt(maxTime)}`;
}

export function getOrderTypeLabel(orderType: OrderType): string {
  if (orderType === 'delivery') return 'Delivery (Anytime)';
  if (orderType === 'pickup') return 'Pickup';
  return 'Dine-In / Lounge';
}

export interface ReceiptPayload {
  items: CartItem[];
  orderType: OrderType;
  customerName: string;
  address: string;
  extraNote: string;
  readyWindow: string;
}

export function buildReceiptText(payload: ReceiptPayload): string {
  const { items, orderType, customerName, address, extraNote, readyWindow } = payload;
  const packFee = getPackFeeTotal(items, orderType);
  const packCount = getTakeawayPackCount(items, orderType);
  const total = getGrandTotal(items, orderType);

  const lines: string[] = [
    `*${BRAND_CONFIG.name.toUpperCase()} — ORDER RECEIPT*`,
    `Order Type: ${getOrderTypeLabel(orderType)}`,
    `Est. Ready: ${readyWindow}`,
    `--------------------------`,
  ];

  items.forEach((item) => {
    const lineTotal = getUnitTotal(item) * item.quantity;
    if (item.isPreBundledCombo && item.menuItem.comboBreakdown) {
      const cb = item.menuItem.comboBreakdown;
      lines.push(
        `${item.quantity}x ${cb.itemLabel} — ${formatNaira(cb.itemPrice * item.quantity)}`
      );
      lines.push(
        `   • ${cb.proteinLabel} (+${formatNaira(cb.proteinPrice * item.quantity)})`
      );
    } else {
      lines.push(`${item.quantity}x ${item.menuItem.name} — ${formatNaira(lineTotal)}`);
    }

    const details: string[] = [];
    if (item.addons.length > 0) {
      details.push(`Add-ons: ${item.addons.map((a) => `${a.label} (+${formatNaira(a.price)})`).join(', ')}`);
    }
    if (item.spicePreference !== 'Classic') {
      details.push(`Spice: ${item.spicePreference}`);
    }
    if (item.note.trim()) {
      details.push(`Note: ${item.note.trim()}`);
    }
    if (details.length > 0) {
      lines.push(`   ${details.join(' | ')}`);
    }
  });

  if (orderType !== 'dine-in' && packCount > 0) {
    lines.push(
      `Takeaway Pack (${packCount}x) — ${formatNaira(packFee)}`
    );
  } else {
    lines.push(`Takeaway Pack — ₦0 (Dine-In)`);
  }

  lines.push(`==========================`);
  lines.push(`*TOTAL: ${formatNaira(total)}*`);
  lines.push(``);

  if (customerName.trim()) {
    lines.push(`Name: ${customerName.trim()}`);
  }
  if (orderType === 'delivery' && address.trim()) {
    lines.push(`Address/Landmark: ${address.trim()}`);
  }
  if (extraNote.trim()) {
    lines.push(`Order Note: ${extraNote.trim()}`);
  }
  lines.push(`Note: Aware of ${BRAND_CONFIG.prepTimeMin}–${BRAND_CONFIG.prepTimeMax} min fresh prep time.`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BRAND_CONFIG.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

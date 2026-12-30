export type SpiceLevel = 0 | 1 | 2 | 3;

export type SpicePreference = 'Mild' | 'Classic' | 'Extra Hot';

export type OrderType = 'delivery' | 'pickup' | 'dine-in';

export type MenuCategoryId =
  | 'all'
  | 'pepper-soup'
  | 'swallows'
  | 'rice'
  | 'grills';

export interface ProteinAddon {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  description: string;
  price: number; // Base food price in NGN (before Takeaway Pack fee)
  spiceLevel: SpiceLevel;
  image: string;
  initials: string;
  objectPosition?: string; // Tailwind object-position class e.g. 'object-center' or 'object-[50%_60%]'
  tag?: string;
  isFeaturedCombo?: boolean;
  comboBreakdown?: {
    itemLabel: string;
    itemPrice: number;
    proteinLabel: string;
    proteinPrice: number;
  };
}

export interface CartItem {
  cartKey: string;
  menuItem: MenuItem;
  quantity: number;
  addons: ProteinAddon[];
  spicePreference: SpicePreference;
  note: string;
  isPreBundledCombo?: boolean;
}

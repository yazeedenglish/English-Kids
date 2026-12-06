import type { AccessoryStyle, BottomStyle, CharacterId, OutfitConfig, TopStyle } from '../types';

export const CHARACTERS: { id: CharacterId; nameAr: string; defaultOutfit: OutfitConfig }[] = [
  {
    id: 'adam',
    nameAr: 'آدم',
    defaultOutfit: {
      character: 'adam',
      topStyle: 'star-polo',
      topColor: '#38BDF8',
      bottomStyle: 'jeans',
      bottomColor: '#3B82F6',
      accessory: 'cap',
    },
  },
  {
    id: 'sara',
    nameAr: 'سارة',
    defaultOutfit: {
      character: 'sara',
      topStyle: 'tshirt',
      topColor: '#FB7185',
      bottomStyle: 'skirt',
      bottomColor: '#A855F7',
      accessory: 'bow',
    },
  },
];

export const TOP_STYLES: { id: TopStyle; labelAr: string }[] = [
  { id: 'tshirt', labelAr: 'تي شيرت' },
  { id: 'striped', labelAr: 'مخطط' },
  { id: 'hoodie', labelAr: 'هودي' },
  { id: 'star-polo', labelAr: 'قميص نجمة' },
];

export const TOP_COLORS: { hex: string; nameAr: string }[] = [
  { hex: '#38BDF8', nameAr: 'أزرق سماوي' },
  { hex: '#FB7185', nameAr: 'وردي مرجاني' },
  { hex: '#FBBF24', nameAr: 'أصفر مشمس' },
  { hex: '#34D399', nameAr: 'أخضر نعناعي' },
  { hex: '#A78BFA', nameAr: 'بنفسجي لطيف' },
  { hex: '#FB923C', nameAr: 'برتقالي' },
];

export const BOTTOM_STYLES: { id: BottomStyle; labelAr: string }[] = [
  { id: 'jeans', labelAr: 'بنطال' },
  { id: 'shorts', labelAr: 'شورت' },
  { id: 'skirt', labelAr: 'تنورة' },
];

export const BOTTOM_COLORS: { hex: string; nameAr: string }[] = [
  { hex: '#3B82F6', nameAr: 'أزرق جينز' },
  { hex: '#A855F7', nameAr: 'بنفسجي' },
  { hex: '#10B981', nameAr: 'أخضر زمردي' },
  { hex: '#F59E0B', nameAr: 'ذهبي دافئ' },
  { hex: '#475569', nameAr: 'رمادي داكن' },
];

export const ACCESSORIES: { id: AccessoryStyle; labelAr: string }[] = [
  { id: 'none', labelAr: 'بدون' },
  { id: 'cap', labelAr: 'قبعة' },
  { id: 'crown', labelAr: 'تاج' },
  { id: 'bow', labelAr: 'فيونكة' },
  { id: 'glasses', labelAr: 'نظارة' },
];

export function getRandomOutfit(character: CharacterId): OutfitConfig {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const allowedBottoms =
    character === 'adam' ? BOTTOM_STYLES.filter((b) => b.id !== 'skirt') : BOTTOM_STYLES;
  const allowedAccessories =
    character === 'adam' ? ACCESSORIES.filter((a) => a.id !== 'bow') : ACCESSORIES;
  return {
    character,
    topStyle: pick(TOP_STYLES).id,
    topColor: pick(TOP_COLORS).hex,
    bottomStyle: pick(allowedBottoms).id,
    bottomColor: pick(BOTTOM_COLORS).hex,
    accessory: pick(allowedAccessories).id,
  };
}

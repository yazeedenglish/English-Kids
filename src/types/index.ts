export type SectionStatus = 'active' | 'coming-soon';

export type SectionIllustrationId =
  | 'vocabulary'
  | 'short-stories'
  | 'writing-coloring'
  | 'games-quizzes';

export interface HubSection {
  id: string;
  titleAr: string;
  descriptionAr: string;
  route: string;
  status: SectionStatus;
  illustration: SectionIllustrationId;
  cardBg: string;
  borderColor: string;
  accentBg: string;
  accentText: string;
  badgeTextAr?: string;
}

export type CharacterId = 'adam' | 'sara';

export type TopStyle = 'tshirt' | 'striped' | 'hoodie' | 'star-polo';
export type BottomStyle = 'jeans' | 'shorts' | 'skirt';
export type AccessoryStyle = 'none' | 'cap' | 'crown' | 'bow' | 'glasses';

export interface OutfitConfig {
  character: CharacterId;
  topStyle: TopStyle;
  topColor: string;
  bottomStyle: BottomStyle;
  bottomColor: string;
  accessory: AccessoryStyle;
}

export interface VocabItem {
  id: string;
  en: string;
  ar: string;
  /** X position (0-1000 SVG coordinate) where the character stands when visiting this object */
  characterX: number;
  /** Y position (0-580 SVG coordinate) where the character's feet rest */
  characterY: number;
  facing: 'left' | 'right';
  /** Star badge anchor inside the SVG room */
  badgeX: number;
  badgeY: number;
  /** Optional accent color used for mini-items in the supermarket shopping cart */
  cartColor?: string;
}

export type RoomId =
  | 'living-room'
  | 'kitchen'
  | 'bedroom'
  | 'bathroom'
  | 'garden'
  | 'classroom'
  | 'zoo'
  | 'supermarket'
  | 'restaurant';

export interface RoomPart {
  partNumber: number;
  partTitleAr: string;
  items: VocabItem[];
}

export interface RoomDefinition {
  id: RoomId;
  titleAr: string;
  isSupermarket?: boolean;
  /** Minimum walkable Y coordinate (0-580) when clicking anywhere in the room */
  floorMinY: number;
  /** Maximum walkable Y coordinate (0-580) */
  floorMaxY: number;
  parts: RoomPart[];
}

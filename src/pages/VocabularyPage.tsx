import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bath,
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  PawPrint,
  RotateCcw,
  Shirt,
  ShoppingCart,
  Sofa,
  Star,
  Trees,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import { CHARACTERS } from '../data/wardrobe';
import { ROOMS, TOTAL_VOCAB_COUNT } from '../data/rooms';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CharacterStudio } from '../components/vocabulary/CharacterStudio';
import { SceneStage } from '../components/vocabulary/scenes/SceneStage';
import { renderLivingRoomContent } from '../components/vocabulary/LivingRoomScene';
import { renderKitchenContent } from '../components/vocabulary/scenes/KitchenScene';
import { renderBedroomContent } from '../components/vocabulary/scenes/BedroomScene';
import { renderBathroomContent } from '../components/vocabulary/scenes/BathroomScene';
import { renderGardenContent } from '../components/vocabulary/scenes/GardenScene';
import { renderClassroomContent } from '../components/vocabulary/scenes/ClassroomScene';
import { renderZooContent } from '../components/vocabulary/scenes/ZooScene';
import { renderZooPart2Content } from '../components/vocabulary/scenes/ZooPart2Scene';
import { renderSupermarketContent } from '../components/vocabulary/scenes/SupermarketScene';
import { renderSupermarketPart2Content } from '../components/vocabulary/scenes/SupermarketPart2Scene';
import { renderRestaurantContent } from '../components/vocabulary/scenes/RestaurantScene';
import { WordCard } from '../components/vocabulary/WordCard';
import { SupermarketCartBar } from '../components/vocabulary/SupermarketCartBar';
import { RoomCelebrationModal } from '../components/vocabulary/RoomCelebrationModal';
import { playCelebrationSound, playDiscoverSound, playPopSound, speakText } from '../utils/audio';
import type { OutfitConfig, RoomId, VocabItem } from '../types';

interface VocabularyPageProps {
  muted: boolean;
}

function RoomIcon({ id }: { id: RoomId }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'living-room':
      return <Sofa className={cls} />;
    case 'kitchen':
      return <UtensilsCrossed className={cls} />;
    case 'bedroom':
      return <BedDouble className={cls} />;
    case 'bathroom':
      return <Bath className={cls} />;
    case 'garden':
      return <Trees className={cls} />;
    case 'classroom':
      return <GraduationCap className={cls} />;
    case 'zoo':
      return <PawPrint className={cls} />;
    case 'supermarket':
      return <ShoppingCart className={cls} />;
    case 'restaurant':
      return <Utensils className={cls} />;
  }
}

export function VocabularyPage({ muted }: VocabularyPageProps) {
  const [outfit, setOutfit] = useLocalStorage<OutfitConfig>(
    'english-kids-outfit-v1',
    CHARACTERS[0].defaultOutfit
  );
  const [discoveredByRoom, setDiscoveredByRoom] = useLocalStorage<Record<string, string[]>>(
    'english-kids-discovered-v2',
    {}
  );

  const [stage, setStage] = useState<'studio' | 'room'>('studio');
  const [activeRoomId, setActiveRoomId] = useState<RoomId>('living-room');
  const [activePartIndex, setActivePartIndex] = useState<number>(0);
  const [selectedItem, setSelectedItem] = useState<VocabItem | null>(null);
  const [characterPos, setCharacterPos] = useState<{
    x: number;
    y: number;
    facing: 'left' | 'right';
  }>({ x: 540, y: 475, facing: 'left' });
  const [hopKey, setHopKey] = useState(0);
  const [cartItems, setCartItems] = useState<VocabItem[]>([]);
  const [celebrationMode, setCelebrationMode] = useState<'none' | 'room' | 'cart'>('none');

  const activeRoomIndex = ROOMS.findIndex((r) => r.id === activeRoomId);
  const activeRoom = ROOMS[activeRoomIndex] ?? ROOMS[0];
  const safePartIndex = Math.min(activePartIndex, activeRoom.parts.length - 1);
  const activePart = activeRoom.parts[safePartIndex] ?? activeRoom.parts[0];

  const storageKey = `${activeRoom.id}-p${activePart.partNumber}`;
  const discoveredIds = discoveredByRoom[storageKey] ?? [];
  const totalPartItems = activePart.items.length;
  const progressPercent =
    totalPartItems > 0 ? Math.round((discoveredIds.length / totalPartItems) * 100) : 0;

  const totalDiscoveredAllRooms = Object.values(discoveredByRoom).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

  // Determine the next destination (next part if available, otherwise next room!)
  const getNextDestination = (): { roomId: RoomId; partIndex: number; labelAr: string } => {
    if (safePartIndex + 1 < activeRoom.parts.length) {
      const nextPart = activeRoom.parts[safePartIndex + 1];
      return {
        roomId: activeRoom.id,
        partIndex: safePartIndex + 1,
        labelAr: `الانتقال إلى ${activeRoom.titleAr} (${nextPart.partTitleAr})`,
      };
    }
    const nextRoom = ROOMS[(activeRoomIndex + 1) % ROOMS.length];
    return {
      roomId: nextRoom.id,
      partIndex: 0,
      labelAr: `الانتقال إلى ${nextRoom.titleAr}`,
    };
  };

  const nextDest = getNextDestination();

  const navigateToRoomPart = (roomId: RoomId, partIdx: number) => {
    setActiveRoomId(roomId);
    setActivePartIndex(partIdx);
    setSelectedItem(null);
    setCelebrationMode('none');
    setCharacterPos({ x: 500, y: 490, facing: 'left' });
  };

  const handleSwitchRoom = (nextId: RoomId) => {
    playPopSound(muted);
    navigateToRoomPart(nextId, 0);
  };

  const handleSwitchPart = (nextPartIdx: number) => {
    if (nextPartIdx < 0 || nextPartIdx >= activeRoom.parts.length) return;
    playPopSound(muted);
    navigateToRoomPart(activeRoom.id, nextPartIdx);
  };

  const handleMoveCharacter = (nextX: number, nextY: number) => {
    playPopSound(muted);
    setCharacterPos((prev) => ({
      x: nextX,
      y: nextY,
      facing: nextX < prev.x ? 'left' : nextX > prev.x ? 'right' : prev.facing,
    }));
    setHopKey((k) => k + 1);
  };

  const handleSelectItem = (item: VocabItem) => {
    setSelectedItem(item);
    setCharacterPos({ x: item.characterX, y: item.characterY, facing: item.facing });
    setHopKey((k) => k + 1);

    if (activeRoom.isSupermarket) {
      setCartItems((prev) => [...prev, item]);
    }

    const isNew = !discoveredIds.includes(item.id);
    if (isNew) {
      const nextIds = [...discoveredIds, item.id];
      setDiscoveredByRoom((prev) => ({ ...prev, [storageKey]: nextIds }));

      if (nextIds.length === totalPartItems) {
        playCelebrationSound(muted);
        setTimeout(() => setCelebrationMode('room'), 500);
      } else {
        playDiscoverSound(muted);
      }
    } else {
      playPopSound(muted);
    }

    // Spoken pronunciation is ALWAYS active (even when SFX mute is on!)
    speakText(item.en, { rate: 0.88 });
  };

  const handleResetRoom = () => {
    playPopSound(muted);
    setDiscoveredByRoom((prev) => ({ ...prev, [storageKey]: [] }));
    if (activeRoom.isSupermarket) {
      setCartItems([]);
    }
    setSelectedItem(null);
    setCelebrationMode('none');
    setCharacterPos({ x: 520, y: 485, facing: 'left' });
  };

  const handleFinishShopping = () => {
    playCelebrationSound(muted);
    setCelebrationMode('cart');
  };

  const renderActiveScene = () => {
    switch (activeRoom.id) {
      case 'living-room':
        return renderLivingRoomContent;
      case 'kitchen':
        return renderKitchenContent;
      case 'bedroom':
        return renderBedroomContent;
      case 'bathroom':
        return renderBathroomContent;
      case 'garden':
        return renderGardenContent;
      case 'classroom':
        return renderClassroomContent;
      case 'zoo':
        return safePartIndex === 1 ? renderZooPart2Content : renderZooContent;
      case 'supermarket':
        return safePartIndex === 1 ? renderSupermarketPart2Content : renderSupermarketContent;
      case 'restaurant':
        return renderRestaurantContent;
    }
  };

  const discoveredItems = activePart.items.filter((item) => discoveredIds.includes(item.id));

  if (stage === 'studio') {
    return (
      <main className="pb-12">
        <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-600 shadow-sm transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>

        <CharacterStudio
          outfit={outfit}
          onChangeOutfit={setOutfit}
          onStartExploring={() => setStage('room')}
          muted={muted}
        />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-5 pb-14 sm:px-6">
      {/* Top Action Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-600 shadow-sm transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <ArrowRight className="h-4 w-4" />
            <span>الرئيسية</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              playPopSound(muted);
              setStage('studio');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-800 shadow-sm transition-all hover:bg-amber-100 active:scale-95 cursor-pointer dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
          >
            <Shirt className="h-4 w-4" />
            <span>تغيير الملابس</span>
          </button>
        </div>

        {/* Discovery Progress Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-2 text-xs font-extrabold text-[var(--indigo)] dark:border-indigo-800/70 dark:bg-indigo-950/40 dark:text-indigo-300 sm:inline-flex">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
            <span>
              المجموع: {totalDiscoveredAllRooms} / {TOTAL_VOCAB_COUNT}
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-sky-200 bg-white px-4 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 text-amber-500">
              <Star className="h-4 w-4 fill-amber-400" />
              <span className="font-display text-sm font-extrabold text-slate-800 dark:text-white">
                {discoveredIds.length} / {totalPartItems}
              </span>
            </div>
            <div className="h-2.5 w-20 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 sm:w-28">
              <div
                className="h-full rounded-full bg-gradient-to-l from-sky-400 to-[var(--indigo)] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {discoveredIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetRoom}
                title="إعادة تقدم المكان"
                aria-label="إعادة تقدم المكان"
                className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 cursor-pointer dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 9 Rooms Switcher Bar */}
      <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible">
        {ROOMS.map((room) => {
          const isCurrent = room.id === activeRoom.id;
          const roomTotal = room.parts.reduce((s, p) => s + p.items.length, 0);
          const roomFound = room.parts.reduce(
            (s, p) => s + (discoveredByRoom[`${room.id}-p${p.partNumber}`]?.length ?? 0),
            0
          );
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => handleSwitchRoom(room.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-extrabold transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[var(--indigo)] bg-gradient-to-l from-sky-500 to-[var(--indigo)] text-white shadow-md shadow-sky-200 dark:shadow-none'
                  : 'border-slate-200 bg-white/90 text-slate-700 hover:border-sky-300 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500'
              }`}
            >
              <RoomIcon id={room.id} />
              <span>{room.titleAr}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                  isCurrent
                    ? 'bg-white/20 text-white'
                    : roomFound === roomTotal
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {roomFound}/{roomTotal}
              </span>
            </button>
          );
        })}
      </div>

      {/* Multi-Part Next / Previous Controls (for Zoo & Supermarket) */}
      {activeRoom.parts.length > 1 && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-sky-200/80 bg-white/90 px-4 py-2.5 shadow-xs dark:border-indigo-800/70 dark:bg-slate-900">
          <button
            type="button"
            disabled={safePartIndex === 0}
            onClick={() => handleSwitchPart(safePartIndex - 1)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all sm:text-sm ${
              safePartIndex === 0
                ? 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
                : 'cursor-pointer bg-sky-50 text-sky-700 hover:bg-sky-100 active:scale-95 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-900/60'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
            <span>الجزء السابق</span>
          </button>

          <div className="flex items-center gap-2 text-center">
            <span className="font-display text-sm font-extrabold text-slate-800 dark:text-white sm:text-base">
              {activeRoom.titleAr} — {activePart.partTitleAr}
            </span>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-extrabold text-[var(--indigo)] dark:bg-indigo-950 dark:text-indigo-300">
              {safePartIndex + 1} / {activeRoom.parts.length}
            </span>
          </div>

          <button
            type="button"
            disabled={safePartIndex === activeRoom.parts.length - 1}
            onClick={() => handleSwitchPart(safePartIndex + 1)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all sm:text-sm ${
              safePartIndex === activeRoom.parts.length - 1
                ? 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
                : 'cursor-pointer bg-gradient-to-l from-sky-500 to-[var(--indigo)] text-white shadow-sm hover:brightness-110 active:scale-95'
            }`}
          >
            <span>الجزء التالي</span>
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main 2D Interactive Walkable Scene */}
      <SceneStage
        titleAr={`${activeRoom.titleAr} - ${activePart.partTitleAr}`}
        items={activePart.items}
        selectedItem={selectedItem}
        discoveredIds={discoveredIds}
        outfit={outfit}
        characterPos={characterPos}
        hopKey={hopKey}
        floorMinY={activeRoom.floorMinY}
        floorMaxY={activeRoom.floorMaxY}
        isSupermarket={activeRoom.isSupermarket}
        cartItems={cartItems}
        onSelectItem={handleSelectItem}
        onMoveCharacter={handleMoveCharacter}
      >
        {renderActiveScene()}
      </SceneStage>

      {/* Clean Bilingual Word Card (NO phonetics, NO sentences, NO Arabic TTS) */}
      <div className="mt-5">
        <WordCard item={selectedItem} />
      </div>

      {/* Supermarket Live Shopping Cart Bar */}
      {activeRoom.isSupermarket && (
        <SupermarketCartBar
          cartItems={cartItems}
          onClearCart={() => {
            playPopSound(muted);
            setCartItems([]);
          }}
          onFinishShopping={handleFinishShopping}
        />
      )}

      {/* Discovered Words Strip — ONLY clicked/discovered words appear here (NO ??? placeholders) */}
      <section className="mt-6 rounded-[2rem] border-2 border-sky-100 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-slate-800 dark:text-white">
            الكلمات التي تعلّمتها هنا ({discoveredItems.length}/{totalPartItems})
          </h3>
        </div>

        {discoveredItems.length === 0 ? (
          <p className="text-sm font-bold text-slate-400 dark:text-slate-500">
            اضغط على الأغراض في الأعلى لتظهر الكلمات التي تتعلمها هنا مع علامة الصح!
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {discoveredItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className={`animate-gentle-pop inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer sm:text-sm ${
                    isSelected
                      ? 'border-[var(--indigo)] bg-indigo-50 text-[var(--indigo)] shadow-sm dark:bg-indigo-950/60 dark:text-indigo-200'
                      : 'border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:border-emerald-400 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="font-english">{item.en}</span>
                  <span className="opacity-60">•</span>
                  <span>{item.ar}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Celebration Modal with Auto-Advance to Next Part / Next Place */}
      {celebrationMode !== 'none' && (
        <RoomCelebrationModal
          titleAr={celebrationMode === 'cart' ? 'تسوق رائع يا بطل!' : 'أحسنت يا بطل!'}
          subtitleAr={
            celebrationMode === 'cart'
              ? `لقد جمعت ${cartItems.length} منتجات في عربة التسوق وتعلّمت أسماءها بالإنجليزية!`
              : `أكملت جميع الكلمات هنا! سننتقل بك الآن إلى ${nextDest.labelAr.replace('الانتقال إلى ', '')}...`
          }
          badgeTextAr={
            celebrationMode === 'cart'
              ? `${cartItems.length} منتجات في السلة`
              : `${totalPartItems} / ${totalPartItems} كلمة مكتشفة`
          }
          nextLabelAr={celebrationMode === 'room' ? nextDest.labelAr : undefined}
          autoAdvanceMs={celebrationMode === 'room' ? 2600 : undefined}
          outfit={outfit}
          onGoNext={
            celebrationMode === 'room'
              ? () => navigateToRoomPart(nextDest.roomId, nextDest.partIndex)
              : undefined
          }
          onKeepExploring={() => setCelebrationMode('none')}
          onResetRoom={handleResetRoom}
        />
      )}
    </main>
  );
}

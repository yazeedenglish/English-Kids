import type { RoomDefinition } from '../types';

/**
 * 8 أماكن تفاعلية مصوّرة تحتوي على 134 كلمة إنجليزية أساسية للأطفال.
 * حديقة الحيوانات (28 حيواناً على جزأين) والسوبر ماركت (32 منتجاً على جزأين).
 */
export const ROOMS: RoomDefinition[] = [
  // 1. غرفة المعيشة (12)
  {
    id: 'living-room',
    titleAr: 'غرفة المعيشة',
    floorMinY: 410,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'غرفة المعيشة',
        items: [
          { id: 'sofa', en: 'Sofa', ar: 'أريكة', characterX: 460, characterY: 430, facing: 'left', badgeX: 488, badgeY: 282 },
          { id: 'cushion', en: 'Cushion', ar: 'وسادة', characterX: 255, characterY: 435, facing: 'right', badgeX: 312, badgeY: 296 },
          { id: 'tv', en: 'Television', ar: 'تلفاز', characterX: 600, characterY: 435, facing: 'right', badgeX: 752, badgeY: 245 },
          { id: 'lamp', en: 'Lamp', ar: 'مصباح', characterX: 230, characterY: 435, facing: 'left', badgeX: 212, badgeY: 205 },
          { id: 'table', en: 'Table', ar: 'طاولة', characterX: 525, characterY: 485, facing: 'left', badgeX: 472, badgeY: 422 },
          { id: 'rug', en: 'Rug', ar: 'سجادة', characterX: 565, characterY: 520, facing: 'left', badgeX: 610, badgeY: 515 },
          { id: 'bookshelf', en: 'Bookshelf', ar: 'رف كتب', characterX: 185, characterY: 425, facing: 'left', badgeX: 152, badgeY: 132 },
          { id: 'window', en: 'Window', ar: 'نافذة', characterX: 350, characterY: 420, facing: 'left', badgeX: 386, badgeY: 74 },
          { id: 'clock', en: 'Clock', ar: 'ساعة حائط', characterX: 510, characterY: 420, facing: 'right', badgeX: 540, badgeY: 74 },
          { id: 'picture', en: 'Picture', ar: 'صورة', characterX: 640, characterY: 425, facing: 'right', badgeX: 688, badgeY: 88 },
          { id: 'plant', en: 'Plant', ar: 'نبتة', characterX: 745, characterY: 440, facing: 'right', badgeX: 822, badgeY: 298 },
          { id: 'door', en: 'Door', ar: 'باب', characterX: 810, characterY: 435, facing: 'right', badgeX: 944, badgeY: 148 },
        ],
      },
    ],
  },

  // 2. المطبخ (14)
  {
    id: 'kitchen',
    titleAr: 'المطبخ',
    floorMinY: 410,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'المطبخ',
        items: [
          { id: 'fridge', en: 'Fridge', ar: 'ثلاجة', characterX: 180, characterY: 440, facing: 'left', badgeX: 148, badgeY: 130 },
          { id: 'oven', en: 'Oven', ar: 'فرن', characterX: 330, characterY: 440, facing: 'left', badgeX: 374, badgeY: 255 },
          { id: 'pot', en: 'Pot', ar: 'قدر', characterX: 290, characterY: 440, facing: 'right', badgeX: 286, badgeY: 205 },
          { id: 'pan', en: 'Pan', ar: 'مقلاة', characterX: 365, characterY: 440, facing: 'left', badgeX: 365, badgeY: 214 },
          { id: 'sink', en: 'Sink', ar: 'حوض غسيل', characterX: 515, characterY: 440, facing: 'right', badgeX: 558, badgeY: 245 },
          { id: 'kettle', en: 'Kettle', ar: 'غلاية', characterX: 635, characterY: 440, facing: 'right', badgeX: 660, badgeY: 222 },
          { id: 'blender', en: 'Blender', ar: 'خلاط', characterX: 715, characterY: 440, facing: 'right', badgeX: 744, badgeY: 188 },
          { id: 'toaster', en: 'Toaster', ar: 'محمصة خبز', characterX: 805, characterY: 440, facing: 'right', badgeX: 834, badgeY: 225 },
          { id: 'trash-can', en: 'Trash Can', ar: 'سلة مهملات', characterX: 880, characterY: 445, facing: 'right', badgeX: 938, badgeY: 318 },
          { id: 'plate', en: 'Plate', ar: 'طبق', characterX: 330, characterY: 515, facing: 'right', badgeX: 392, badgeY: 454 },
          { id: 'cup', en: 'Cup', ar: 'كوب', characterX: 430, characterY: 515, facing: 'right', badgeX: 468, badgeY: 444 },
          { id: 'spoon', en: 'Spoon', ar: 'ملعقة', characterX: 515, characterY: 515, facing: 'left', badgeX: 518, badgeY: 462 },
          { id: 'fork', en: 'Fork', ar: 'شوكة', characterX: 565, characterY: 515, facing: 'left', badgeX: 562, badgeY: 462 },
          { id: 'knife', en: 'Knife', ar: 'سكين', characterX: 615, characterY: 515, facing: 'left', badgeX: 604, badgeY: 462 },
        ],
      },
    ],
  },

  // 3. غرفة النوم (12)
  {
    id: 'bedroom',
    titleAr: 'غرفة النوم',
    floorMinY: 415,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'غرفة النوم',
        items: [
          { id: 'bed', en: 'Bed', ar: 'سرير', characterX: 455, characterY: 455, facing: 'left', badgeX: 445, badgeY: 295 },
          { id: 'pillow', en: 'Pillow', ar: 'مخدة', characterX: 280, characterY: 455, facing: 'right', badgeX: 300, badgeY: 292 },
          { id: 'blanket', en: 'Blanket', ar: 'بطانية', characterX: 410, characterY: 465, facing: 'left', badgeX: 400, badgeY: 360 },
          { id: 'teddy-bear', en: 'Teddy Bear', ar: 'دبدوب', characterX: 350, characterY: 455, facing: 'left', badgeX: 355, badgeY: 266 },
          { id: 'wardrobe', en: 'Wardrobe', ar: 'خزانة ملابس', characterX: 165, characterY: 435, facing: 'left', badgeX: 140, badgeY: 130 },
          { id: 'nightstand', en: 'Nightstand', ar: 'طاولة سرير', characterX: 545, characterY: 440, facing: 'right', badgeX: 560, badgeY: 342 },
          { id: 'alarm-clock', en: 'Alarm Clock', ar: 'منبّه', characterX: 545, characterY: 435, facing: 'right', badgeX: 560, badgeY: 278 },
          { id: 'curtain', en: 'Curtain', ar: 'ستارة', characterX: 400, characterY: 430, facing: 'left', badgeX: 440, badgeY: 72 },
          { id: 'mirror', en: 'Mirror', ar: 'مرآة', characterX: 650, characterY: 430, facing: 'right', badgeX: 696, badgeY: 112 },
          { id: 'desk', en: 'Desk', ar: 'مكتب', characterX: 740, characterY: 455, facing: 'right', badgeX: 830, badgeY: 295 },
          { id: 'chair', en: 'Chair', ar: 'كرسي', characterX: 775, characterY: 495, facing: 'right', badgeX: 835, badgeY: 398 },
          { id: 'backpack', en: 'Backpack', ar: 'حقيبة ظهر', characterX: 685, characterY: 485, facing: 'right', badgeX: 718, badgeY: 424 },
        ],
      },
    ],
  },

  // 4. الحمام (10)
  {
    id: 'bathroom',
    titleAr: 'الحمام',
    floorMinY: 415,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'الحمام',
        items: [
          { id: 'bathtub', en: 'Bathtub', ar: 'حوض استحمام', characterX: 280, characterY: 460, facing: 'left', badgeX: 255, badgeY: 318 },
          { id: 'shower', en: 'Shower', ar: 'دُش', characterX: 190, characterY: 445, facing: 'left', badgeX: 140, badgeY: 138 },
          { id: 'rubber-duck', en: 'Rubber Duck', ar: 'بطة مطاطية', characterX: 240, characterY: 460, facing: 'left', badgeX: 205, badgeY: 290 },
          { id: 'shampoo', en: 'Shampoo', ar: 'شامبو', characterX: 350, characterY: 450, facing: 'left', badgeX: 356, badgeY: 278 },
          { id: 'towel', en: 'Towel', ar: 'منشفة', characterX: 445, characterY: 435, facing: 'right', badgeX: 486, badgeY: 192 },
          { id: 'soap', en: 'Soap', ar: 'صابون', characterX: 590, characterY: 445, facing: 'right', badgeX: 604, badgeY: 266 },
          { id: 'toothbrush', en: 'Toothbrush', ar: 'فرشاة أسنان', characterX: 665, characterY: 445, facing: 'right', badgeX: 684, badgeY: 235 },
          { id: 'toothpaste', en: 'Toothpaste', ar: 'معجون أسنان', characterX: 715, characterY: 445, facing: 'right', badgeX: 734, badgeY: 248 },
          { id: 'comb', en: 'Comb', ar: 'مشط', characterX: 760, characterY: 445, facing: 'right', badgeX: 786, badgeY: 256 },
          { id: 'toilet', en: 'Toilet', ar: 'مرحاض', characterX: 830, characterY: 455, facing: 'right', badgeX: 912, badgeY: 264 },
        ],
      },
    ],
  },

  // 5. الحديقة (12)
  {
    id: 'garden',
    titleAr: 'الحديقة',
    floorMinY: 390,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'الحديقة',
        items: [
          { id: 'sun', en: 'Sun', ar: 'شمس', characterX: 165, characterY: 425, facing: 'left', badgeX: 128, badgeY: 66 },
          { id: 'cloud', en: 'Cloud', ar: 'سحابة', characterX: 340, characterY: 420, facing: 'left', badgeX: 350, badgeY: 70 },
          { id: 'bird', en: 'Bird', ar: 'عصفور', characterX: 540, characterY: 420, facing: 'right', badgeX: 556, badgeY: 90 },
          { id: 'tree', en: 'Tree', ar: 'شجرة', characterX: 195, characterY: 435, facing: 'left', badgeX: 148, badgeY: 175 },
          { id: 'swing', en: 'Swing', ar: 'أرجوحة', characterX: 335, characterY: 435, facing: 'left', badgeX: 318, badgeY: 210 },
          { id: 'slide', en: 'Slide', ar: 'زحليقة', characterX: 515, characterY: 445, facing: 'right', badgeX: 575, badgeY: 240 },
          { id: 'fountain', en: 'Fountain', ar: 'نافورة', characterX: 705, characterY: 430, facing: 'right', badgeX: 760, badgeY: 250 },
          { id: 'bench', en: 'Bench', ar: 'مقعد حديقة', characterX: 845, characterY: 440, facing: 'right', badgeX: 905, badgeY: 310 },
          { id: 'flower', en: 'Flower', ar: 'زهرة', characterX: 175, characterY: 515, facing: 'left', badgeX: 112, badgeY: 465 },
          { id: 'butterfly', en: 'Butterfly', ar: 'فراشة', characterX: 265, characterY: 495, facing: 'left', badgeX: 230, badgeY: 382 },
          { id: 'bicycle', en: 'Bicycle', ar: 'دراجة', characterX: 430, characterY: 515, facing: 'left', badgeX: 376, badgeY: 446 },
          { id: 'ball', en: 'Ball', ar: 'كرة', characterX: 660, characterY: 525, facing: 'right', badgeX: 708, badgeY: 486 },
        ],
      },
    ],
  },

  // 6. الفصل الدراسي (14)
  {
    id: 'classroom',
    titleAr: 'الفصل الدراسي',
    floorMinY: 415,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'الفصل الدراسي',
        items: [
          { id: 'board', en: 'Board', ar: 'سبورة', characterX: 430, characterY: 430, facing: 'left', badgeX: 470, badgeY: 90 },
          { id: 'chalk', en: 'Chalk', ar: 'طبشور', characterX: 350, characterY: 430, facing: 'left', badgeX: 350, badgeY: 258 },
          { id: 'map', en: 'Map', ar: 'خريطة', characterX: 170, characterY: 430, facing: 'left', badgeX: 158, badgeY: 115 },
          { id: 'bell', en: 'Bell', ar: 'جرس', characterX: 690, characterY: 430, facing: 'right', badgeX: 716, badgeY: 85 },
          { id: 'globe', en: 'Globe', ar: 'كرة أرضية', characterX: 810, characterY: 435, facing: 'right', badgeX: 846, badgeY: 215 },
          { id: 'computer', en: 'Computer', ar: 'حاسوب', characterX: 685, characterY: 445, facing: 'right', badgeX: 735, badgeY: 258 },
          { id: 'book', en: 'Book', ar: 'كتاب', characterX: 210, characterY: 495, facing: 'left', badgeX: 148, badgeY: 392 },
          { id: 'notebook', en: 'Notebook', ar: 'دفتر', characterX: 285, characterY: 495, facing: 'left', badgeX: 238, badgeY: 392 },
          { id: 'pencil', en: 'Pencil', ar: 'قلم رصاص', characterX: 355, characterY: 495, facing: 'left', badgeX: 325, badgeY: 365 },
          { id: 'pen', en: 'Pen', ar: 'قلم حبر', characterX: 415, characterY: 495, facing: 'left', badgeX: 382, badgeY: 365 },
          { id: 'eraser', en: 'Eraser', ar: 'ممحاة', characterX: 475, characterY: 495, facing: 'left', badgeX: 442, badgeY: 412 },
          { id: 'ruler', en: 'Ruler', ar: 'مسطرة', characterX: 545, characterY: 495, facing: 'right', badgeX: 515, badgeY: 412 },
          { id: 'scissors', en: 'Scissors', ar: 'مقص', characterX: 615, characterY: 495, facing: 'right', badgeX: 590, badgeY: 405 },
          { id: 'crayon', en: 'Crayon', ar: 'قلم تلوين', characterX: 875, characterY: 495, facing: 'right', badgeX: 905, badgeY: 392 },
        ],
      },
    ],
  },

  // 7. حديقة الحيوانات — جزآن (28 حيواناً!)
  {
    id: 'zoo',
    titleAr: 'حديقة الحيوانات',
    floorMinY: 395,
    floorMaxY: 555,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'الجزء ١',
        items: [
          { id: 'lion', en: 'Lion', ar: 'أسد', characterX: 175, characterY: 430, facing: 'left', badgeX: 118, badgeY: 240 },
          { id: 'elephant', en: 'Elephant', ar: 'فيل', characterX: 320, characterY: 430, facing: 'left', badgeX: 275, badgeY: 205 },
          { id: 'giraffe', en: 'Giraffe', ar: 'زرافة', characterX: 435, characterY: 425, facing: 'left', badgeX: 426, badgeY: 112 },
          { id: 'monkey', en: 'Monkey', ar: 'قرد', characterX: 560, characterY: 425, facing: 'right', badgeX: 568, badgeY: 145 },
          { id: 'owl', en: 'Owl', ar: 'بومة', characterX: 640, characterY: 425, facing: 'right', badgeX: 660, badgeY: 118 },
          { id: 'zebra', en: 'Zebra', ar: 'حمار وحشي', characterX: 735, characterY: 430, facing: 'right', badgeX: 778, badgeY: 235 },
          { id: 'bear', en: 'Bear', ar: 'دب', characterX: 865, characterY: 435, facing: 'right', badgeX: 915, badgeY: 235 },
          { id: 'tiger', en: 'Tiger', ar: 'نمر', characterX: 170, characterY: 515, facing: 'left', badgeX: 112, badgeY: 412 },
          { id: 'rabbit', en: 'Rabbit', ar: 'أرنب', characterX: 295, characterY: 520, facing: 'left', badgeX: 244, badgeY: 448 },
          { id: 'turtle', en: 'Turtle', ar: 'سلحفاة', characterX: 410, characterY: 530, facing: 'left', badgeX: 365, badgeY: 486 },
          { id: 'frog', en: 'Frog', ar: 'ضفدع', characterX: 525, characterY: 525, facing: 'right', badgeX: 510, badgeY: 470 },
          { id: 'duck', en: 'Duck', ar: 'بطة', characterX: 630, characterY: 525, facing: 'right', badgeX: 635, badgeY: 448 },
          { id: 'fish', en: 'Fish', ar: 'سمكة', characterX: 710, characterY: 535, facing: 'right', badgeX: 742, badgeY: 492 },
          { id: 'penguin', en: 'Penguin', ar: 'بطريق', characterX: 840, characterY: 515, facing: 'right', badgeX: 896, badgeY: 418 },
        ],
      },
      {
        partNumber: 2,
        partTitleAr: 'الجزء ٢',
        items: [
          { id: 'camel', en: 'Camel', ar: 'جمل', characterX: 175, characterY: 430, facing: 'left', badgeX: 115, badgeY: 218 },
          { id: 'panda', en: 'Panda', ar: 'باندا', characterX: 315, characterY: 430, facing: 'left', badgeX: 270, badgeY: 230 },
          { id: 'kangaroo', en: 'Kangaroo', ar: 'كنغر', characterX: 440, characterY: 430, facing: 'left', badgeX: 415, badgeY: 215 },
          { id: 'parrot', en: 'Parrot', ar: 'ببغاء', characterX: 540, characterY: 425, facing: 'right', badgeX: 560, badgeY: 118 },
          { id: 'bee', en: 'Bee', ar: 'نحلة', characterX: 645, characterY: 425, facing: 'right', badgeX: 668, badgeY: 118 },
          { id: 'deer', en: 'Deer', ar: 'غزال', characterX: 735, characterY: 430, facing: 'right', badgeX: 775, badgeY: 215 },
          { id: 'hippo', en: 'Hippo', ar: 'فرس النهر', characterX: 865, characterY: 435, facing: 'right', badgeX: 905, badgeY: 240 },
          { id: 'fox', en: 'Fox', ar: 'ثعلب', characterX: 170, characterY: 515, facing: 'left', badgeX: 112, badgeY: 412 },
          { id: 'peacock', en: 'Peacock', ar: 'طاووس', characterX: 295, characterY: 515, facing: 'left', badgeX: 245, badgeY: 410 },
          { id: 'snake', en: 'Snake', ar: 'ثعبان', characterX: 415, characterY: 525, facing: 'left', badgeX: 375, badgeY: 472 },
          { id: 'crocodile', en: 'Crocodile', ar: 'تمساح', characterX: 530, characterY: 525, facing: 'right', badgeX: 515, badgeY: 468 },
          { id: 'dolphin', en: 'Dolphin', ar: 'دولفين', characterX: 635, characterY: 525, facing: 'right', badgeX: 648, badgeY: 438 },
          { id: 'whale', en: 'Whale', ar: 'حوت', characterX: 745, characterY: 530, facing: 'right', badgeX: 765, badgeY: 472 },
          { id: 'flamingo', en: 'Flamingo', ar: 'فلامنجو', characterX: 855, characterY: 515, facing: 'right', badgeX: 902, badgeY: 398 },
        ],
      },
    ],
  },

  // 8. السوبر ماركت — جزآن (32 منتجاً مع عربة التسوق!)
  {
    id: 'supermarket',
    titleAr: 'السوبر ماركت',
    isSupermarket: true,
    floorMinY: 435,
    floorMaxY: 560,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'الجزء ١',
        items: [
          { id: 'apple', en: 'Apple', ar: 'تفاحة', characterX: 130, characterY: 475, facing: 'left', badgeX: 102, badgeY: 145, cartColor: '#EF4444' },
          { id: 'banana', en: 'Banana', ar: 'موزة', characterX: 215, characterY: 475, facing: 'left', badgeX: 215, badgeY: 145, cartColor: '#FACC15' },
          { id: 'orange', en: 'Orange', ar: 'برتقالة', characterX: 330, characterY: 475, facing: 'left', badgeX: 330, badgeY: 145, cartColor: '#F97316' },
          { id: 'strawberry', en: 'Strawberry', ar: 'فراولة', characterX: 445, characterY: 475, facing: 'left', badgeX: 445, badgeY: 145, cartColor: '#F43F5E' },
          { id: 'grapes', en: 'Grapes', ar: 'عنب', characterX: 560, characterY: 475, facing: 'right', badgeX: 560, badgeY: 145, cartColor: '#A855F7' },
          { id: 'watermelon', en: 'Watermelon', ar: 'بطيخ', characterX: 675, characterY: 475, facing: 'right', badgeX: 675, badgeY: 145, cartColor: '#10B981' },
          { id: 'carrot', en: 'Carrot', ar: 'جزر', characterX: 790, characterY: 475, facing: 'right', badgeX: 790, badgeY: 145, cartColor: '#FB923C' },
          { id: 'tomato', en: 'Tomato', ar: 'طماطم', characterX: 885, characterY: 475, facing: 'right', badgeX: 895, badgeY: 145, cartColor: '#DC2626' },
          { id: 'bread', en: 'Bread', ar: 'خبز', characterX: 130, characterY: 505, facing: 'left', badgeX: 102, badgeY: 288, cartColor: '#D97706' },
          { id: 'milk', en: 'Milk', ar: 'حليب', characterX: 215, characterY: 505, facing: 'left', badgeX: 215, badgeY: 288, cartColor: '#38BDF8' },
          { id: 'cheese', en: 'Cheese', ar: 'جبن', characterX: 330, characterY: 505, facing: 'left', badgeX: 330, badgeY: 288, cartColor: '#FBBF24' },
          { id: 'egg', en: 'Egg', ar: 'بيض', characterX: 445, characterY: 505, facing: 'left', badgeX: 445, badgeY: 288, cartColor: '#FEF3C7' },
          { id: 'juice', en: 'Juice', ar: 'عصير', characterX: 560, characterY: 505, facing: 'right', badgeX: 560, badgeY: 288, cartColor: '#FB923C' },
          { id: 'cake', en: 'Cake', ar: 'كعكة', characterX: 675, characterY: 505, facing: 'right', badgeX: 675, badgeY: 288, cartColor: '#F472B6' },
          { id: 'ice-cream', en: 'Ice Cream', ar: 'آيس كريم', characterX: 790, characterY: 505, facing: 'right', badgeX: 790, badgeY: 288, cartColor: '#C084FC' },
          { id: 'honey', en: 'Honey', ar: 'عسل', characterX: 885, characterY: 505, facing: 'right', badgeX: 895, badgeY: 288, cartColor: '#F59E0B' },
        ],
      },
      {
        partNumber: 2,
        partTitleAr: 'الجزء ٢',
        items: [
          { id: 'pear', en: 'Pear', ar: 'كمثرى', characterX: 130, characterY: 475, facing: 'left', badgeX: 102, badgeY: 145, cartColor: '#84CC16' },
          { id: 'peach', en: 'Peach', ar: 'خوخ', characterX: 215, characterY: 475, facing: 'left', badgeX: 215, badgeY: 145, cartColor: '#FB923C' },
          { id: 'cherry', en: 'Cherry', ar: 'كرز', characterX: 330, characterY: 475, facing: 'left', badgeX: 330, badgeY: 145, cartColor: '#DC2626' },
          { id: 'pineapple', en: 'Pineapple', ar: 'أناناس', characterX: 445, characterY: 475, facing: 'left', badgeX: 445, badgeY: 145, cartColor: '#EAB308' },
          { id: 'mango', en: 'Mango', ar: 'مانجو', characterX: 560, characterY: 475, facing: 'right', badgeX: 560, badgeY: 145, cartColor: '#F59E0B' },
          { id: 'lemon', en: 'Lemon', ar: 'ليمون', characterX: 675, characterY: 475, facing: 'right', badgeX: 675, badgeY: 145, cartColor: '#FDE047' },
          { id: 'cucumber', en: 'Cucumber', ar: 'خيار', characterX: 790, characterY: 475, facing: 'right', badgeX: 790, badgeY: 145, cartColor: '#22C55E' },
          { id: 'corn', en: 'Corn', ar: 'ذرة', characterX: 885, characterY: 475, facing: 'right', badgeX: 895, badgeY: 145, cartColor: '#FACC15' },
          { id: 'potato', en: 'Potato', ar: 'بطاطس', characterX: 130, characterY: 505, facing: 'left', badgeX: 102, badgeY: 288, cartColor: '#B45309' },
          { id: 'rice', en: 'Rice', ar: 'أرز', characterX: 215, characterY: 505, facing: 'left', badgeX: 215, badgeY: 288, cartColor: '#F8FAFC' },
          { id: 'butter', en: 'Butter', ar: 'زبدة', characterX: 330, characterY: 505, facing: 'left', badgeX: 330, badgeY: 288, cartColor: '#FDE047' },
          { id: 'yogurt', en: 'Yogurt', ar: 'زبادي', characterX: 445, characterY: 505, facing: 'left', badgeX: 445, badgeY: 288, cartColor: '#38BDF8' },
          { id: 'cookie', en: 'Cookie', ar: 'بسكويت', characterX: 560, characterY: 505, facing: 'right', badgeX: 560, badgeY: 288, cartColor: '#C2410C' },
          { id: 'chocolate', en: 'Chocolate', ar: 'شوكولاتة', characterX: 675, characterY: 505, facing: 'right', badgeX: 675, badgeY: 288, cartColor: '#78350F' },
          { id: 'donut', en: 'Donut', ar: 'دونات', characterX: 790, characterY: 505, facing: 'right', badgeX: 790, badgeY: 288, cartColor: '#EC4899' },
          { id: 'water', en: 'Water', ar: 'ماء', characterX: 885, characterY: 505, facing: 'right', badgeX: 895, badgeY: 288, cartColor: '#0EA5E9' },
        ],
      },
    ],
  },

  // 9. المطعم (14 عنصراً — يتضمن البيتزا والبرجر والساندوتش!)
  {
    id: 'restaurant',
    titleAr: 'المطعم',
    floorMinY: 430,
    floorMaxY: 560,
    parts: [
      {
        partNumber: 1,
        partTitleAr: 'المطعم',
        items: [
          // صف الجدار / البوفيه الخلفي
          { id: 'menu', en: 'Menu', ar: 'قائمة الطعام', characterX: 165, characterY: 455, facing: 'left', badgeX: 145, badgeY: 112 },
          { id: 'pizza', en: 'Pizza', ar: 'بيتزا', characterX: 250, characterY: 460, facing: 'left', badgeX: 252, badgeY: 218 },
          { id: 'burger', en: 'Burger', ar: 'برجر', characterX: 360, characterY: 460, facing: 'left', badgeX: 366, badgeY: 218 },
          { id: 'sandwich', en: 'Sandwich', ar: 'شطيرة', characterX: 475, characterY: 460, facing: 'left', badgeX: 482, badgeY: 218 },
          { id: 'fries', en: 'Fries', ar: 'بطاطس مقلية', characterX: 590, characterY: 460, facing: 'right', badgeX: 596, badgeY: 210 },
          { id: 'chicken', en: 'Chicken', ar: 'دجاج', characterX: 705, characterY: 460, facing: 'right', badgeX: 710, badgeY: 218 },
          { id: 'steak', en: 'Steak', ar: 'شريحة لحم', characterX: 825, characterY: 460, facing: 'right', badgeX: 832, badgeY: 222 },
          // طاولة المطعم الأمامية
          { id: 'soup', en: 'Soup', ar: 'شوربة', characterX: 185, characterY: 525, facing: 'left', badgeX: 196, badgeY: 368 },
          { id: 'salad', en: 'Salad', ar: 'سلطة', characterX: 300, characterY: 525, facing: 'left', badgeX: 312, badgeY: 368 },
          { id: 'pasta', en: 'Pasta', ar: 'مكرونة', characterX: 415, characterY: 525, facing: 'left', badgeX: 428, badgeY: 368 },
          { id: 'pancake', en: 'Pancake', ar: 'بان كيك', characterX: 540, characterY: 525, facing: 'right', badgeX: 548, badgeY: 362 },
          { id: 'cupcake', en: 'Cupcake', ar: 'كب كيك', characterX: 650, characterY: 525, facing: 'right', badgeX: 660, badgeY: 358 },
          { id: 'tea', en: 'Tea', ar: 'شاي', characterX: 750, characterY: 525, facing: 'right', badgeX: 758, badgeY: 365 },
          { id: 'napkin', en: 'Napkin', ar: 'منديل', characterX: 845, characterY: 525, facing: 'right', badgeX: 846, badgeY: 374 },
        ],
      },
    ],
  },
];

export const TOTAL_VOCAB_COUNT = ROOMS.reduce(
  (sum, room) => sum + room.parts.reduce((pSum, part) => pSum + part.items.length, 0),
  0
);

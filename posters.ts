export interface PosterHotspot {
  id: string;
  fr: string;
  ar: string;
  /** Percentage bounding box on the poster image */
  left: number;
  top: number;
  width: number;
  height: number;
  tipFr?: string;
}

export interface InteractivePoster {
  id: string;
  pyramidLevelId: number;
  titleFr: string;
  titleAr: string;
  shortTagFr: string;
  imageSrc: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
  hotspots: PosterHotspot[];
}

export const PYRAMID_POSTER_SRC = '/assets/aistudio/FB_IMG_1796283565024_0c218bda.jpg';

export const PYRAMID_TIER_HOTSPOTS: {
  levelId: number;
  top: number;
  height: number;
  left: number;
  width: number;
}[] = [
  { levelId: 7, top: 16, height: 12.5, left: 32, width: 56 },
  { levelId: 6, top: 28.5, height: 10.5, left: 28, width: 66 },
  { levelId: 5, top: 39, height: 11, left: 24, width: 72 },
  { levelId: 4, top: 50, height: 10.5, left: 19, width: 79 },
  { levelId: 3, top: 60.5, height: 10.5, left: 14, width: 84 },
  { levelId: 2, top: 71, height: 11, left: 9, width: 89 },
  { levelId: 1, top: 82, height: 14, left: 4, width: 94 },
];

export const INTERACTIVE_POSTERS: InteractivePoster[] = [
  {
    id: 'boissons',
    pyramidLevelId: 1,
    titleFr: 'L’eau et les boissons',
    titleAr: 'الماء والمشروبات',
    shortTagFr: 'Niveau 1 · À volonté (eau)',
    imageSrc: '/assets/aistudio/FB_IMG_1796283579155_b47898af.jpg',
    accentColor: '#2E6F95',
    softBg: '#EBF4F9',
    borderColor: '#B9D6E6',
    hotspots: [
      { id: 'eau', fr: "L'eau", ar: 'الماء', left: 3, top: 19, width: 20, height: 38, tipFr: 'À volonté !' },
      { id: 'eau-minerale', fr: "L'eau minérale", ar: 'الماء المعدني', left: 24, top: 19, width: 22, height: 38, tipFr: 'Hydrate bien !' },
      { id: 'jus-fruits', fr: 'Le jus de fruits', ar: 'عصير الفواكه', left: 47, top: 19, width: 25, height: 38, tipFr: 'Sans sucre ajouté' },
      { id: 'jus-orange', fr: "Le jus d'orange", ar: 'عصير البرتقال', left: 73, top: 19, width: 24, height: 38, tipFr: 'Vitamine C !' },
      { id: 'the', fr: 'Le thé', ar: 'الشاي', left: 2, top: 58, width: 20, height: 39, tipFr: 'Peu sucré' },
      { id: 'cafe', fr: 'Le café', ar: 'القهوة', left: 23, top: 58, width: 19, height: 39, tipFr: 'Pour les grands' },
      { id: 'tisane', fr: 'La tisane', ar: 'شاي الأعشاب', left: 43, top: 58, width: 19, height: 39, tipFr: 'Douce le soir' },
      { id: 'limonade', fr: 'La limonade', ar: 'عصير الليمون', left: 63, top: 58, width: 19, height: 39, tipFr: 'Frais !' },
      { id: 'soda', fr: 'Le soda', ar: 'المشروب الغازي', left: 83, top: 58, width: 15, height: 39, tipFr: 'À éviter (trop sucré)' },
    ],
  },
  {
    id: 'fruits',
    pyramidLevelId: 2,
    titleFr: 'Les fruits',
    titleAr: 'الفواكه',
    shortTagFr: 'Niveau 2 · Vitamines',
    imageSrc: '/assets/aistudio/FB_IMG_1796283567009_efb8953c.jpg',
    accentColor: '#3B5F40',
    softBg: '#EDF5EE',
    borderColor: '#BDD7BF',
    hotspots: [
      { id: 'pomme', fr: 'La pomme', ar: 'التفاحة', left: 2, top: 17, width: 22, height: 27, tipFr: 'Croquante !' },
      { id: 'banane', fr: 'La banane', ar: 'الموزة', left: 25, top: 17, width: 24, height: 27, tipFr: 'Super énergie !' },
      { id: 'orange', fr: "L'orange", ar: 'البرتقالة', left: 50, top: 17, width: 25, height: 27, tipFr: 'Vitamine C !' },
      { id: 'raisin', fr: 'Le raisin', ar: 'العنب', left: 76, top: 17, width: 22, height: 27, tipFr: 'Sucré naturel' },
      { id: 'fraise', fr: 'La fraise', ar: 'الفراولة', left: 2, top: 44, width: 23, height: 27, tipFr: 'Pleine de vitamines' },
      { id: 'cerise', fr: 'La cerise', ar: 'الكرز', left: 26, top: 44, width: 24, height: 27, tipFr: 'Fruit rouge' },
      { id: 'poire', fr: 'La poire', ar: 'الإجاص', left: 51, top: 44, width: 23, height: 27, tipFr: 'Riche en fibres' },
      { id: 'peche', fr: 'La pêche', ar: 'الخوخ', left: 75, top: 44, width: 23, height: 27, tipFr: 'Juteuse !' },
      { id: 'kiwi', fr: 'Le kiwi', ar: 'الكيوي', left: 2, top: 71, width: 23, height: 27, tipFr: 'Super vitamine C !' },
      { id: 'ananas', fr: "L'ananas", ar: 'الأناناس', left: 26, top: 71, width: 23, height: 27, tipFr: 'Fruit tropical' },
      { id: 'melon', fr: 'Le melon', ar: 'الشمام', left: 50, top: 71, width: 24, height: 27, tipFr: 'Plein d’eau !' },
      { id: 'pasteque', fr: 'La pastèque', ar: 'البطيخ الأحمر', left: 75, top: 71, width: 23, height: 27, tipFr: 'Très hydratante !' },
    ],
  },
  {
    id: 'legumes',
    pyramidLevelId: 2,
    titleFr: 'Les légumes',
    titleAr: 'الخضروات',
    shortTagFr: 'Niveau 2 · Fibres & protection',
    imageSrc: '/assets/aistudio/FB_IMG_1796283569225_96b0c149.jpg',
    accentColor: '#3B5F40',
    softBg: '#EDF5EE',
    borderColor: '#BDD7BF',
    hotspots: [
      { id: 'tomate', fr: 'La tomate', ar: 'الطماطم', left: 2, top: 18, width: 22, height: 27, tipFr: 'Vitamines !' },
      { id: 'carotte', fr: 'La carotte', ar: 'الجزر', left: 25, top: 18, width: 25, height: 27, tipFr: 'Bon pour les yeux !' },
      { id: 'salade', fr: 'La salade', ar: 'السلطة / الخس', left: 51, top: 18, width: 24, height: 27, tipFr: 'Fraîche et légère' },
      { id: 'concombre', fr: 'Le concombre', ar: 'الخيار', left: 76, top: 18, width: 22, height: 27, tipFr: 'Riche en eau !' },
      { id: 'poivron', fr: 'Le poivron', ar: 'الفلفل الحلو', left: 2, top: 45, width: 22, height: 27, tipFr: 'Vitamine C !' },
      { id: 'courgette', fr: 'La courgette', ar: 'الكوسة', left: 25, top: 45, width: 25, height: 27, tipFr: 'Légume vert' },
      { id: 'brocoli', fr: 'Le brocoli', ar: 'البروكلي', left: 51, top: 45, width: 24, height: 27, tipFr: 'Super protecteur !' },
      { id: 'pomme-de-terre-leg', fr: 'La pomme de terre', ar: 'البطاطا', left: 76, top: 45, width: 22, height: 27, tipFr: 'Donne de l’énergie' },
      { id: 'oignon', fr: "L'oignon", ar: 'البصل', left: 2, top: 72, width: 23, height: 26, tipFr: 'Donne du goût' },
      { id: 'ail', fr: "L'ail", ar: 'الثوم', left: 26, top: 72, width: 22, height: 26, tipFr: 'Protège le corps' },
      { id: 'haricots-verts', fr: 'Les haricots verts', ar: 'الفاصولياء الخضراء', left: 49, top: 72, width: 27, height: 26, tipFr: 'Riches en fibres' },
      { id: 'aubergine', fr: "L'aubergine", ar: 'الباذنجان', left: 77, top: 72, width: 21, height: 26, tipFr: 'Légume violet' },
    ],
  },
  {
    id: 'feculents',
    pyramidLevelId: 3,
    titleFr: 'Les féculents',
    titleAr: 'النشويات والحبوب',
    shortTagFr: 'Niveau 3 · Énergie',
    imageSrc: '/assets/aistudio/FB_IMG_1796283571910_45710cf7.jpg',
    accentColor: '#9A6F18',
    softBg: '#FCF5E5',
    borderColor: '#E8CF96',
    hotspots: [
      { id: 'riz', fr: 'Le riz', ar: 'الأرز', left: 2, top: 17, width: 22, height: 27, tipFr: 'Énergie durable' },
      { id: 'pates', fr: 'Les pâtes', ar: 'المعكرونة', left: 25, top: 17, width: 24, height: 27, tipFr: 'Pour le sport !' },
      { id: 'couscous', fr: 'Le couscous', ar: 'الكسكس', left: 50, top: 17, width: 24, height: 27, tipFr: 'Semoule de blé' },
      { id: 'pomme-de-terre', fr: 'La pomme de terre', ar: 'البطاطا', left: 75, top: 17, width: 23, height: 27, tipFr: 'Féculent !' },
      { id: 'pain', fr: 'Le pain', ar: 'الخبز', left: 2, top: 44, width: 22, height: 27, tipFr: 'Mieux en complet' },
      { id: 'baguette', fr: 'La baguette', ar: 'الباغيت', left: 25, top: 44, width: 26, height: 27, tipFr: 'Pain croustillant' },
      { id: 'boulgour', fr: 'Le boulgour', ar: 'البرغل', left: 52, top: 44, width: 23, height: 27, tipFr: 'Blé concassé' },
      { id: 'mais', fr: 'Le maïs', ar: 'الذرة', left: 76, top: 44, width: 22, height: 27, tipFr: 'Céréale dorée' },
      { id: 'avoine', fr: "L'avoine", ar: 'الشوفان', left: 2, top: 71, width: 22, height: 27, tipFr: 'Top au petit-déj !' },
      { id: 'lentilles-fec', fr: 'Les lentilles', ar: 'العدس', left: 25, top: 71, width: 26, height: 27, tipFr: 'Riches en fer !' },
      { id: 'pois-chiches-fec', fr: 'Les pois chiches', ar: 'الحمص', left: 52, top: 71, width: 23, height: 27, tipFr: 'Légumineuses' },
      { id: 'ble', fr: 'Le blé', ar: 'القمح', left: 76, top: 71, width: 22, height: 27, tipFr: 'Base du pain' },
    ],
  },
  {
    id: 'proteines',
    pyramidLevelId: 5,
    titleFr: 'Les protéines',
    titleAr: 'البروتينات',
    shortTagFr: 'Niveau 5 · Croissance',
    imageSrc: '/assets/aistudio/FB_IMG_1796283574734_7a222153.jpg',
    accentColor: '#A64628',
    softBg: '#FDF0EB',
    borderColor: '#ECC5B6',
    hotspots: [
      { id: 'viande', fr: 'La viande', ar: 'اللحم', left: 2, top: 28, width: 23, height: 34, tipFr: 'Force musculaire' },
      { id: 'poisson', fr: 'Le poisson', ar: 'السمك', left: 26, top: 28, width: 25, height: 34, tipFr: '1 à 2 fois / sem.' },
      { id: 'oeufs', fr: 'Les œufs', ar: 'البيض', left: 52, top: 28, width: 22, height: 34, tipFr: 'Super protéines !' },
      { id: 'poulet', fr: 'Le poulet', ar: 'الدجاج', left: 75, top: 28, width: 23, height: 34, tipFr: 'Viande blanche' },
      { id: 'haricots', fr: 'Les haricots', ar: 'الفاصولياء', left: 2, top: 62, width: 24, height: 35, tipFr: 'Protéine végétale' },
      { id: 'lentilles', fr: 'Les lentilles', ar: 'العدس', left: 27, top: 62, width: 24, height: 35, tipFr: 'Riches en fer !' },
      { id: 'pois-chiches', fr: 'Les pois chiches', ar: 'الحمص', left: 52, top: 62, width: 24, height: 35, tipFr: 'Pour grandir !' },
      { id: 'yaourt', fr: 'Le yaourt', ar: 'الياغورت', left: 77, top: 62, width: 21, height: 35, tipFr: 'Protéines + calcium' },
    ],
  },
  {
    id: 'matieres-grasses',
    pyramidLevelId: 6,
    titleFr: 'Les matières grasses',
    titleAr: 'المواد الدهنية',
    shortTagFr: 'Niveau 6 · En petite quantité',
    imageSrc: '/assets/aistudio/FB_IMG_1796283576744_2011ba6f.jpg',
    accentColor: '#8C6239',
    softBg: '#FAF1E2',
    borderColor: '#E5CCA3',
    hotspots: [
      { id: 'huile-olive', fr: "L'huile d'olive", ar: 'زيت الزيتون', left: 2, top: 24, width: 22, height: 37, tipFr: 'Bonne huile !' },
      { id: 'huile-tournesol', fr: "L'huile de tournesol", ar: 'زيت عباد الشمس', left: 25, top: 24, width: 24, height: 37, tipFr: 'Avec modération' },
      { id: 'beurre', fr: 'Le beurre', ar: 'الزبدة', left: 50, top: 24, width: 25, height: 37, tipFr: 'Petite quantité' },
      { id: 'mayonnaise', fr: 'La mayonnaise', ar: 'المايونيز', left: 76, top: 24, width: 22, height: 37, tipFr: 'À limiter !' },
      { id: 'fruits-coque', fr: 'Les fruits à coque', ar: 'المكسرات', left: 2, top: 62, width: 23, height: 36, tipFr: 'Bons lipides !' },
      { id: 'avocat', fr: "L'avocat", ar: 'الأفوكادو', left: 26, top: 62, width: 24, height: 36, tipFr: 'Bon gras naturel' },
      { id: 'fromage', fr: 'Le fromage', ar: 'الجبن', left: 51, top: 62, width: 24, height: 36, tipFr: 'Calcium + gras' },
      { id: 'creme', fr: 'La crème', ar: 'الكريمة', left: 76, top: 62, width: 22, height: 36, tipFr: 'Un petit peu' },
    ],
  },
  {
    id: 'sucreries',
    pyramidLevelId: 7,
    titleFr: 'Les sucreries',
    titleAr: 'السكريات والحلويات',
    shortTagFr: 'Niveau 7 · Très rarement !',
    imageSrc: '/assets/aistudio/FB_IMG_1796283581326_e1c901cc.jpg',
    accentColor: '#B0413E',
    softBg: '#FCECEC',
    borderColor: '#E7B5B3',
    hotspots: [
      { id: 'chocolat', fr: 'Le chocolat', ar: 'الشوكولاتة', left: 2, top: 24, width: 23, height: 36, tipFr: '1 petit carré !' },
      { id: 'bonbons', fr: 'Les bonbons', ar: 'الحلوى', left: 26, top: 24, width: 24, height: 36, tipFr: 'Attention caries !' },
      { id: 'donut', fr: 'Le donut', ar: 'الدونات', left: 51, top: 24, width: 24, height: 36, tipFr: 'Très sucré' },
      { id: 'gateau', fr: 'Le gâteau', ar: 'الكعكة', left: 76, top: 24, width: 22, height: 36, tipFr: 'Pour les fêtes !' },
      { id: 'morceau-gateau', fr: 'Le morceau de gâteau', ar: 'قطعة كعك', left: 2, top: 60, width: 24, height: 38, tipFr: 'De temps en temps' },
      { id: 'glace', fr: 'La glace', ar: 'المثلجات', left: 27, top: 60, width: 23, height: 38, tipFr: 'Très rarement' },
      { id: 'macarons', fr: 'Les macarons', ar: 'الماكارون', left: 51, top: 60, width: 25, height: 38, tipFr: 'Très sucrés' },
      { id: 'sucettes', fr: 'Les sucettes', ar: 'المصاصات', left: 77, top: 60, width: 21, height: 38, tipFr: 'Attention aux dents !' },
    ],
  },
];

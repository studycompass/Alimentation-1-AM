import {
  ComprehensionQuestion,
  ExampleIntroducer,
  ExplanatoryDevice,
  HabitItem,
  MealScheduleItem,
  OrganizationConnector,
  PyramidLevel,
  SortFoodItem,
  TrueFalseItem,
} from '../types';

export const PYRAMID_LEVELS: PyramidLevel[] = [
  {
    id: 1,
    levelLabel: 'Niveau 1 · Base',
    titleFr: "L'eau et les boissons non sucrées",
    titleAr: 'الماء والمشروبات غير المحلاة',
    frequencyFr: 'À volonté (au moins 1,5 L / jour)',
    frequencyAr: 'بكثرة / كما تشاء (1.5 لتر على الأقل يومياً)',
    roleFr:
      "L'eau hydrate notre corps, aide la digestion et nous permet de rester en forme toute la journée.",
    roleAr: 'الماء يرطّب جسمنا، يساعد على الهضم ويبقينا نشيطين طوال اليوم.',
    tipFr: "Bois de l'eau régulièrement, même avant d'avoir soif : l'eau, c'est la vie !",
    tipAr: 'اشرب الماء بانتظام حتى قبل الشعور بالعطش.',
    foods: [
      { fr: "l'eau minérale", ar: 'الماء المعدني' },
      { fr: "l'eau du robinet", ar: 'ماء الحنفية' },
      { fr: 'la tisane sans sucre', ar: 'منقوع الأعشاب بدون سكر' },
      { fr: 'le thé léger non sucré', ar: 'شاي خفيف غير محلى' },
    ],
    illustrationKey: 'water',
    tierColor: '#2E6F95',
    tierSoftBg: '#EBF4F9',
    tierText: '#1E4C68',
    tierBorder: '#B9D6E6',
  },
  {
    id: 2,
    levelLabel: 'Niveau 2',
    titleFr: 'Les fruits et les légumes',
    titleAr: 'الفواكه والخضروات',
    frequencyFr: 'Au moins 5 portions par jour',
    frequencyAr: '5 حصص في اليوم على الأقل',
    roleFr:
      'Ils apportent des vitamines, des minéraux et des fibres pour bien digérer et protéger notre corps contre les maladies.',
    roleAr: 'توفر الفيتامينات والمعادن والألياف لتحسين الهضم والوقاية من الأمراض.',
    tipFr: 'Varie les couleurs dans ton assiette : fruits frais et légumes de saison !',
    tipAr: 'نوّع الألوان في طبقك بين الفواكه الطازجة والخضروات الموسمية.',
    foods: [
      { fr: 'la pomme', ar: 'التفاحة' },
      { fr: 'la banane', ar: 'الموزة' },
      { fr: "l'orange", ar: 'البرتقالة' },
      { fr: 'la carotte', ar: 'الجزرة' },
      { fr: 'la tomate', ar: 'الطماطم' },
      { fr: 'les épinards', ar: 'السبانخ' },
      { fr: 'le brocoli', ar: 'البروكلي' },
    ],
    illustrationKey: 'fruits_veggies',
    tierColor: '#568259',
    tierSoftBg: '#EDF5EE',
    tierText: '#2F5234',
    tierBorder: '#BDD7BF',
  },
  {
    id: 3,
    levelLabel: 'Niveau 3',
    titleFr: 'Les féculents (céréales et dérivés)',
    titleAr: 'النشويات / الحبوب ومشتقاتها',
    frequencyFr: 'À chaque repas',
    frequencyAr: 'في كل وجبة',
    roleFr:
      "Ils donnent de l'énergie durable à notre corps et à notre cerveau pour apprendre et bouger.",
    roleAr: 'تمنح جسمنا وعقلنا طاقة مستمرة للدراسة والحركة.',
    tipFr: 'Privilégie le pain complet et les céréales en quantité raisonnable.',
    tipAr: 'فضّل الخبز الكامل والحبوب بكميات مناسبة.',
    foods: [
      { fr: 'le pain complet', ar: 'الخبز الكامل' },
      { fr: 'le riz', ar: 'الأرز' },
      { fr: 'les pâtes', ar: 'المعكرونة' },
      { fr: 'la semoule', ar: 'السميد' },
      { fr: 'les pommes de terre', ar: 'البطاطا' },
    ],
    illustrationKey: 'starches',
    tierColor: '#C5922E',
    tierSoftBg: '#FCF5E5',
    tierText: '#7D580E',
    tierBorder: '#E9D29D',
  },
  {
    id: 4,
    levelLabel: 'Niveau 4',
    titleFr: 'Le lait et les produits laitiers',
    titleAr: 'الحليب ومشتقاته',
    frequencyFr: '2 à 3 fois par jour',
    frequencyAr: '2 إلى 3 مرات في اليوم',
    roleFr:
      'Ils apportent du calcium, indispensable pour avoir des os solides et des dents en bonne santé.',
    roleAr: 'توفر الكالسيوم الضروري لبناء عظام قوية وأسنان سليمة.',
    tipFr: 'Un verre de lait au petit-déjeuner et un yaourt au goûter, c’est idéal !',
    tipAr: 'كوب حليب في الفطور الصباحي وياغورت في اللمجة اختيار ممتاز.',
    foods: [
      { fr: 'le lait', ar: 'الحليب' },
      { fr: 'le yaourt', ar: 'الياغورت / الزبادي' },
      { fr: 'le fromage', ar: 'الجبن' },
    ],
    illustrationKey: 'dairy',
    tierColor: '#3B648F',
    tierSoftBg: '#EDF3F8',
    tierText: '#1E3A5F',
    tierBorder: '#C0D2E3',
  },
  {
    id: 5,
    levelLabel: 'Niveau 5',
    titleFr: 'Les protéines (viandes, poissons, œufs, légumineuses)',
    titleAr: 'البروتينات (اللحوم، الأسماك، البيض، البقوليات)',
    frequencyFr: '1 à 2 fois par jour',
    frequencyAr: '1 إلى 2 مرة في اليوم',
    roleFr:
      'Elles sont les briques de nos muscles : elles aident à la croissance et à la réparation du corps.',
    roleAr: 'هي لبنات عضلاتنا: تساعد على النمو وإصلاح أنسجة الجسم.',
    tipFr: 'Mange du poisson au moins 1 à 2 fois par semaine, et pense aux lentilles !',
    tipAr: 'تناول السمك مرة إلى مرتين في الأسبوع، ولا تنسَ العدس والبقوليات.',
    foods: [
      { fr: 'le poisson', ar: 'السمك' },
      { fr: 'la viande', ar: 'اللحم' },
      { fr: 'les œufs', ar: 'البيض' },
      { fr: 'les lentilles', ar: 'العدس' },
      { fr: 'les pois chiches', ar: 'الحمص' },
    ],
    illustrationKey: 'proteins',
    tierColor: '#C96647',
    tierSoftBg: '#FDF0EB',
    tierText: '#943D22',
    tierBorder: '#ECC5B6',
  },
  {
    id: 6,
    levelLabel: 'Niveau 6',
    titleFr: 'Les matières grasses',
    titleAr: 'المواد الدهنية / الدهون',
    frequencyFr: 'À limiter (avec modération)',
    frequencyAr: 'بكميات محدودة (التقليل منها)',
    roleFr:
      "En petite quantité, elles protègent les cellules, mais en excès elles fatiguent le cœur.",
    roleAr: 'بكميات صغيرة تفيد الخلايا، لكن الإكثار منها يضر القلب والصحة.',
    tipFr: "Choisis plutôt l'huile d'olive en petite quantité que les fritures.",
    tipAr: 'فضّل زيت الزيتون بكمية قليلة بدلاً من المقليات.',
    foods: [
      { fr: "l'huile d'olive", ar: 'زيت الزيتون' },
      { fr: 'le beurre', ar: 'الزبدة' },
      { fr: 'les noix', ar: 'الجوز / المكسرات' },
    ],
    illustrationKey: 'fats',
    tierColor: '#B57B2A',
    tierSoftBg: '#FAF1E2',
    tierText: '#7A4F12',
    tierBorder: '#E5CAA0',
  },
  {
    id: 7,
    levelLabel: 'Niveau 7 · Sommet',
    titleFr: 'Les produits sucrés et salés (malbouffe)',
    titleAr: 'السكريات والموالح / الأكل السريع',
    frequencyFr: 'Très rarement · À éviter',
    frequencyAr: 'نادراً جداً · يجب تجنبها',
    roleFr:
      'Ils contiennent trop de sucre, de sel ou de mauvaises graisses et peuvent favoriser des maladies graves.',
    roleAr: 'تحتوي على الكثير من السكر أو الملح أو الدهون وتسبب أمراضاً خطيرة.',
    tipFr: 'Remplace les sodas par de l’eau et les bonbons par un fruit frais !',
    tipAr: 'استبدل المشروبات الغازية بالماء والحلويات بفاكهة طازجة.',
    foods: [
      { fr: 'les bonbons', ar: 'الحلوى' },
      { fr: 'les sodas', ar: 'المشروبات الغازية' },
      { fr: 'les chips', ar: 'رقائق البطاطا المقلية' },
      { fr: 'les fast-foods', ar: 'الوجبات السريعة' },
    ],
    risks: [
      { fr: "l'obésité", ar: 'السمنة' },
      { fr: 'le diabète', ar: 'السكري' },
      { fr: "l'hypertension", ar: 'ارتفاع ضغط الدم' },
      { fr: 'les caries', ar: 'تسوس الأسنان' },
    ],
    illustrationKey: 'sweets',
    tierColor: '#B0413E',
    tierSoftBg: '#FCECEC',
    tierText: '#842422',
    tierBorder: '#E7B5B3',
  },
];

export const MEAL_SCHEDULE: MealScheduleItem[] = [
  {
    id: 'petit-dejeuner',
    nameFr: 'Le petit-déjeuner',
    nameAr: 'الفطور الصباحي',
    momentFr: 'Le matin',
    momentAr: 'في الصباح',
    timeHint: '07h00 – 08h00',
    summaryFr:
      "C'est le premier repas de la journée : il donne de l'énergie pour bien se concentrer à l'école.",
    summaryAr: 'أول وجبة في اليوم: تمنحك الطاقة للتركيز الجيد في المدرسة.',
    components: [
      { fr: 'Un verre de lait', ar: 'كوب حليب' },
      { fr: 'Du pain complet ou des céréales', ar: 'خبز كامل أو حبوب' },
      { fr: 'Un fruit frais', ar: 'فاكهة طازجة' },
      { fr: "Un verre d'eau", ar: 'كوب ماء' },
    ],
    tipFr: "Ne saute jamais le petit-déjeuner avant d'aller au collège !",
  },
  {
    id: 'dejeuner',
    nameFr: 'Le déjeuner',
    nameAr: 'الغداء',
    momentFr: 'À midi',
    momentAr: 'عند الظهر',
    timeHint: '12h00 – 13h30',
    summaryFr:
      'Le repas principal de la journée : il réunit les quatre grandes familles d’aliments.',
    summaryAr: 'الوجبة الرئيسية في اليوم وتجمع بين المجموعات الغذائية الأربع.',
    components: [
      { fr: 'Des légumes variés', ar: 'خضروات متنوعة' },
      { fr: 'Viande, poisson ou œufs', ar: 'لحم أو سمك أو بيض' },
      { fr: 'Des féculents (riz, pâtes, pain)', ar: 'نشويات (أرز، معكرونة، خبز)' },
      { fr: 'Un fruit et de l’eau', ar: 'فاكهة وماء' },
    ],
    tipFr: 'Remplis la moitié de ton assiette avec des légumes colorés.',
  },
  {
    id: 'gouter',
    nameFr: 'Le goûter',
    nameAr: 'اللمجة / فطور العصر',
    momentFr: "L'après-midi",
    momentAr: 'بعد الظهر',
    timeHint: '16h00 – 17h00',
    summaryFr:
      'Une petite pause saine après les cours pour éviter le grignotage de sucreries.',
    summaryAr: 'استراحة صحية خفيفة بعد المدرسة لتجنب أكل الحلويات.',
    components: [
      { fr: 'Un fruit frais (pomme ou banane)', ar: 'فاكهة طازجة (تفاحة أو موزة)' },
      { fr: 'Un yaourt nature', ar: 'ياغورت طبيعي' },
      { fr: "Un verre d'eau", ar: 'كوب ماء' },
    ],
    tipFr: 'Préfère un fruit et un yaourt aux chips et aux gâteaux industriels.',
  },
  {
    id: 'diner',
    nameFr: 'Le dîner',
    nameAr: 'العشاء',
    momentFr: 'Le soir',
    momentAr: 'في المساء',
    timeHint: '19h30 – 20h30',
    summaryFr:
      'Un repas léger et équilibré le soir pour bien digérer et passer une bonne nuit.',
    summaryAr: 'وجبة مسائية خفيفة ومتوازنة لهضم مريح ونوم هادئ.',
    components: [
      { fr: 'Une soupe de légumes', ar: 'حساء الخضار' },
      { fr: 'Des légumes cuits ou salade', ar: 'خضار مطبوخة أو سلطة' },
      { fr: 'Du pain complet', ar: 'خبز كامل' },
      { fr: 'Un peu de fromage ou yaourt', ar: 'القليل من الجبن أو الياغورت' },
    ],
    tipFr: 'Mange au moins 2 heures avant de dormir pour bien te reposer.',
  },
];

export const PRACTICAL_HABITS: HabitItem[] = [
  {
    id: 'habit-variety',
    titleFr: 'Manger varié et équilibré',
    titleAr: 'تناول طعام متنوع ومتوازن',
    detailFr: 'Choisir des aliments naturels, frais et non transformés chaque jour.',
    detailAr: 'اختيار أطعمة طبيعية وطازجة وغير مصنّعة يومياً.',
    iconType: 'variety',
  },
  {
    id: 'habit-chew',
    titleFr: 'Bien mâcher et manger lentement',
    titleAr: 'المضغ الجيد والأكل ببطء',
    detailFr: 'Prendre son temps à table aide la digestion et évite de trop manger.',
    detailAr: 'الأكل على مهل يسهّل الهضم ويساعدك على الشعور بالشبع.',
    iconType: 'chew',
  },
  {
    id: 'habit-water',
    titleFr: "Boire au moins 1,5 L d'eau",
    titleAr: 'شرب 1.5 لتر ماء على الأقل',
    detailFr: 'Environ 8 verres répartis du matin jusqu’au soir.',
    detailAr: 'حوالي 8 أكواب موزعة من الصباح حتى المساء.',
    iconType: 'water',
  },
  {
    id: 'habit-move',
    titleFr: 'Bouger chaque jour',
    titleAr: 'ممارسة النشاط البدني يومياً',
    detailFr: 'Marcher, faire du sport ou jouer dehors garde le corps fort.',
    detailAr: 'المشي والرياضة يحافظان على قوة الجسم ونشاطه.',
    iconType: 'move',
  },
  {
    id: 'habit-sleep',
    titleFr: 'Bien dormir pour être en forme',
    titleAr: 'النوم الجيد للحفاظ على النشاط',
    detailFr: 'Un bon sommeil aide à grandir et à mieux réussir au collège.',
    detailAr: 'النوم الكافي يساعد على النمو والتركيز في الدراسة.',
    iconType: 'sleep',
  },
  {
    id: 'habit-limit',
    titleFr: 'Limiter la malbouffe',
    titleAr: 'التقليل من الأكل السريع والسكريات',
    detailFr: 'Éviter les fast-foods, les chips, les bonbons et les boissons sucrées.',
    detailAr: 'تجنب الوجبات السريعة، الشيبس، الحلوى والمشروبات الغازية.',
    iconType: 'limit',
  },
];

export const EXPLANATORY_DEVICES: ExplanatoryDevice[] = [
  {
    id: 'illustration',
    titleFr: "L'illustration",
    titleAr: 'التوضيح بالرسم أو الصورة',
    definitionFr:
      'Procédé explicatif qui utilise un dessin ou une image pour rendre une information plus claire et faciliter la compréhension.',
    definitionAr: 'أسلوب شرح يعتمد على الرسم أو الصورة لجعل المعلومة أوضح وأسهل للفهم.',
    exampleFr: 'Les fruits frais sont riches en vitamines (accompagné d’un dessin de pomme et de banane).',
    exampleHighlight: 'un dessin ou une image',
  },
  {
    id: 'schema',
    titleFr: 'Le schéma',
    titleAr: 'المخطط التوضيحي',
    definitionFr:
      'Dessin simplifié et organisé avec des formes ou des flèches qui représente clairement une information.',
    definitionAr: 'رسم مبسّط ومنظم بالأشكال والأسهم لعرض المعلومات بوضوح.',
    exampleFr: 'La pyramide alimentaire est un schéma qui classe les 7 familles d’aliments.',
    exampleHighlight: 'La pyramide alimentaire',
  },
  {
    id: 'photo',
    titleFr: 'La photo',
    titleAr: 'الصورة الحقيقية',
    definitionFr:
      'Image réelle qui montre concrètement un objet, un plat équilibré ou une situation vraie.',
    definitionAr: 'صورة واقعية تعرض شيئاً أو وجبة متوازنة أو موقفاً حقيقياً.',
    exampleFr: 'Une photo d’assiette équilibrée contenant des légumes, du poisson et du riz.',
    exampleHighlight: 'Une image réelle',
  },
  {
    id: 'exemple',
    titleFr: "L'exemple",
    titleAr: 'المثال',
    definitionFr:
      'Sert à appuyer une explication en donnant un cas précis et concret, souvent introduit par « par exemple », « comme » ou « tel que ».',
    definitionAr: 'يُستخدم لتوضيح الفكرة بإعطاء حالة محددة وملموسة.',
    exampleFr: 'Les fruits sont riches en vitamines, comme les oranges, les pommes et les bananes.',
    exampleHighlight: 'comme les oranges, les pommes et les bananes',
  },
];

export const EXAMPLE_INTRODUCERS: ExampleIntroducer[] = [
  {
    id: 'par-exemple',
    fr: 'par exemple',
    ar: 'على سبيل المثال',
    sentenceBefore: 'Je mange des fruits riches en vitamines, ',
    sentenceHighlight: 'par exemple',
    sentenceAfter: ' les pommes et les oranges.',
  },
  {
    id: 'comme',
    fr: 'comme',
    ar: 'مثل',
    sentenceBefore: 'Les aliments riches en fer, ',
    sentenceHighlight: 'comme',
    sentenceAfter: ' les lentilles et les épinards, sont importants pour la santé.',
  },
  {
    id: 'tel-que',
    fr: 'tel que / tels que',
    ar: 'مثل (للمذكر)',
    sentenceBefore: 'Les aliments ',
    sentenceHighlight: 'tels que',
    sentenceAfter: ' le poisson et les œufs apportent des protéines.',
  },
  {
    id: 'telle-que',
    fr: 'telle que / telles que',
    ar: 'مثل (للمؤنث)',
    sentenceBefore: 'Une mauvaise alimentation favorise des maladies ',
    sentenceHighlight: 'telles que',
    sentenceAfter: " l'obésité et le diabète.",
  },
  {
    id: 'notamment',
    fr: 'notamment',
    ar: 'لا سيما / خاصةً',
    sentenceBefore: 'Les produits laitiers, ',
    sentenceHighlight: 'notamment',
    sentenceAfter: ' le lait et le yaourt, apportent du calcium.',
  },
  {
    id: 'ainsi',
    fr: 'ainsi',
    ar: 'وهكذا / وبالتالي',
    sentenceBefore: 'Les féculents donnent de l’énergie ; ',
    sentenceHighlight: 'ainsi',
    sentenceAfter: ', on reste concentré toute la matinée.',
  },
];

export const ORGANIZATION_CONNECTORS: OrganizationConnector[] = [
  {
    id: 'dabord',
    order: 1,
    fr: "D'abord",
    ar: 'أولاً',
    roleFr: 'Commence la première idée de l’explication.',
    modelSentenceFr: "D'abord, il faut consommer des fruits et des légumes chaque jour.",
  },
  {
    id: 'ensuite',
    order: 2,
    fr: 'Ensuite',
    ar: 'ثانياً / بعد ذلك',
    roleFr: 'Ajoute la deuxième étape importante.',
    modelSentenceFr:
      'Ensuite, il est important de manger des produits laitiers comme le lait, le yaourt et le fromage.',
  },
  {
    id: 'puis',
    order: 3,
    fr: 'Puis',
    ar: 'ثم',
    roleFr: 'Continue l’énumération avec la troisième idée.',
    modelSentenceFr:
      'Puis, on doit choisir des féculents : du pain complet, du riz ou des pâtes.',
  },
  {
    id: 'et-enfin',
    order: 4,
    fr: 'Et enfin',
    ar: 'وأخيراً',
    roleFr: 'Termine l’explication par le dernier conseil.',
    modelSentenceFr:
      "Et enfin, il faut boire beaucoup d'eau et limiter les aliments gras, sucrés et trop salés.",
  },
];

export const SORT_GROUPS = [
  {
    id: 'fruits_legumes' as const,
    labelFr: 'Fruits & Légumes',
    labelAr: 'الفواكه والخضروات',
    color: '#568259',
    softBg: '#EDF5EE',
  },
  {
    id: 'feculents' as const,
    labelFr: 'Féculents',
    labelAr: 'النشويات',
    color: '#C5922E',
    softBg: '#FCF5E5',
  },
  {
    id: 'laitiers' as const,
    labelFr: 'Produits laitiers',
    labelAr: 'مشتقات الحليب',
    color: '#3B648F',
    softBg: '#EDF3F8',
  },
  {
    id: 'proteines' as const,
    labelFr: 'Protéines',
    labelAr: 'البروتينات',
    color: '#C96647',
    softBg: '#FDF0EB',
  },
  {
    id: 'limiter' as const,
    labelFr: 'Sucrés / Salés (à limiter)',
    labelAr: 'السكريات والموالح',
    color: '#B0413E',
    softBg: '#FCECEC',
  },
];

export const SORT_FOOD_ITEMS: SortFoodItem[] = [
  {
    id: 'lait',
    fr: 'le lait',
    ar: 'الحليب',
    group: 'laitiers',
    explanationFr: 'Le lait est un produit laitier riche en calcium pour des os solides.',
    explanationAr: 'الحليب من مشتقات الحليب الغنية بالكالسيوم.',
  },
  {
    id: 'pomme',
    fr: 'la pomme',
    ar: 'التفاحة',
    group: 'fruits_legumes',
    explanationFr: 'La pomme est un fruit riche en vitamines et en fibres.',
    explanationAr: 'التفاحة فاكهة غنية بالفيتامينات والألياف.',
  },
  {
    id: 'pain',
    fr: 'le pain',
    ar: 'الخبز',
    group: 'feculents',
    explanationFr: "Le pain est un féculent qui donne de l'énergie au corps.",
    explanationAr: 'الخبز من النشويات التي تمنح الطاقة للجسم.',
  },
  {
    id: 'poisson',
    fr: 'le poisson',
    ar: 'السمك',
    group: 'proteines',
    explanationFr: 'Le poisson apporte d’excellentes protéines pour la croissance.',
    explanationAr: 'السمك غني بالبروتينات المهمة للنمو.',
  },
  {
    id: 'carotte',
    fr: 'la carotte',
    ar: 'الجزرة',
    group: 'fruits_legumes',
    explanationFr: 'La carotte est un légume plein de vitamines qui protège la santé.',
    explanationAr: 'الجزرة خضار غني بالفيتامينات.',
  },
  {
    id: 'fromage',
    fr: 'le fromage',
    ar: 'الجبن',
    group: 'laitiers',
    explanationFr: 'Le fromage est fabriqué à partir du lait : il renforce les os et les dents.',
    explanationAr: 'الجبن من منتجات الحليب المقوّية للعظام والأسنان.',
  },
  {
    id: 'riz',
    fr: 'le riz',
    ar: 'الأرز',
    group: 'feculents',
    explanationFr: "Le riz est une céréale (féculent) qui fournit de l'énergie durable.",
    explanationAr: 'الأرز من الحبوب والنشويات المولّدة للطاقة.',
  },
  {
    id: 'viande',
    fr: 'la viande',
    ar: 'اللحم',
    group: 'proteines',
    explanationFr: 'La viande est riche en protéines qui construisent nos muscles.',
    explanationAr: 'اللحم غني بالبروتينات التي تبني العضلات.',
  },
  {
    id: 'banane',
    fr: 'la banane',
    ar: 'الموزة',
    group: 'fruits_legumes',
    explanationFr: 'La banane est un fruit riche en vitamines et minéraux.',
    explanationAr: 'الموزة فاكهة غنية بالفيتامينات والمعادن.',
  },
  {
    id: 'oeufs',
    fr: 'les œufs',
    ar: 'البيض',
    group: 'proteines',
    explanationFr: 'Les œufs contiennent des protéines très utiles pour grandir.',
    explanationAr: 'البيض يحتوي على بروتينات ضرورية للنمو.',
  },
  {
    id: 'bonbons',
    fr: 'les bonbons',
    ar: 'الحلوى',
    group: 'limiter',
    explanationFr: 'Les bonbons contiennent trop de sucre : ils favorisent les caries et le diabète.',
    explanationAr: 'الحلوى غنية بالسكر ويجب التقليل منها لتجنب تسوس الأسنان والسكري.',
  },
  {
    id: 'chips',
    fr: 'les chips',
    ar: 'رقائق الشيبس',
    group: 'limiter',
    explanationFr: 'Les chips sont trop salées et trop grasses : elles font partie de la malbouffe.',
    explanationAr: 'الشيبس غنية بالملح والدهون وتُعدّ من الأكل غير الصحي.',
  },
];

export const READING_PASSAGE = {
  titleFr: 'Une alimentation saine',
  titleAr: 'التغذية الصحية',
  paragraphs: [
    'Pour rester en bonne santé, il faut adopter une alimentation saine et équilibrée. Mais quels aliments faut-il manger et lesquels doit-on limiter ?',
    "D'abord, les fruits et les légumes sont importants pour notre corps, car ils sont riches en vitamines. Ensuite, le lait et les produits laitiers renforcent les os et les dents. Puis, les féculents, comme le pain, le riz et les pâtes, donnent de l'énergie à notre corps. Enfin, le poisson, la viande et les œufs apportent des protéines qui aident notre corps à grandir.",
    "Cependant, il faut limiter les bonbons, les chips et les boissons gazeuses, car ils contiennent beaucoup de sucre, de sel ou de matières grasses. La malbouffe est une alimentation malsaine qui peut favoriser certaines maladies telles que l'obésité, le diabète et l'hypertension.",
    'Il est donc important de manger varié et équilibré pour rester en bonne santé.',
  ],
};

export const TRUE_FALSE_ITEMS: TrueFalseItem[] = [
  {
    id: 'tf-1',
    statementFr: 'Les fruits et les légumes sont riches en vitamines.',
    answer: true,
    explanationFr: 'Vrai ! Les fruits et les légumes apportent des vitamines, des minéraux et des fibres.',
    keyTermFr: 'vitamines',
    keyTermAr: 'الفيتامينات',
  },
  {
    id: 'tf-2',
    statementFr: 'Le lait et les produits laitiers affaiblissent les os et les dents.',
    answer: false,
    explanationFr: 'Faux ! Grâce au calcium, ils renforcent les os et les dents.',
    keyTermFr: 'renforcent',
    keyTermAr: 'يقوّي',
  },
  {
    id: 'tf-3',
    statementFr: "Les féculents donnent de l'énergie à notre corps.",
    answer: true,
    explanationFr: 'Vrai ! Le pain, le riz, les pâtes et les pommes de terre fournissent de l’énergie.',
    keyTermFr: 'énergie',
    keyTermAr: 'الطاقة',
  },
  {
    id: 'tf-4',
    statementFr: 'Les bonbons, les chips et les boissons gazeuses sont à consommer sans limite.',
    answer: false,
    explanationFr: 'Faux ! Il faut les limiter ou les éviter car ils sont trop sucrés, salés ou gras.',
    keyTermFr: 'limiter',
    keyTermAr: 'التقليل من',
  },
  {
    id: 'tf-5',
    statementFr: 'Le poisson, la viande et les œufs apportent des protéines.',
    answer: true,
    explanationFr: 'Vrai ! Ces aliments aident le corps à grandir et à réparer les muscles.',
    keyTermFr: 'protéines',
    keyTermAr: 'البروتينات',
  },
];

export const COMPREHENSION_QUESTIONS: ComprehensionQuestion[] = [
  {
    id: 'cq-1',
    questionFr: 'Quel est le type du texte « Une alimentation saine » ?',
    options: [
      { id: 'a', labelFr: 'Narratif', ar: 'سردي' },
      { id: 'b', labelFr: 'Explicatif', ar: 'تفسيري / شرحي' },
      { id: 'c', labelFr: 'Descriptif', ar: 'وصفي' },
    ],
    correctOptionId: 'b',
    explanationFr: "C'est un texte explicatif : il explique quels aliments choisir pour rester en bonne santé.",
    explanationAr: 'إنه نص تفسيري يشرح كيفية تناول غذاء صحي.',
  },
  {
    id: 'cq-2',
    questionFr: 'Quel mot du texte est un synonyme de « nourriture » ?',
    options: [
      { id: 'a', labelFr: 'alimentation', ar: 'التغذية / الغذاء' },
      { id: 'b', labelFr: 'hypertension', ar: 'ارتفاع الضغط' },
      { id: 'c', labelFr: 'vitamines', ar: 'الفيتامينات' },
    ],
    correctOptionId: 'a',
    explanationFr: '« Alimentation » a le même sens général que « nourriture ».',
    explanationAr: 'كلمة alimentation مرادفة لكلمة nourriture (الغذاء).',
  },
  {
    id: 'cq-3',
    questionFr: 'Quel mot du texte est un antonyme (contraire) de « saine » ?',
    options: [
      { id: 'a', labelFr: 'variée', ar: 'متنوعة' },
      { id: 'b', labelFr: 'équilibrée', ar: 'متوازنة' },
      { id: 'c', labelFr: 'malsaine', ar: 'غير صحية' },
    ],
    correctOptionId: 'c',
    explanationFr: 'Le contraire de « saine » est « malsaine » (avec le préfixe mal-).',
    explanationAr: 'ضد كلمة saine (صحية) هو malsaine (غير صحية).',
  },
  {
    id: 'cq-4',
    questionFr: 'Quelles maladies la malbouffe peut-elle favoriser selon le texte ?',
    options: [
      { id: 'a', labelFr: 'La croissance et la mémoire', ar: 'النمو والذاكرة' },
      { id: 'b', labelFr: "L'obésité, le diabète et l'hypertension", ar: 'السمنة، السكري وارتفاع ضغط الدم' },
      { id: 'c', labelFr: 'Des os solides et des dents fortes', ar: 'عظام وأسنان قوية' },
    ],
    correctOptionId: 'b',
    explanationFr: "La malbouffe favorise l'obésité, le diabète, l'hypertension et les caries.",
    explanationAr: 'الأكل غير الصحي يسبب السمنة والسكري وارتفاع ضغط الدم.',
  },
  {
    id: 'cq-5',
    questionFr: "Quelle quantité d'eau faut-il boire au moins chaque jour ?",
    options: [
      { id: 'a', labelFr: 'Un seul verre par jour', ar: 'كوب واحد فقط' },
      { id: 'b', labelFr: 'Au moins 1,5 litre par jour', ar: '1.5 لتر على الأقل يومياً' },
      { id: 'c', labelFr: 'Uniquement des sodas', ar: 'المشروبات الغازية فقط' },
    ],
    correctOptionId: 'b',
    explanationFr: "Il faut boire au moins 1,5 litre d'eau par jour pour bien hydrater le corps.",
    explanationAr: 'يجب شرب 1.5 لتر من الماء على الأقل يومياً.',
  },
];

export const MEAL_BUILDER_OPTIONS: Record<
  'petitDejeuner' | 'dejeuner' | 'gouter' | 'diner',
  { labelFr: string; ar: string; healthy: boolean; group: string }[]
> = {
  petitDejeuner: [
    { labelFr: 'Lait', ar: 'حليب', healthy: true, group: 'laitiers' },
    { labelFr: 'Yaourt nature', ar: 'ياغورت طبيعي', healthy: true, group: 'laitiers' },
    { labelFr: 'Pain complet', ar: 'خبز كامل', healthy: true, group: 'feculents' },
    { labelFr: 'Flocons de céréales', ar: 'رقائق الحبوب', healthy: true, group: 'feculents' },
    { labelFr: 'Pomme', ar: 'تفاحة', healthy: true, group: 'fruits' },
    { labelFr: 'Orange', ar: 'برتقالة', healthy: true, group: 'fruits' },
    { labelFr: 'Bonbons', ar: 'حلوى', healthy: false, group: 'limiter' },
  ],
  dejeuner: [
    { labelFr: 'Carottes et salade', ar: 'جزر وسلطة', healthy: true, group: 'fruits' },
    { labelFr: 'Légumes sautés', ar: 'خضار مطهوة', healthy: true, group: 'fruits' },
    { labelFr: 'Poisson', ar: 'سمك', healthy: true, group: 'proteines' },
    { labelFr: 'Poulet / Viande', ar: 'دجاج / لحم', healthy: true, group: 'proteines' },
    { labelFr: 'Lentilles', ar: 'عدس', healthy: true, group: 'proteines' },
    { labelFr: 'Riz', ar: 'أرز', healthy: true, group: 'feculents' },
    { labelFr: 'Pâtes', ar: 'معكرونة', healthy: true, group: 'feculents' },
    { labelFr: 'Fast-food et soda', ar: 'وجبة سريعة وصودا', healthy: false, group: 'limiter' },
  ],
  gouter: [
    { labelFr: 'Banane', ar: 'موزة', healthy: true, group: 'fruits' },
    { labelFr: 'Pomme fraîche', ar: 'تفاحة طازجة', healthy: true, group: 'fruits' },
    { labelFr: 'Yaourt', ar: 'ياغورت', healthy: true, group: 'laitiers' },
    { labelFr: 'Tranche de pain complet', ar: 'شريحة خبز كامل', healthy: true, group: 'feculents' },
    { labelFr: 'Chips salées', ar: 'شيبس مالح', healthy: false, group: 'limiter' },
  ],
  diner: [
    { labelFr: 'Soupe de légumes', ar: 'حساء الخضار', healthy: true, group: 'fruits' },
    { labelFr: 'Salade de tomates', ar: 'سلطة طماطم', healthy: true, group: 'fruits' },
    { labelFr: 'Pain complet', ar: 'خبز كامل', healthy: true, group: 'feculents' },
    { labelFr: 'Œuf dur', ar: 'بيضة مسلوقة', healthy: true, group: 'proteines' },
    { labelFr: 'Fromage', ar: 'جبن', healthy: true, group: 'laitiers' },
    { labelFr: 'Soda sucré', ar: 'مشروب غازي', healthy: false, group: 'limiter' },
  ],
};

export const HEALTHY_BENEFITS: {
  id: string;
  before: string;
  keywordFr: string;
  keywordAr: string;
  after: string;
  fullText: string;
}[] = [
  {
    id: 'ben-1',
    before: 'Elle donne de ',
    keywordFr: "l'énergie",
    keywordAr: 'الطاقة',
    after: ' pour toute la journée.',
    fullText: "Elle donne de l'énergie pour toute la journée.",
  },
  {
    id: 'ben-2',
    before: 'Elle renforce le ',
    keywordFr: 'système immunitaire',
    keywordAr: 'الجهاز المناعي',
    after: '.',
    fullText: 'Elle renforce le système immunitaire.',
  },
  {
    id: 'ben-3',
    before: 'Elle aide à ',
    keywordFr: 'grandir',
    keywordAr: 'النمو / الكبر',
    after: ' et à bien se développer.',
    fullText: 'Elle aide à grandir et à bien se développer.',
  },
  {
    id: 'ben-4',
    before: 'Elle prévient les ',
    keywordFr: 'maladies',
    keywordAr: 'الأمراض',
    after: ' (obésité, diabète, maladies cardiaques…).',
    fullText: "Elle prévient les maladies comme l'obésité, le diabète et les maladies cardiaques.",
  },
  {
    id: 'ben-5',
    before: 'Elle améliore la ',
    keywordFr: 'concentration',
    keywordAr: 'التركيز',
    after: ' et la mémoire à l’école.',
    fullText: "Elle améliore la concentration et la mémoire à l'école.",
  },
];

export const HEALTHY_RULES: {
  id: string;
  textBefore: string;
  keywordFr: string;
  keywordAr: string;
  textAfter: string;
}[] = [
  {
    id: 'rule-1',
    textBefore: 'Consommer des ',
    keywordFr: 'fruits et des légumes',
    keywordAr: 'الفواكه والخضروات',
    textAfter: ' chaque jour (au moins 5 par jour).',
  },
  {
    id: 'rule-2',
    textBefore: 'Manger des ',
    keywordFr: 'féculents',
    keywordAr: 'النشويات',
    textAfter: ' en quantité raisonnable.',
  },
  {
    id: 'rule-3',
    textBefore: 'Privilégier les ',
    keywordFr: 'produits laitiers',
    keywordAr: 'مشتقات الحليب',
    textAfter: ' (lait, yaourt, fromage).',
  },
  {
    id: 'rule-4',
    textBefore: 'Manger du ',
    keywordFr: 'poisson',
    keywordAr: 'السمك',
    textAfter: ' au moins 1 à 2 fois par semaine.',
  },
  {
    id: 'rule-5',
    textBefore: 'Limiter les aliments riches en ',
    keywordFr: 'sucre et en gras',
    keywordAr: 'السكر والدهون',
    textAfter: '.',
  },
  {
    id: 'rule-6',
    textBefore: "Boire de l'",
    keywordFr: 'eau régulièrement',
    keywordAr: 'الماء بانتظام',
    textAfter: ' (au moins 1,5 litre par jour).',
  },
];

export const SECOND_GROUP_VERBS = [
  {
    infinitive: 'finir',
    ar: 'أنهى / أكمل',
    forms: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'],
  },
  {
    infinitive: 'choisir',
    ar: 'اختار',
    forms: ['choisis', 'choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent'],
  },
  {
    infinitive: 'nourrir',
    ar: 'غذّى / أطعم',
    forms: ['nourris', 'nourris', 'nourrit', 'nourrissons', 'nourrissez', 'nourrissent'],
  },
  {
    infinitive: 'grandir',
    ar: 'كبر / نما',
    forms: ['grandis', 'grandis', 'grandit', 'grandissons', 'grandissez', 'grandissent'],
  },
];

export const CONJUGATION_PRONOUNS = [
  { subject: 'Je', ar: 'أنا', ending: '-is' },
  { subject: 'Tu', ar: 'أنتَ / أنتِ', ending: '-is' },
  { subject: 'Il / Elle', ar: 'هو / هي', ending: '-it' },
  { subject: 'Nous', ar: 'نحن', ending: '-issons' },
  { subject: 'Vous', ar: 'أنتم', ending: '-issez' },
  { subject: 'Ils / Elles', ar: 'هم / هنّ', ending: '-issent' },
];

export const CONJUGATION_ACTIVITY = [
  {
    id: 'conj-1',
    before: 'Ma sœur ',
    options: ['finis', 'finit'],
    correct: 'finit',
    after: ' ses devoirs avant le dîner.',
    ruleFr: '« Ma sœur » = Elle → terminaison -it (finit).',
    ar: 'أختي تُنهي واجباتها.',
  },
  {
    id: 'conj-2',
    before: 'Les lions ',
    options: ['se nourrissons', 'se nourrissent'],
    correct: 'se nourrissent',
    after: ' de viande.',
    ruleFr: '« Les lions » = Ils → terminaison -issent (se nourrissent).',
    ar: 'الأسود تتغذى على اللحم.',
  },
  {
    id: 'conj-3',
    before: 'Maman ',
    options: ['farcis', 'farcit'],
    correct: 'farcit',
    after: ' les courgettes avec du riz.',
    ruleFr: '« Maman » = Elle → terminaison -it (farcit).',
    ar: 'أمي تحشو الكوسة بالأرز.',
  },
  {
    id: 'conj-4',
    before: 'Vous ',
    options: ['grandis', 'grandissez'],
    correct: 'grandissez',
    after: ' vite grâce aux aliments sains.',
    ruleFr: '« Vous » → terminaison -issez (grandissez).',
    ar: 'أنتم تكبرون بسرعة بفضل الأغذية الصحية.',
  },
];

export const ADJECTIVE_AGREEMENT_ACTIVITY = [
  {
    id: 'adj-1',
    phrase: 'un repas équilibré',
    ar: 'وجبة متوازنة',
    noun: 'repas',
    adjective: 'équilibré',
    gender: 'Masculin' as const,
    number: 'Singulier' as const,
  },
  {
    id: 'adj-2',
    phrase: 'une boisson gazeuse',
    ar: 'مشروب غازي',
    noun: 'boisson',
    adjective: 'gazeuse',
    gender: 'Féminin' as const,
    number: 'Singulier' as const,
  },
  {
    id: 'adj-3',
    phrase: 'des aliments salés',
    ar: 'أغذية مالحة',
    noun: 'aliments',
    adjective: 'salés',
    gender: 'Masculin' as const,
    number: 'Pluriel' as const,
  },
  {
    id: 'adj-4',
    phrase: 'une assiette variée',
    ar: 'طبق متنوّع',
    noun: 'assiette',
    adjective: 'variée',
    gender: 'Féminin' as const,
    number: 'Singulier' as const,
  },
];

export const ILLUSTRATION_VOCAB_ACTIVITY = [
  {
    id: 'ill-1',
    before: 'Les produits laitiers : ',
    after: ' contiennent du calcium.',
    options: [
      { id: 'a', label: 'le lait, le yaourt et le fromage', ar: 'الحليب والياغورت والجبن' },
      { id: 'b', label: 'les chips et les bonbons', ar: 'الشيبس والحلوى' },
    ],
    correctId: 'a',
    fullFr: 'Les produits laitiers : le lait, le yaourt et le fromage contiennent du calcium.',
  },
  {
    id: 'ill-2',
    before: 'Je mange équilibré pour éviter les maladies graves telles que ',
    after: '.',
    options: [
      { id: 'a', label: "l'obésité et le diabète", ar: 'السمنة والسكري' },
      { id: 'b', label: 'les pommes et les bananes', ar: 'التفاح والموز' },
    ],
    correctId: 'a',
    fullFr: "Je mange équilibré pour éviter les maladies graves telles que l'obésité et le diabète.",
  },
  {
    id: 'ill-3',
    before: 'Les protéines comme ',
    after: ' sont les briques de nos muscles.',
    options: [
      { id: 'a', label: 'la viande, le poisson et les œufs', ar: 'اللحم والسمك والبيض' },
      { id: 'b', label: 'les sodas et les gâteaux', ar: 'المشروبات الغازية والحلويات' },
    ],
    correctId: 'a',
    fullFr: 'Les protéines comme la viande, le poisson et les œufs sont les briques de nos muscles.',
  },
  {
    id: 'ill-4',
    before: "J'adore les fruits frais, par exemple ",
    after: '.',
    options: [
      { id: 'a', label: 'la pomme et la banane', ar: 'التفاحة والموزة' },
      { id: 'b', label: 'le beurre et le sel', ar: 'الزبدة والملح' },
    ],
    correctId: 'a',
    fullFr: "J'adore les fruits frais, par exemple la pomme et la banane.",
  },
];

export interface VisualQuizItem {
  id: string;
  svgKey:
    | 'water'
    | 'apple'
    | 'carrot'
    | 'bread'
    | 'cheese'
    | 'milk'
    | 'fish'
    | 'eggs'
    | 'oil'
    | 'candy';
  pyramidLevelFr: string;
  pyramidLevelAr: string;
  hintFr: string;
  correctId: string;
  options: { id: string; fr: string; ar: string }[];
  encouragementFr: string;
  explanationAr: string;
}

export const VISUAL_QUIZ_ITEMS: VisualQuizItem[] = [
  {
    id: 'vq-1',
    svgKey: 'water',
    pyramidLevelFr: 'Niveau 1 · Base (à volonté)',
    pyramidLevelAr: 'المستوى 1 · الماء والمشروبات غير المحلاة',
    hintFr: 'On doit en boire au moins 1,5 litre chaque jour !',
    correctId: 'water',
    options: [
      { id: 'water', fr: "Le verre d'eau", ar: 'كوب الماء' },
      { id: 'milk', fr: 'Le lait', ar: 'الحليب' },
      { id: 'soda', fr: 'Le soda', ar: 'المشروب الغازي' },
      { id: 'oil', fr: "L'huile d'olive", ar: 'زيت الزيتون' },
    ],
    encouragementFr: "Super ! L'eau est à la base de la pyramide : c'est la vie !",
    explanationAr: 'ممتاز! الماء في قاعدة الهرم الغذائي ويجب شربه بكثرة.',
  },
  {
    id: 'vq-2',
    svgKey: 'apple',
    pyramidLevelFr: 'Niveau 2 · Fruits et légumes',
    pyramidLevelAr: 'المستوى 2 · الفواكه والخضروات',
    hintFr: 'Un fruit croquant plein de vitamines et de fibres.',
    correctId: 'apple',
    options: [
      { id: 'carrot', fr: 'La carotte', ar: 'الجزرة' },
      { id: 'apple', fr: 'La pomme', ar: 'التفاحة' },
      { id: 'cheese', fr: 'Le fromage', ar: 'الجبن' },
      { id: 'candy', fr: 'Les bonbons', ar: 'الحلوى' },
    ],
    encouragementFr: 'Bravo ! La pomme est un fruit riche en vitamines (au moins 5 par jour) !',
    explanationAr: 'أحسنت! التفاحة فاكهة غنية بالفيتامينات والألياف.',
  },
  {
    id: 'vq-3',
    svgKey: 'bread',
    pyramidLevelFr: 'Niveau 3 · Les féculents',
    pyramidLevelAr: 'المستوى 3 · النشويات والحبوب',
    hintFr: 'Cet aliment donne de l’énergie à chaque repas.',
    correctId: 'bread',
    options: [
      { id: 'fish', fr: 'Le poisson', ar: 'السمك' },
      { id: 'eggs', fr: 'Les œufs', ar: 'البيض' },
      { id: 'bread', fr: 'Le pain complet', ar: 'الخبز الكامل' },
      { id: 'milk', fr: 'Le lait', ar: 'الحليب' },
    ],
    encouragementFr: 'Génial ! Le pain complet est un féculent qui donne de l’énergie !',
    explanationAr: 'رائع! الخبز الكامل من النشويات التي تمنحك الطاقة.',
  },
  {
    id: 'vq-4',
    svgKey: 'cheese',
    pyramidLevelFr: 'Niveau 4 · Produits laitiers',
    pyramidLevelAr: 'المستوى 4 · الحليب ومشتقاته',
    hintFr: 'Il apporte du calcium pour avoir des os solides.',
    correctId: 'cheese',
    options: [
      { id: 'cheese', fr: 'Le fromage', ar: 'الجبن' },
      { id: 'bread', fr: 'Le pain', ar: 'الخبز' },
      { id: 'oil', fr: "L'huile", ar: 'الزيت' },
      { id: 'apple', fr: 'La pomme', ar: 'التفاحة' },
    ],
    encouragementFr: 'Champion ! Le fromage est un produit laitier plein de calcium !',
    explanationAr: 'بطل! الجبن من مشتقات الحليب الغنية بالكالسيوم لتقوية العظام.',
  },
  {
    id: 'vq-5',
    svgKey: 'fish',
    pyramidLevelFr: 'Niveau 5 · Les protéines',
    pyramidLevelAr: 'المستوى 5 · البروتينات',
    hintFr: 'On conseille d’en manger 1 à 2 fois par semaine pour grandir !',
    correctId: 'fish',
    options: [
      { id: 'carrot', fr: 'La carotte', ar: 'الجزرة' },
      { id: 'water', fr: "L'eau", ar: 'الماء' },
      { id: 'candy', fr: 'Les bonbons', ar: 'الحلوى' },
      { id: 'fish', fr: 'Le poisson', ar: 'السمك' },
    ],
    encouragementFr: 'Fantastique ! Le poisson apporte des protéines pour tes muscles !',
    explanationAr: 'رائع جداً! السمك غني بالبروتينات التي تبني العضلات.',
  },
  {
    id: 'vq-6',
    svgKey: 'carrot',
    pyramidLevelFr: 'Niveau 2 · Fruits et légumes',
    pyramidLevelAr: 'المستوى 2 · الفواكه والخضروات',
    hintFr: 'Un légume orange qui protège contre les maladies.',
    correctId: 'carrot',
    options: [
      { id: 'bread', fr: 'Le pain', ar: 'الخبز' },
      { id: 'carrot', fr: 'La carotte', ar: 'الجزرة' },
      { id: 'eggs', fr: 'Les œufs', ar: 'البيض' },
      { id: 'cheese', fr: 'Le fromage', ar: 'الجبن' },
    ],
    encouragementFr: 'Bravo ! La carotte est un légume plein de vitamines !',
    explanationAr: 'أحسنت! الجزرة خضار غني بالفيتامينات المفيدة للجسم.',
  },
  {
    id: 'vq-7',
    svgKey: 'milk',
    pyramidLevelFr: 'Niveau 4 · Produits laitiers',
    pyramidLevelAr: 'المستوى 4 · الحليب ومشتقاته',
    hintFr: 'Idéal le matin au petit-déjeuner pour des dents fortes !',
    correctId: 'milk',
    options: [
      { id: 'milk', fr: 'Le lait', ar: 'الحليب' },
      { id: 'water', fr: "L'eau", ar: 'الماء' },
      { id: 'oil', fr: "L'huile d'olive", ar: 'زيت الزيتون' },
      { id: 'fish', fr: 'Le poisson', ar: 'السمك' },
    ],
    encouragementFr: 'Super ! Le lait renforce tes os et tes dents grâce au calcium !',
    explanationAr: 'ممتاز! الحليب يقوّي العظام والأسنان بفضل الكالسيوم.',
  },
  {
    id: 'vq-8',
    svgKey: 'eggs',
    pyramidLevelFr: 'Niveau 5 · Les protéines',
    pyramidLevelAr: 'المستوى 5 · البروتينات',
    hintFr: 'Ils appartiennent à la même famille que la viande et le poisson.',
    correctId: 'eggs',
    options: [
      { id: 'apple', fr: 'La pomme', ar: 'التفاحة' },
      { id: 'eggs', fr: 'Les œufs', ar: 'البيض' },
      { id: 'cheese', fr: 'Le fromage', ar: 'الجبن' },
      { id: 'bread', fr: 'Le pain', ar: 'الخبز' },
    ],
    encouragementFr: 'Bravo ! Les œufs sont riches en protéines pour bien grandir !',
    explanationAr: 'أحسنت! البيض غني بالبروتينات المهمة للنمو.',
  },
  {
    id: 'vq-9',
    svgKey: 'oil',
    pyramidLevelFr: 'Niveau 6 · Matières grasses (à limiter)',
    pyramidLevelAr: 'المستوى 6 · المواد الدهنية (بكميات محدودة)',
    hintFr: 'Une matière grasse à consommer en petite quantité.',
    correctId: 'oil',
    options: [
      { id: 'water', fr: "L'eau", ar: 'الماء' },
      { id: 'candy', fr: 'Les bonbons', ar: 'الحلوى' },
      { id: 'oil', fr: "L'huile d'olive", ar: 'زيت الزيتون' },
      { id: 'milk', fr: 'Le lait', ar: 'الحليب' },
    ],
    encouragementFr: "Bien joué ! L'huile d'olive est une matière grasse à utiliser avec modération !",
    explanationAr: 'أحسنت! زيت الزيتون من الدهون الصحية التي نستهلكها بكمية قليلة.',
  },
  {
    id: 'vq-10',
    svgKey: 'candy',
    pyramidLevelFr: 'Niveau 7 · Sommet (très rarement)',
    pyramidLevelAr: 'المستوى 7 · السكريات (نادراً جداً)',
    hintFr: 'Tout en haut de la pyramide : trop sucré pour les dents !',
    correctId: 'candy',
    options: [
      { id: 'candy', fr: 'Les bonbons', ar: 'الحلوى' },
      { id: 'carrot', fr: 'La carotte', ar: 'الجزرة' },
      { id: 'fish', fr: 'Le poisson', ar: 'السمك' },
      { id: 'apple', fr: 'La pomme', ar: 'التفاحة' },
    ],
    encouragementFr: 'Parfait ! Les bonbons sont au sommet de la pyramide : à limiter pour éviter les caries !',
    explanationAr: 'رائع! الحلوى في قمة الهرم ويجب التقليل منها لتجنب تسوس الأسنان.',
  },
];

export interface SynonymPair {
  id: string;
  wordFr: string;
  synonymFr: string;
  ar: string;
  exampleFr: string;
}

export const SYNONYM_PAIRS: SynonymPair[] = [
  {
    id: 'syn-1',
    wordFr: 'nourriture',
    synonymFr: 'alimentation',
    ar: 'الغذاء / الطعام',
    exampleFr: 'Une bonne nourriture = une bonne alimentation.',
  },
  {
    id: 'syn-2',
    wordFr: 'manger',
    synonymFr: 'consommer',
    ar: 'يأكل / يتناول',
    exampleFr: 'Je mange des fruits = je consomme des fruits.',
  },
  {
    id: 'syn-3',
    wordFr: 'limiter',
    synonymFr: 'réduire',
    ar: 'يقلّل / يحدّ من',
    exampleFr: 'Il faut limiter le sucre = il faut réduire le sucre.',
  },
  {
    id: 'syn-4',
    wordFr: 'grandir',
    synonymFr: 'se développer',
    ar: 'ينمو / يكبر',
    exampleFr: 'Les protéines aident à grandir = à se développer.',
  },
  {
    id: 'syn-5',
    wordFr: 'varié',
    synonymFr: 'diversifié',
    ar: 'متنوّع',
    exampleFr: 'Un repas varié = un repas diversifié.',
  },
  {
    id: 'syn-6',
    wordFr: 'important',
    synonymFr: 'indispensable',
    ar: 'مهم / ضروري',
    exampleFr: "L'eau est importante = l'eau est indispensable.",
  },
  {
    id: 'syn-7',
    wordFr: 'prévenir',
    synonymFr: 'éviter',
    ar: 'يقي من / يتجنب',
    exampleFr: 'Manger sain prévient les maladies = évite les maladies.',
  },
  {
    id: 'syn-8',
    wordFr: 'solide',
    synonymFr: 'fort',
    ar: 'قوي / متين',
    exampleFr: 'Le calcium donne des os solides = des os forts.',
  },
];

export const SYNONYM_SENTENCE_QUIZ = [
  {
    id: 'sq-1',
    before: 'Pour être en forme, il faut une ',
    targetWord: 'nourriture',
    after: ' équilibrée.',
    options: [
      { id: 'alimentation', fr: 'alimentation', ar: 'التغذية' },
      { id: 'maladie', fr: 'maladie', ar: 'مرض' },
      { id: 'carie', fr: 'carie', ar: 'تسوس' },
    ],
    correctId: 'alimentation',
    explanationFr: '« Alimentation » est le synonyme de « nourriture ».',
    explanationAr: 'كلمة alimentation مرادفة لكلمة nourriture (الغذاء).',
  },
  {
    id: 'sq-2',
    before: 'Je dois ',
    targetWord: 'limiter',
    after: ' les chips et les bonbons.',
    options: [
      { id: 'augmenter', fr: 'augmenter', ar: 'يزيد' },
      { id: 'réduire', fr: 'réduire', ar: 'يقلّل' },
      { id: 'boire', fr: 'boire', ar: 'يشرب' },
    ],
    correctId: 'réduire',
    explanationFr: '« Réduire » a le même sens que « limiter ».',
    explanationAr: 'كلمة réduire تعني التقليل مثل limiter.',
  },
  {
    id: 'sq-3',
    before: 'Il faut ',
    targetWord: 'manger',
    after: ' au moins cinq fruits et légumes par jour.',
    options: [
      { id: 'consommer', fr: 'consommer', ar: 'يتناول / يستهلك' },
      { id: 'dormir', fr: 'dormir', ar: 'ينام' },
      { id: 'oublier', fr: 'oublier', ar: 'ينسى' },
    ],
    correctId: 'consommer',
    explanationFr: '« Consommer » est un synonyme de « manger ».',
    explanationAr: 'كلمة consommer مرادفة لكلمة manger (يتناول).',
  },
  {
    id: 'sq-4',
    before: "Boire de l'eau est ",
    targetWord: 'important',
    after: ' pour rester en bonne santé.',
    options: [
      { id: 'inutile', fr: 'inutile', ar: 'غير مفيد' },
      { id: 'indispensable', fr: 'indispensable', ar: 'ضروري جداً' },
      { id: 'sucré', fr: 'sucré', ar: 'محلّى' },
    ],
    correctId: 'indispensable',
    explanationFr: '« Indispensable » a un sens proche de « important ».',
    explanationAr: 'كلمة indispensable تعني ضروري ومهم.',
  },
];




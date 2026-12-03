export type ModuleId = 'pyramid' | 'meals' | 'explanatory' | 'exercises' | 'notebook';

export type ArabicDisplayMode = 'click' | 'always';

export interface VocabPair {
  fr: string;
  ar: string;
}

export interface PyramidLevel {
  id: number;
  levelLabel: string;
  titleFr: string;
  titleAr: string;
  frequencyFr: string;
  frequencyAr: string;
  roleFr: string;
  roleAr: string;
  tipFr: string;
  tipAr: string;
  foods: VocabPair[];
  risks?: VocabPair[];
  illustrationKey:
    | 'water'
    | 'fruits_veggies'
    | 'starches'
    | 'dairy'
    | 'proteins'
    | 'fats'
    | 'sweets';
  tierColor: string;
  tierSoftBg: string;
  tierText: string;
  tierBorder: string;
}

export interface MealScheduleItem {
  id: 'petit-dejeuner' | 'dejeuner' | 'gouter' | 'diner';
  nameFr: string;
  nameAr: string;
  momentFr: string;
  momentAr: string;
  timeHint: string;
  summaryFr: string;
  summaryAr: string;
  components: VocabPair[];
  tipFr: string;
}

export interface HabitItem {
  id: string;
  titleFr: string;
  titleAr: string;
  detailFr: string;
  detailAr: string;
  iconType: 'variety' | 'chew' | 'water' | 'move' | 'sleep' | 'limit';
}

export interface ExplanatoryDevice {
  id: 'illustration' | 'schema' | 'photo' | 'exemple';
  titleFr: string;
  titleAr: string;
  definitionFr: string;
  definitionAr: string;
  exampleFr: string;
  exampleHighlight: string;
}

export interface ExampleIntroducer {
  id: string;
  fr: string;
  ar: string;
  sentenceBefore: string;
  sentenceHighlight: string;
  sentenceAfter: string;
}

export interface OrganizationConnector {
  id: string;
  order: number;
  fr: string;
  ar: string;
  roleFr: string;
  modelSentenceFr: string;
}

export interface SortFoodItem {
  id: string;
  fr: string;
  ar: string;
  group: 'fruits_legumes' | 'feculents' | 'laitiers' | 'proteines' | 'limiter';
  explanationFr: string;
  explanationAr: string;
}

export interface TrueFalseItem {
  id: string;
  statementFr: string;
  answer: boolean;
  explanationFr: string;
  keyTermFr: string;
  keyTermAr: string;
}

export interface ComprehensionQuestion {
  id: string;
  questionFr: string;
  options: { id: string; labelFr: string; ar?: string }[];
  correctOptionId: string;
  explanationFr: string;
  explanationAr: string;
}

export interface MealPlanData {
  petitDejeuner: string[];
  dejeuner: string[];
  gouter: string[];
  diner: string[];
  waterGlasses: number;
}

export interface StudentNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface ExerciseScores {
  sortingBest: number;
  sortingTotal: number;
  sortingCompleted: boolean;
  mealsMatchBest: number;
  mealsMatchTotal: number;
  mealsMatchCompleted: boolean;
  quizBest: number;
  quizTotal: number;
  quizCompleted: boolean;
  clozeBest: number;
  clozeTotal: number;
  clozeCompleted: boolean;
  visualQuizBest: number;
  visualQuizTotal: number;
  visualQuizCompleted: boolean;
  synonymsBest: number;
  synonymsTotal: number;
  synonymsCompleted: boolean;
}

export interface StudentProgressState {
  visitedPyramidLevels: number[];
  checkedHabits: string[];
  exploredDevices: string[];
  scores: ExerciseScores;
  mealPlan: MealPlanData;
  notes: StudentNote[];
  arabicMode: ArabicDisplayMode;
  audioMuted: boolean;
  lastUpdated: string;
}

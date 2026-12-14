import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { type PackageId } from '../data/siteConfig';
import {
  calculateNutritionSummary,
  defaultFoodPreferences,
  defaultQuizProfile,
  type NutritionSummary,
  type QuizProfile,
} from '../utils/nutrition';

export interface DiaryEntry {
  foodId: string;
  multiplier: number; // 0.5, 1, 1.5, 2 ...
}

interface AppContextValue {
  quizProfile: QuizProfile;
  hasCompletedQuiz: boolean;
  nutritionSummary: NutritionSummary;
  updateQuizProfile: (patch: Partial<QuizProfile>) => void;
  completeQuiz: (finalProfile?: QuizProfile) => void;
  resetQuiz: () => void;

  // Kcal diary
  diary: DiaryEntry[];
  customKcalGoal: number | null;
  effectiveKcalGoal: number;
  setCustomKcalGoal: (kcal: number | null) => void;
  addFoodToDiary: (foodId: string) => void;
  updateFoodMultiplier: (foodId: string, multiplier: number) => void;
  removeFoodFromDiary: (foodId: string) => void;
  clearDiary: () => void;

  // Zalo Modal
  zaloModalOpen: boolean;
  selectedPackage: PackageId;
  openZaloModal: (pkg?: PackageId) => void;
  closeZaloModal: () => void;
  setSelectedPackage: (pkg: PackageId) => void;
}

const QUIZ_STORAGE_KEY = 'bepxanh_quiz_profile_v2';
const QUIZ_DONE_STORAGE_KEY = 'bepxanh_quiz_done_v2';
const DIARY_STORAGE_KEY = 'bepxanh_kcal_diary_v1';
const GOAL_STORAGE_KEY = 'bepxanh_custom_kcal_goal_v1';

const AppContext = createContext<AppContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function hydrateQuizProfile(saved: Partial<QuizProfile> | null): QuizProfile {
  if (!saved) return defaultQuizProfile;
  return {
    ...defaultQuizProfile,
    ...saved,
    age:
      typeof saved.age === 'number' && Number.isFinite(saved.age)
        ? saved.age
        : defaultQuizProfile.age,
    cookingMethods: Array.isArray(saved.cookingMethods)
      ? saved.cookingMethods
      : defaultQuizProfile.cookingMethods,
    foodPreferences: {
      proteins: Array.isArray(saved.foodPreferences?.proteins)
        ? saved.foodPreferences.proteins
        : defaultFoodPreferences.proteins,
      dairy: Array.isArray(saved.foodPreferences?.dairy)
        ? saved.foodPreferences.dairy
        : defaultFoodPreferences.dairy,
      carbs: Array.isArray(saved.foodPreferences?.carbs)
        ? saved.foodPreferences.carbs
        : defaultFoodPreferences.carbs,
      fats: Array.isArray(saved.foodPreferences?.fats)
        ? saved.foodPreferences.fats
        : defaultFoodPreferences.fats,
    },
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [quizProfile, setQuizProfile] = useState<QuizProfile>(() =>
    hydrateQuizProfile(safeReadJson<Partial<QuizProfile> | null>(QUIZ_STORAGE_KEY, null))
  );

  const [hasCompletedQuiz, setHasCompletedQuiz] = useState<boolean>(() =>
    safeReadJson<boolean>(QUIZ_DONE_STORAGE_KEY, false)
  );

  const [diary, setDiary] = useState<DiaryEntry[]>(() =>
    safeReadJson<DiaryEntry[]>(DIARY_STORAGE_KEY, [])
  );

  const [customKcalGoal, setCustomKcalGoalState] = useState<number | null>(() =>
    safeReadJson<number | null>(GOAL_STORAGE_KEY, null)
  );

  const [zaloModalOpen, setZaloModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('30-ngay');

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizProfile));
    } catch {
      // Ignore storage quota / private mode issues
    }
  }, [quizProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_DONE_STORAGE_KEY, JSON.stringify(hasCompletedQuiz));
    } catch {
      // Ignore
    }
  }, [hasCompletedQuiz]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(diary));
    } catch {
      // Ignore
    }
  }, [diary]);

  useEffect(() => {
    try {
      window.localStorage.setItem(GOAL_STORAGE_KEY, JSON.stringify(customKcalGoal));
    } catch {
      // Ignore
    }
  }, [customKcalGoal]);

  const nutritionSummary = useMemo(() => calculateNutritionSummary(quizProfile), [quizProfile]);

  const effectiveKcalGoal = useMemo(() => {
    if (customKcalGoal !== null) return customKcalGoal;
    return 1500;
  }, [customKcalGoal]);

  const updateQuizProfile = (patch: Partial<QuizProfile>) => {
    setQuizProfile((prev) => ({ ...prev, ...patch }));
  };

  const completeQuiz = (finalProfile?: QuizProfile) => {
    const completed: QuizProfile = {
      ...(finalProfile ?? quizProfile),
      completedAt: new Date().toISOString(),
    };
    setQuizProfile(completed);
    setHasCompletedQuiz(true);
  };

  const resetQuiz = () => {
    setHasCompletedQuiz(false);
  };

  const setCustomKcalGoal = (kcal: number | null) => {
    setCustomKcalGoalState(kcal);
  };

  const addFoodToDiary = (foodId: string) => {
    setDiary((prev) => {
      const existing = prev.find((item) => item.foodId === foodId);
      if (existing) {
        return prev.map((item) =>
          item.foodId === foodId
            ? { ...item, multiplier: Math.min(5, Math.round((item.multiplier + 0.5) * 10) / 10) }
            : item
        );
      }
      return [...prev, { foodId, multiplier: 1 }];
    });
  };

  const updateFoodMultiplier = (foodId: string, multiplier: number) => {
    if (multiplier <= 0) {
      setDiary((prev) => prev.filter((item) => item.foodId !== foodId));
      return;
    }
    setDiary((prev) =>
      prev.map((item) => (item.foodId === foodId ? { ...item, multiplier } : item))
    );
  };

  const removeFoodFromDiary = (foodId: string) => {
    setDiary((prev) => prev.filter((item) => item.foodId !== foodId));
  };

  const clearDiary = () => setDiary([]);

  const openZaloModal = (pkg: PackageId = '30-ngay') => {
    setSelectedPackage(pkg);
    setZaloModalOpen(true);
  };

  const closeZaloModal = () => setZaloModalOpen(false);

  const value: AppContextValue = {
    quizProfile,
    hasCompletedQuiz,
    nutritionSummary,
    updateQuizProfile,
    completeQuiz,
    resetQuiz,
    diary,
    customKcalGoal,
    effectiveKcalGoal,
    setCustomKcalGoal,
    addFoodToDiary,
    updateFoodMultiplier,
    removeFoodFromDiary,
    clearDiary,
    zaloModalOpen,
    selectedPackage,
    openZaloModal,
    closeZaloModal,
    setSelectedPackage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp phải được dùng bên trong AppProvider');
  return ctx;
}

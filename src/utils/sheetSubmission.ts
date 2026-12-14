import {
  activityOptions,
  ageGroupOptions,
  cookingConditionOptions,
  cookingMethodOptions,
  foodPreferenceGroups,
  goalOptions,
  occasionOptions,
  painPointOptions,
} from '../data/quizData';
import { siteConfig } from '../data/siteConfig';
import {
  formatSelectedLabels,
  type NutritionSummary,
  type QuizProfile,
} from './nutrition';

export interface SheetQuizPayload {
  submittedAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  gender: string;
  age: number;
  ageGroup: string;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  bmi: number;
  bmiCategory: string;
  bmr: number;
  tdee: number;
  recommendedPackage: string;
  goals: string;
  activityLevel: string;
  painPoints: string;
  cookingCondition: string;
  cookingMethods: string;
  prefProteins: string;
  prefDairy: string;
  prefCarbs: string;
  prefFats: string;
  occasion: string;
}

export function buildSheetPayload(
  profile: QuizProfile,
  summary: NutritionSummary
): SheetQuizPayload {
  const findLabel = (id: string, list: { id: string; label: string }[]) =>
    list.find((item) => item.id === id)?.label ?? id;

  const groupOptions = (key: 'proteins' | 'dairy' | 'carbs' | 'fats') =>
    foodPreferenceGroups.find((g) => g.key === key)?.options ?? [];

  return {
    submittedAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
    customerName: (profile.customerName ?? '').trim(),
    customerPhone: (profile.customerPhone ?? '').trim(),
    customerEmail: (profile.customerEmail ?? '').trim(),
    gender: profile.gender === 'nu' ? 'Nữ' : 'Nam',
    age: profile.age,
    ageGroup: findLabel(profile.ageGroup, ageGroupOptions),
    heightCm: profile.heightCm,
    weightKg: profile.weightKg,
    targetWeightKg: profile.targetWeightKg,
    bmi: summary.bmi.bmi,
    bmiCategory: summary.bmi.category,
    bmr: summary.bmr,
    tdee: summary.tdee,
    recommendedPackage:
      summary.goal.recommendedPackage === '10-ngay'
        ? 'Gói 10 ngày (149.000đ)'
        : 'Gói 30 ngày (399.000đ)',
    goals: formatSelectedLabels(profile.goals, goalOptions).join(' | '),
    activityLevel: findLabel(profile.activityLevel, activityOptions),
    painPoints: formatSelectedLabels(profile.painPoints, painPointOptions).join(' | '),
    cookingCondition: findLabel(profile.cookingCondition, cookingConditionOptions),
    cookingMethods: formatSelectedLabels(profile.cookingMethods, cookingMethodOptions).join(' | '),
    prefProteins: formatSelectedLabels(
      profile.foodPreferences.proteins,
      groupOptions('proteins')
    ).join(', '),
    prefDairy: formatSelectedLabels(profile.foodPreferences.dairy, groupOptions('dairy')).join(
      ', '
    ),
    prefCarbs: formatSelectedLabels(profile.foodPreferences.carbs, groupOptions('carbs')).join(
      ', '
    ),
    prefFats: formatSelectedLabels(profile.foodPreferences.fats, groupOptions('fats')).join(', '),
    occasion: findLabel(profile.occasion, occasionOptions),
  };
}

/**
 * Gửi dữ liệu khảo sát sang Google Sheet qua Apps Script Web App.
 * Luôn non-blocking: không bao giờ ném lỗi hay chặn khách chuyển sang /ket-qua.
 */
export async function submitQuizToGoogleSheet(
  profile: QuizProfile,
  summary: NutritionSummary,
  webhookUrl: string = siteConfig.googleSheetWebhookUrl
): Promise<boolean> {
  const url = webhookUrl.trim();
  if (!url) return false;

  const payload = buildSheetPayload(profile, summary);
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 4500);

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      keepalive: true,
    });
    return true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

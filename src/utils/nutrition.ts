import {
  activityOptions,
  cookingMethodOptions,
  foodPreferenceGroups,
  goalOptions,
  type ActivityLevelId,
  type AgeGroupId,
  type Gender,
} from '../data/quizData';

export interface FoodPreferencesSelection {
  proteins: string[];
  dairy: string[];
  carbs: string[];
  fats: string[];
}

export interface QuizProfile {
  gender: Gender;
  ageGroup: AgeGroupId;
  age: number;
  goals: string[];
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  activityLevel: ActivityLevelId;
  painPoints: string[];
  cookingCondition: string;
  cookingMethods: string[];
  foodPreferences: FoodPreferencesSelection;
  occasion: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  completedAt?: string;
}

export interface BmiAssessment {
  bmi: number;
  category: 'Thiếu cân' | 'Bình thường' | 'Thừa cân' | 'Béo phì độ I' | 'Béo phì độ II';
  tone: 'info' | 'healthy' | 'caution' | 'alert';
  positionPercent: number;
  message: string;
}

export interface TrajectoryPoint {
  day: number;
  label: string;
  weight: number;
}

export interface GoalAssessment {
  diffKg: number; // target - current (negative means lose weight)
  absDiffKg: number;
  percentChange: number;
  mode: 'lose' | 'maintain' | 'gain';
  isMultiStage: boolean;
  isAggressive: boolean;
  recommendedPackage: '10-ngay' | '30-ngay';
  horizonDays: 10 | 30;
  stageEndWeightKg: number;
  stageMinWeightKg: number;
  stageMaxWeightKg: number;
  estimatedCycles: number;
  stageLabel: string;
  stageTargetSummary: string;
  headline: string;
  note: string;
  trajectoryPoints: TrajectoryPoint[];
}

export interface NutritionSummary {
  bmi: BmiAssessment;
  goal: GoalAssessment;
  bmr: number;
  tdee: number;
  targetKcal: number;
  calorieFloorApplied: boolean;
  macros: {
    proteinG: number;
    carbG: number;
    fatG: number;
    proteinHands: string;
    carbCups: string;
    fatThumbs: string;
  };
  trajectoryPoints: TrajectoryPoint[];
}

export interface BefrescoCalorieTier {
  id: string;
  label: string;
  rateLabel: string;
  deltaKcal: number;
  kcal: number;
  percentOfTdee: number;
}

export interface BefrescoTdeeResult {
  bmr: number;
  tdee: number;
  maintainKcal: number;
  lossTiers: BefrescoCalorieTier[];
  gainTiers: BefrescoCalorieTier[];
}

export const defaultFoodPreferences: FoodPreferencesSelection = {
  proteins: ['thit-nac-heo', 'thit-ga-khong-da', 'trung-ga', 'dau-phu'],
  dairy: ['sua-tuoi-khong-duong', 'sua-chua-khong-duong'],
  carbs: ['com-trang', 'com-gao-lut', 'khoai-lang'],
  fats: ['cac-loai-hat', 'dau-thuc-vat'],
};

export const defaultQuizProfile: QuizProfile = {
  gender: 'nu',
  ageGroup: '23-30',
  age: 25,
  goals: ['thuc-don-can-bang', 'thuc-don-ban-ron'],
  heightCm: 160,
  weightKg: 58,
  targetWeightKg: 52,
  activityLevel: 'sedentary',
  painPoints: ['thieu-thoi-gian', 'them-tra-sua'],
  cookingCondition: 'nau-nhanh-15p',
  cookingMethods: ['hap-luoc'],
  foodPreferences: defaultFoodPreferences,
  occasion: 'khoe-dep-ngay',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
};

export function removeVietnameseTones(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  const clamped = Math.min(Math.max(value, inMin), inMax);
  const ratio = (clamped - inMin) / Math.max(inMax - inMin, 0.0001);
  return Math.round((outMin + ratio * (outMax - outMin)) * 10) / 10;
}

/**
 * Chuẩn phân loại BMI người trưởng thành châu Á (IDI & WPRO)
 * Khớp chính xác 4 phân đoạn đều 25% của thanh màu:
 * - [0–25%]: Thiếu cân (< 18.5)
 * - [25–50%]: Bình thường (18.5 – 22.9)
 * - [50–75%]: Thừa cân (23.0 – 24.9)
 * - [75–100%]: Béo phì (>= 25.0)
 */
export function calculateBmi(heightCm: number, weightKg: number): BmiAssessment {
  const heightM = Math.max(heightCm, 100) / 100;
  const rawBmi = weightKg / (heightM * heightM);
  const bmi = Math.round(rawBmi * 10) / 10;

  if (bmi < 18.5) {
    return {
      bmi,
      category: 'Thiếu cân',
      tone: 'info',
      positionPercent: mapRange(bmi, 14, 18.5, 2, 24.5),
      message:
        'Chỉ số BMI của bạn đang khá mảnh. Thực đơn Eat Clean món Việt sẽ tập trung ăn đủ đạm và tinh bột tốt để cơ thể săn chắc, tràn đầy năng lượng hơn.',
    };
  }
  if (bmi < 23) {
    return {
      bmi,
      category: 'Bình thường',
      tone: 'healthy',
      positionPercent: mapRange(bmi, 18.5, 23, 25.5, 49.5),
      message:
        'Bạn đang ở ngưỡng BMI cân đối! Chỉ cần tinh chỉnh khẩu phần và hạn chế đồ nhiều dầu mỡ là vòng eo gọn gàng và cơ thể nhẹ nhõm rõ rệt.',
    };
  }
  if (bmi < 25) {
    return {
      bmi,
      category: 'Thừa cân',
      tone: 'caution',
      positionPercent: mapRange(bmi, 23, 25, 50.5, 74.5),
      message:
        'Đây là thời điểm rất đẹp để điều chỉnh nhịp ăn: chỉ cần tạo thâm hụt calo nhẹ nhàng cùng món Việt là cân nặng giảm êm mà không hề mệt.',
    };
  }
  if (bmi < 30) {
    return {
      bmi,
      category: 'Béo phì độ I',
      tone: 'alert',
      positionPercent: mapRange(bmi, 25, 35, 75.5, 98),
      message:
        'Với chiều cao và cân nặng hiện tại, bạn có thể bắt đầu bằng việc điều chỉnh khẩu phần ăn, cân bằng dinh dưỡng và duy trì vận động phù hợp. Không cần nhịn đói hay giảm cân cấp tốc nhé!',
    };
  }
  return {
    bmi,
    category: 'Béo phì độ II',
    tone: 'alert',
    positionPercent: mapRange(bmi, 25, 35, 75.5, 98),
    message:
      'Với chiều cao và cân nặng hiện tại, bạn có thể bắt đầu bằng việc điều chỉnh khẩu phần ăn, cân bằng dinh dưỡng và duy trì vận động phù hợp. Không cần nhịn đói hay giảm cân cấp tốc nhé!',
  };
}

function buildDayTrajectory(
  startWeight: number,
  endWeight: number,
  horizonDays: 10 | 30
): TrajectoryPoint[] {
  const milestones = horizonDays === 10 ? [1, 3, 5, 8, 10] : [1, 10, 20, 30];
  return milestones.map((day, idx) => {
    const ratio = idx / (milestones.length - 1);
    const eased = 1 - Math.pow(1 - ratio, 1.15);
    const weight = Math.round((startWeight + (endWeight - startWeight) * eased) * 10) / 10;
    return {
      day,
      label: `Ngày ${day}`,
      weight,
    };
  });
}

/**
 * Đánh giá mục tiêu & lộ trình bám sát đúng sản phẩm thực tế của Bếp Xanh:
 * - Gói 10 ngày: phù hợp mục tiêu nhẹ (<= 2 kg)
 * - Gói 30 ngày: giảm an toàn tối đa 4–6 kg / 30 ngày
 * - Mục tiêu > 6 kg: chỉ vẽ Chặng 1 (30 ngày đầu giảm 4–6 kg), không vẽ lộ trình ảo kéo tới 52 tuần
 */
export function assessWeightGoal(weightKg: number, targetWeightKg: number): GoalAssessment {
  const diffKg = Math.round((targetWeightKg - weightKg) * 10) / 10;
  const absDiffKg = Math.round(Math.abs(diffKg) * 10) / 10;
  const percentChange = Math.round((diffKg / Math.max(weightKg, 1)) * 1000) / 10;

  let mode: 'lose' | 'maintain' | 'gain' = 'maintain';
  if (diffKg <= -0.5) mode = 'lose';
  else if (diffKg >= 0.5) mode = 'gain';

  const isAggressive = mode === 'lose' && Math.abs(percentChange) > 20;

  if (mode === 'lose') {
    // Trường hợp 1: giảm <= 2 kg -> Gói 10 ngày
    if (absDiffKg <= 2) {
      const stageEnd = targetWeightKg;
      return {
        diffKg,
        absDiffKg,
        percentChange,
        mode,
        isMultiStage: false,
        isAggressive: false,
        recommendedPackage: '10-ngay',
        horizonDays: 10,
        stageEndWeightKg: stageEnd,
        stageMinWeightKg: stageEnd,
        stageMaxWeightKg: Math.min(weightKg, Math.round((stageEnd + 0.5) * 10) / 10),
        estimatedCycles: 1,
        stageLabel: 'Lộ trình 10 ngày (Gói Khởi Động)',
        stageTargetSummary: `Đạt khoảng ${stageEnd} kg sau 10 ngày`,
        headline: `Mục tiêu giảm ${absDiffKg} kg (${percentChange}%)`,
        note: `Mục tiêu nhẹ nhàng và rất khả thi trong khung Gói 10 ngày (~1,5–2 kg/10 ngày) — hoặc bạn có thể chọn Gói 30 ngày để vừa giảm êm vừa giữ dáng ổn định lâu dài.`,
        trajectoryPoints: buildDayTrajectory(weightKg, stageEnd, 10),
      };
    }

    // Trường hợp 2: giảm > 2 kg đến 6 kg -> 1 chu kỳ Gói 30 ngày
    if (absDiffKg <= 6) {
      const stageEnd = targetWeightKg;
      return {
        diffKg,
        absDiffKg,
        percentChange,
        mode,
        isMultiStage: false,
        isAggressive,
        recommendedPackage: '30-ngay',
        horizonDays: 30,
        stageEndWeightKg: stageEnd,
        stageMinWeightKg: Math.max(35, Math.round((stageEnd - 0.5) * 10) / 10),
        stageMaxWeightKg: Math.round((stageEnd + 0.5) * 10) / 10,
        estimatedCycles: 1,
        stageLabel: 'Lộ trình 30 ngày (Gói Toàn Diện)',
        stageTargetSummary: `Đạt khoảng ${stageEnd} kg sau 30 ngày`,
        headline: `Mục tiêu giảm ${absDiffKg} kg (${percentChange}%)`,
        note: `Vừa đẹp trong 1 chu kỳ Thực đơn 30 ngày của Bếp Xanh (giảm an toàn 4–6 kg/tháng) — ăn no đủ chất, giữ cơ và không lo tăng cân lại.`,
        trajectoryPoints: buildDayTrajectory(weightKg, stageEnd, 30),
      };
    }

    // Trường hợp 3: giảm > 6 kg -> Chặng 1 (30 ngày đầu giảm 4–6 kg)
    const stageEnd = Math.round((weightKg - 5) * 10) / 10;
    const stageMin = Math.round((weightKg - 6) * 10) / 10;
    const stageMax = Math.round((weightKg - 4) * 10) / 10;
    const estimatedCycles = Math.max(2, Math.ceil(absDiffKg / 5));

    return {
      diffKg,
      absDiffKg,
      percentChange,
      mode,
      isMultiStage: true,
      isAggressive: true,
      recommendedPackage: '30-ngay',
      horizonDays: 30,
      stageEndWeightKg: stageEnd,
      stageMinWeightKg: stageMin,
      stageMaxWeightKg: stageMax,
      estimatedCycles,
      stageLabel: 'Chặng 1 — 30 ngày đầu tiên',
      stageTargetSummary: `Giảm 4–6 kg trong 30 ngày đầu (còn khoảng ${stageMin}–${stageMax} kg)`,
      headline: `Mục tiêu tổng giảm ${absDiffKg} kg (${percentChange}%)`,
      note: `Thực đơn 30 ngày của Bếp Xanh giảm an toàn tối đa 4–6 kg/tháng. Với mục tiêu tổng giảm ${absDiffKg} kg, bạn sẽ đi từng chặng 30 ngày bền vững (ước tính khoảng ${estimatedCycles} chu kỳ 30 ngày), bắt đầu ngay Chặng 1: giảm 4–6 kg trong tháng đầu tiên!`,
      trajectoryPoints: buildDayTrajectory(weightKg, stageEnd, 30),
    };
  }

  if (mode === 'gain') {
    const stageGain = Math.min(absDiffKg, 2);
    const stageEnd = Math.round((weightKg + stageGain) * 10) / 10;
    const estimatedCycles = Math.max(1, Math.ceil(absDiffKg / 2));
    return {
      diffKg,
      absDiffKg,
      percentChange,
      mode,
      isMultiStage: absDiffKg > 2,
      isAggressive: false,
      recommendedPackage: '30-ngay',
      horizonDays: 30,
      stageEndWeightKg: stageEnd,
      stageMinWeightKg: weightKg,
      stageMaxWeightKg: stageEnd,
      estimatedCycles,
      stageLabel: 'Lộ trình 30 ngày tăng cân sạch',
      stageTargetSummary: `Hướng tới ${stageEnd} kg sau 30 ngày đầu`,
      headline: `Mục tiêu tăng ${absDiffKg} kg (+${Math.abs(percentChange)}%)`,
      note: `Tập trung tăng cân sạch khoảng 1,5–2 kg/30 ngày nhờ bổ sung đủ đạm chất lượng và tinh bột tốt, hạn chế tích mỡ bụng.`,
      trajectoryPoints: buildDayTrajectory(weightKg, stageEnd, 30),
    };
  }

  // Giữ cân / siết gọn
  return {
    diffKg: 0,
    absDiffKg: 0,
    percentChange: 0,
    mode: 'maintain',
    isMultiStage: false,
    isAggressive: false,
    recommendedPackage: '30-ngay',
    horizonDays: 30,
    stageEndWeightKg: weightKg,
    stageMinWeightKg: Math.round((weightKg - 0.5) * 10) / 10,
    stageMaxWeightKg: weightKg,
    estimatedCycles: 1,
    stageLabel: 'Lộ trình 30 ngày giữ dáng & gọn eo',
    stageTargetSummary: `Ổn định quanh ${weightKg} kg, giảm mỡ bụng sau 30 ngày`,
    headline: 'Mục tiêu giữ cân & siết gọn vóc dáng',
    note: 'Tập trung ăn sạch đủ đạm – rau xanh trong khung 30 ngày để bụng phẳng, eo gọn và duy trì năng lượng tỉnh táo mỗi ngày.',
    trajectoryPoints: buildDayTrajectory(weightKg, weightKg, 30),
  };
}

export function calculateNutritionSummary(profile: QuizProfile): NutritionSummary {
  const age = Number.isFinite(profile.age) && profile.age >= 15 && profile.age <= 80 ? profile.age : 25;

  const activityOption = activityOptions.find((item) => item.id === profile.activityLevel);
  const activityMultiplier = activityOption?.multiplier ?? 1.2;

  // Mifflin-St Jeor equation dùng trực tiếp tuổi thật của khách
  const genderOffset = profile.gender === 'nam' ? 5 : -161;
  const rawBmr = 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * age + genderOffset;
  const bmr = Math.round(rawBmr);
  const tdee = Math.round(rawBmr * activityMultiplier);

  const bmi = calculateBmi(profile.heightCm, profile.weightKg);
  const goal = assessWeightGoal(profile.weightKg, profile.targetWeightKg);

  const minSafeFloor = profile.gender === 'nam' ? 1500 : 1200;
  let targetKcal = tdee;
  let calorieFloorApplied = false;

  if (goal.mode === 'lose') {
    const rawTarget = tdee - 400;
    if (rawTarget < minSafeFloor) {
      targetKcal = minSafeFloor;
      calorieFloorApplied = true;
    } else {
      targetKcal = Math.round(rawTarget / 10) * 10;
    }
  } else if (goal.mode === 'gain') {
    targetKcal = Math.round((tdee + 250) / 10) * 10;
  } else {
    targetKcal = Math.round((tdee - 100) / 10) * 10;
    if (targetKcal < minSafeFloor) {
      targetKcal = minSafeFloor;
      calorieFloorApplied = true;
    }
  }

  // Macro split cân đối Eat Clean Việt Nam: 30% Đạm, 45% Tinh bột, 25% Chất béo tốt
  const proteinG = Math.round((targetKcal * 0.3) / 4);
  const carbG = Math.round((targetKcal * 0.45) / 4);
  const fatG = Math.round((targetKcal * 0.25) / 9);

  // Quy đổi trực quan kiểu Việt (tránh trùng số đầu-cuối)
  const minHands = Math.max(2, Math.floor(proteinG / 28));
  const maxHands = Math.max(minHands, Math.ceil(proteinG / 24));
  const proteinHands =
    minHands === maxHands
      ? `${minHands} lòng bàn tay thịt/cá/trứng`
      : `${minHands}–${maxHands} lòng bàn tay thịt/cá/trứng`;

  const carbCups = `${(carbG / 45).toFixed(1).replace('.0', '')} chén cơm lưng (hoặc khoai/bún tương đương)`;

  const minThumbs = Math.max(2, Math.floor(fatG / 14));
  const maxThumbs = Math.max(minThumbs, Math.ceil(fatG / 11));
  const fatThumbs =
    minThumbs === maxThumbs
      ? `${minThumbs} đốt ngón cái dầu/hạt/bơ`
      : `${minThumbs}–${maxThumbs} đốt ngón cái dầu/hạt/bơ`;

  return {
    bmi,
    goal,
    bmr,
    tdee,
    targetKcal,
    calorieFloorApplied,
    macros: {
      proteinG,
      carbG,
      fatG,
      proteinHands,
      carbCups,
      fatThumbs,
    },
    trajectoryPoints: goal.trajectoryPoints,
  };
}

/**
 * Công thức Harris-Benedict chuẩn Việt kiểu befresco.vn cho Tab 1 trang /kcal
 */
export function calculateBefrescoTdee(params: {
  gender: Gender;
  heightCm: number;
  weightKg: number;
  age: number;
  activityMultiplier: number;
}): BefrescoTdeeResult {
  const { gender, heightCm, weightKg, age, activityMultiplier } = params;

  const rawBmr =
    gender === 'nam'
      ? 66 + 13.7 * weightKg + 5 * heightCm - 6.8 * age
      : 655 + 9.6 * weightKg + 1.8 * heightCm - 4.7 * age;

  const bmr = Math.max(0, Math.round(rawBmr));
  const tdee = Math.max(0, Math.round(rawBmr * activityMultiplier));

  const pct = (kcal: number) => (tdee > 0 ? Math.round((kcal / tdee) * 100) : 0);

  const lossTiers: BefrescoCalorieTier[] = [
    {
      id: 'loss-mild',
      label: 'Giảm cân nhẹ',
      rateLabel: '0,25 kg/tuần',
      deltaKcal: -250,
      kcal: Math.max(0, tdee - 250),
      percentOfTdee: pct(Math.max(0, tdee - 250)),
    },
    {
      id: 'loss-standard',
      label: 'Giảm cân',
      rateLabel: '0,5 kg/tuần',
      deltaKcal: -500,
      kcal: Math.max(0, tdee - 500),
      percentOfTdee: pct(Math.max(0, tdee - 500)),
    },
    {
      id: 'loss-fast',
      label: 'Giảm cân nhanh',
      rateLabel: '1 kg/tuần',
      deltaKcal: -1000,
      kcal: Math.max(0, tdee - 1000),
      percentOfTdee: pct(Math.max(0, tdee - 1000)),
    },
  ];

  const gainTiers: BefrescoCalorieTier[] = [
    {
      id: 'gain-mild',
      label: 'Tăng cân nhẹ',
      rateLabel: '0,25 kg/tuần',
      deltaKcal: 250,
      kcal: tdee + 250,
      percentOfTdee: pct(tdee + 250),
    },
    {
      id: 'gain-standard',
      label: 'Tăng cân',
      rateLabel: '0,5 kg/tuần',
      deltaKcal: 500,
      kcal: tdee + 500,
      percentOfTdee: pct(tdee + 500),
    },
    {
      id: 'gain-fast',
      label: 'Tăng cân nhanh',
      rateLabel: '1 kg/tuần',
      deltaKcal: 1000,
      kcal: tdee + 1000,
      percentOfTdee: pct(tdee + 1000),
    },
  ];

  return {
    bmr,
    tdee,
    maintainKcal: tdee,
    lossTiers,
    gainTiers,
  };
}

export function formatSelectedLabels(
  ids: string[],
  options: { id: string; label: string }[]
): string[] {
  const map = new Map(options.map((o) => [o.id, o.label]));
  return ids.map((id) => map.get(id) ?? id);
}

export function buildZaloOrderMessage(params: {
  brandName: string;
  packageLabel: string;
  packagePriceText?: string;
  profile: QuizProfile | null;
  summary: NutritionSummary | null;
  cookingLabel?: string;
}): string {
  const { brandName, packageLabel, packagePriceText, profile, summary, cookingLabel } = params;
  const packagePart = packagePriceText ? `${packageLabel} (${packagePriceText})` : packageLabel;

  if (!profile || !summary) {
    return `Chào shop ${brandName}, mình muốn tìm hiểu và đăng ký ${packagePart}. Tư vấn giúp mình nhé!`;
  }

  const namePrefix = profile.customerName?.trim()
    ? `Mình là ${profile.customerName.trim()}, `
    : 'Mình ';
  const genderLabel = profile.gender === 'nu' ? 'Nữ' : 'Nam';
  const methodsLabels = formatSelectedLabels(profile.cookingMethods ?? [], cookingMethodOptions);
  const methodsText = methodsLabels.length > 0 ? `, chế biến: ${methodsLabels.join(', ')}` : '';
  const cookingText = cookingLabel ? `, điều kiện nấu: ${cookingLabel}` : '';

  const goalShortLabels = formatSelectedLabels(profile.goals.slice(0, 2), goalOptions).map((l) =>
    l.split(' - ')[1] ?? l
  );
  const goalText = goalShortLabels.length > 0 ? `, ưu tiên: ${goalShortLabels.join(' & ')}` : '';

  const proteinGroup = foodPreferenceGroups.find((g) => g.key === 'proteins');
  const proteinLabels = proteinGroup
    ? formatSelectedLabels((profile.foodPreferences?.proteins ?? []).slice(0, 4), proteinGroup.options)
    : [];
  const prefText = proteinLabels.length > 0 ? `, thích đạm: ${proteinLabels.join(', ')}` : '';

  return `Chào shop ${brandName}, ${namePrefix}muốn đăng ký ${packagePart}. Hồ sơ: ${genderLabel}, ${profile.age} tuổi, ${profile.heightCm}cm - ${profile.weightKg}kg -> mục tiêu ${profile.targetWeightKg}kg (BMI ${summary.bmi.bmi} - ${summary.bmi.category}, BMR ${summary.bmr.toLocaleString('vi-VN')}, TDEE ~${summary.tdee.toLocaleString('vi-VN')} kcal)${cookingText}${methodsText}${goalText}${prefText}. Tư vấn giúp mình nhé!`;
}

import { describe, expect, it } from 'vitest';
import { foodsVn } from '../data/foodsVn';
import { sampleMealDays } from '../data/sampleMeals';
import {
  assessWeightGoal,
  buildZaloOrderMessage,
  calculateBefrescoTdee,
  calculateBmi,
  calculateNutritionSummary,
  defaultQuizProfile,
  removeVietnameseTones,
  type QuizProfile,
} from './nutrition';
import { buildSheetPayload } from './sheetSubmission';

describe('calculateBmi (Chuẩn BMI châu Á IDI & WPRO + 4 đoạn 25%)', () => {
  it('tính chuẩn case 160 cm / 70 kg -> BMI 27.3, Béo phì độ I, chấm nằm trong cột Đỏ (>= 75%)', () => {
    const res = calculateBmi(160, 70);
    expect(res.bmi).toBe(27.3);
    expect(res.category).toBe('Béo phì độ I');
    expect(res.tone).toBe('alert');
    expect(res.positionPercent).toBeGreaterThanOrEqual(75);
    expect(res.positionPercent).toBeLessThanOrEqual(98);
  });

  it('khớp chính xác 4 phân đoạn màu cho toàn bộ các nhóm BMI châu Á', () => {
    const thin = calculateBmi(165, 48); // 17.6
    expect(thin.category).toBe('Thiếu cân');
    expect(thin.positionPercent).toBeLessThan(25);

    const normal = calculateBmi(160, 54); // 21.1
    expect(normal.category).toBe('Bình thường');
    expect(normal.positionPercent).toBeGreaterThanOrEqual(25);
    expect(normal.positionPercent).toBeLessThan(50);

    const over = calculateBmi(160, 61); // 23.8
    expect(over.category).toBe('Thừa cân');
    expect(over.positionPercent).toBeGreaterThanOrEqual(50);
    expect(over.positionPercent).toBeLessThan(75);

    const obese2 = calculateBmi(160, 80); // 31.3
    expect(obese2.category).toBe('Béo phì độ II');
    expect(obese2.positionPercent).toBeGreaterThanOrEqual(75);
  });
});

describe('assessWeightGoal (Bám sát thực đơn 10 ngày / 30 ngày giảm tối đa 4–6 kg/tháng)', () => {
  it('giảm <= 2 kg -> đề xuất Gói 10 ngày, biểu đồ khung 10 ngày', () => {
    const goal = assessWeightGoal(56, 54);
    expect(goal.mode).toBe('lose');
    expect(goal.recommendedPackage).toBe('10-ngay');
    expect(goal.horizonDays).toBe(10);
    expect(goal.isMultiStage).toBe(false);
    expect(goal.trajectoryPoints[0]).toEqual({ day: 1, label: 'Ngày 1', weight: 56 });
    expect(goal.trajectoryPoints[goal.trajectoryPoints.length - 1]).toEqual({
      day: 10,
      label: 'Ngày 10',
      weight: 54,
    });
  });

  it('giảm từ > 2 kg đến 6 kg -> đề xuất Gói 30 ngày, biểu đồ khung 30 ngày', () => {
    const goal = assessWeightGoal(60, 55);
    expect(goal.recommendedPackage).toBe('30-ngay');
    expect(goal.horizonDays).toBe(30);
    expect(goal.isMultiStage).toBe(false);
    expect(goal.trajectoryPoints[goal.trajectoryPoints.length - 1]).toEqual({
      day: 30,
      label: 'Ngày 30',
      weight: 55,
    });
  });

  it('giảm sâu 75 kg -> 49 kg -> chỉ vẽ Chặng 1 trong 30 ngày giảm 4–6 kg (không kéo tới 2027)', () => {
    const goal = assessWeightGoal(75, 49);
    expect(goal.mode).toBe('lose');
    expect(goal.isMultiStage).toBe(true);
    expect(goal.recommendedPackage).toBe('30-ngay');
    expect(goal.horizonDays).toBe(30);
    expect(goal.stageEndWeightKg).toBe(70);
    expect(goal.stageMinWeightKg).toBe(69);
    expect(goal.stageMaxWeightKg).toBe(71);
    expect(goal.estimatedCycles).toBe(6); // ceil(26 / 5)
    expect(goal.trajectoryPoints.map((p) => p.label)).toEqual([
      'Ngày 1',
      'Ngày 10',
      'Ngày 20',
      'Ngày 30',
    ]);
    expect(goal.trajectoryPoints[goal.trajectoryPoints.length - 1].weight).toBe(70);
  });

  it('giữ cân và tăng cân đều vẽ khung 30 ngày', () => {
    const maintain = assessWeightGoal(55, 55);
    expect(maintain.mode).toBe('maintain');
    expect(maintain.horizonDays).toBe(30);

    const gain = assessWeightGoal(48, 52);
    expect(gain.mode).toBe('gain');
    expect(gain.horizonDays).toBe(30);
    expect(gain.stageEndWeightKg).toBe(50);
  });
});

describe('calculateNutritionSummary (Dùng độ tuổi thật & sàn an toàn)', () => {
  it('tính BMR/TDEE theo đúng tuổi thật khách nhập', () => {
    const profile: QuizProfile = {
      ...defaultQuizProfile,
      gender: 'nu',
      age: 26,
      heightCm: 162,
      weightKg: 60,
      targetWeightKg: 53,
      activityLevel: 'light', // 1.375
    };
    const res = calculateNutritionSummary(profile);
    // BMR = 10*60 + 6.25*162 - 5*26 - 161 = 1321.5 -> 1322
    expect(res.bmr).toBe(1322);
    expect(res.tdee).toBe(1817);
    expect(res.targetKcal).toBe(1420);
    expect(res.calorieFloorApplied).toBe(false);
  });

  it('áp dụng sàn an toàn 1.200 kcal (nữ) và 1.500 kcal (nam)', () => {
    const female = calculateNutritionSummary({
      ...defaultQuizProfile,
      gender: 'nu',
      age: 35,
      heightCm: 150,
      weightKg: 48,
      targetWeightKg: 44,
      activityLevel: 'sedentary',
    });
    expect(female.targetKcal).toBe(1200);
    expect(female.calorieFloorApplied).toBe(true);

    const male = calculateNutritionSummary({
      ...defaultQuizProfile,
      gender: 'nam',
      age: 45,
      heightCm: 162,
      weightKg: 58,
      targetWeightKg: 54,
      activityLevel: 'sedentary',
    });
    expect(male.targetKcal).toBe(1500);
    expect(male.calorieFloorApplied).toBe(true);
  });
});

describe('calculateBefrescoTdee (Công thức Harris-Benedict kiểu befresco.vn)', () => {
  it('tính chính xác mẫu Nữ, 25 tuổi, 160 cm, 70 kg, Vận động ít (×1.2)', () => {
    const res = calculateBefrescoTdee({
      gender: 'nu',
      age: 25,
      heightCm: 160,
      weightKg: 70,
      activityMultiplier: 1.2,
    });
    // rawBmr = 655 + 9.6*70 + 1.8*160 - 4.7*25 = 655 + 672 + 288 - 117.5 = 1497.5 -> 1498
    expect(res.bmr).toBe(1498);
    // rawBmr * 1.2 = 1797
    expect(res.tdee).toBe(1797);
    expect(res.maintainKcal).toBe(1797);
    expect(res.lossTiers.map((t) => t.kcal)).toEqual([1547, 1297, 797]);
    expect(res.gainTiers.map((t) => t.kcal)).toEqual([2047, 2297, 2797]);
    expect(res.lossTiers[0].percentOfTdee).toBe(86);
  });

  it('tính chính xác công thức cho Nam', () => {
    const res = calculateBefrescoTdee({
      gender: 'nam',
      age: 28,
      heightCm: 172,
      weightKg: 70,
      activityMultiplier: 1.55,
    });
    // rawBmr = 66 + 13.7*70 + 5*172 - 6.8*28 = 66 + 959 + 860 - 190.4 = 1694.6 -> 1695
    expect(res.bmr).toBe(1695);
    expect(res.tdee).toBe(Math.round(1694.6 * 1.55));
  });
});

describe('Dữ liệu món Việt, thực đơn Ngày 1, Zalo & Google Sheet payload', () => {
  it('chuẩn hóa tiếng Việt không dấu và có đủ >= 100 món ăn Việt Nam', () => {
    expect(removeVietnameseTones('Ức gà áp chảo')).toBe('uc ga ap chao');
    expect(removeVietnameseTones('Đậu phụ trắng')).toBe('dau phu trang');
    expect(foodsVn.length).toBeGreaterThanOrEqual(100);
    const ids = new Set(foodsVn.map((f) => f.id));
    expect(ids.size).toBe(foodsVn.length);

    for (const term of ['uc ga', 'pho bo', 'tra sua', 'com tam', 'dau phu']) {
      const q = removeVietnameseTones(term);
      expect(foodsVn.some((f) => removeVietnameseTones(f.name).includes(q))).toBe(true);
    }
  });

  it('thực đơn mẫu Ngày 1 đúng 4 bữa tổng 1.492 kcal (~1.500 kcal/ngày)', () => {
    const day1 = sampleMealDays[0];
    expect(day1.theme).toContain('1500 KCAL/NGÀY');
    expect(day1.meals.map((m) => m.kcal)).toEqual([390, 540, 150, 412]);
    const total = day1.meals.reduce((sum, m) => sum + m.kcal, 0);
    expect(total).toBe(1492);
  });

  it('ghép đầy đủ tên, tuổi, phương pháp chế biến vào tin nhắn Zalo và Google Sheet payload', () => {
    const profile: QuizProfile = {
      ...defaultQuizProfile,
      customerName: 'Nguyễn Minh Anh',
      customerPhone: '0912345678',
      customerEmail: 'minhanh@gmail.com',
      age: 24,
      cookingMethods: ['hap-luoc', 'noi-chien-khong-dau'],
    };
    const summary = calculateNutritionSummary(profile);

    const msg = buildZaloOrderMessage({
      brandName: 'Bếp Xanh EatClean',
      packageLabel: 'Gói 30 ngày',
      packagePriceText: '399.000đ',
      profile,
      summary,
      cookingLabel: 'Nấu nhanh 15–20 phút mỗi bữa',
    });
    expect(msg).toContain('Nguyễn Minh Anh');
    expect(msg).toContain('24 tuổi');
    expect(msg).toContain('Hấp, luộc, Dùng nồi chiên không dầu');

    const sheet = buildSheetPayload(profile, summary);
    expect(sheet.customerName).toBe('Nguyễn Minh Anh');
    expect(sheet.age).toBe(24);
    expect(sheet.bmiCategory).toBe(summary.bmi.category);
    expect(sheet.cookingMethods).toContain('Dùng nồi chiên không dầu');
    expect(sheet.prefProteins.length).toBeGreaterThan(0);
  });
});

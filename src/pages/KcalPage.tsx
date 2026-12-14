import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calculator,
  ChevronDown,
  ChevronUp,
  Flame,
  Plus,
  Search,
  Sparkles,
  Trash2,
  TrendingDown,
  TrendingUp,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { foodCategories, foodsVn, type FoodCategory } from '../data/foodsVn';
import {
  befrescoActivityLevels,
  type BefrescoActivityId,
  type Gender,
} from '../data/quizData';
import { calculateBefrescoTdee, removeVietnameseTones } from '../utils/nutrition';

const PRESET_GOALS = [1300, 1500, 1800, 2000];
const MULTIPLIERS = [0.5, 1, 1.5, 2];

type KcalTab = 'tdee' | 'lookup';

export function KcalPage() {
  const {
    quizProfile,
    hasCompletedQuiz,
    diary,
    customKcalGoal,
    effectiveKcalGoal,
    setCustomKcalGoal,
    addFoodToDiary,
    updateFoodMultiplier,
    removeFoodFromDiary,
    clearDiary,
  } = useApp();

  const [activeTab, setActiveTab] = useState<KcalTab>('tdee');

  // ===== State cho Tab 1: Tính TDEE & BMR chuẩn Việt kiểu Befresco =====
  const [calcGender, setCalcGender] = useState<Gender>(quizProfile.gender);
  const [calcHeight, setCalcHeight] = useState<string>(String(quizProfile.heightCm));
  const [calcAge, setCalcAge] = useState<string>(String(quizProfile.age));
  const [calcWeight, setCalcWeight] = useState<string>(String(quizProfile.weightKg));
  const [calcActivity, setCalcActivity] = useState<BefrescoActivityId>(quizProfile.activityLevel);
  const [appliedGoalToast, setAppliedGoalToast] = useState<string | null>(null);

  const parsedHeight = Number(calcHeight);
  const parsedAge = Number(calcAge);
  const parsedWeight = Number(calcWeight);

  const isCalcValid =
    Number.isFinite(parsedHeight) &&
    parsedHeight >= 100 &&
    parsedHeight <= 230 &&
    Number.isFinite(parsedAge) &&
    parsedAge >= 12 &&
    parsedAge <= 95 &&
    Number.isFinite(parsedWeight) &&
    parsedWeight >= 25 &&
    parsedWeight <= 220;

  const activeMultiplier = useMemo(() => {
    return (
      befrescoActivityLevels.find((lvl) => lvl.id === calcActivity)?.multiplier ?? 1.2
    );
  }, [calcActivity]);

  const tdeeResult = useMemo(() => {
    if (!isCalcValid) return null;
    return calculateBefrescoTdee({
      gender: calcGender,
      heightCm: parsedHeight,
      weightKg: parsedWeight,
      age: parsedAge,
      activityMultiplier: activeMultiplier,
    });
  }, [isCalcValid, calcGender, parsedHeight, parsedWeight, parsedAge, activeMultiplier]);

  const handleApplyGoalToLookup = (kcal: number, label: string) => {
    if (kcal <= 0) return;
    setCustomKcalGoal(kcal);
    setAppliedGoalToast(`Đã đặt mục tiêu ${kcal.toLocaleString('vi-VN')} kcal (${label})`);
    setActiveTab('lookup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setAppliedGoalToast(null), 3500);
  };

  // ===== State cho Tab 2: Tra cứu Kcal 120 món Việt =====
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | FoodCategory>('all');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const foodMap = useMemo(() => new Map(foodsVn.map((f) => [f.id, f])), []);

  const filteredFoods = useMemo(() => {
    const normalizedQuery = removeVietnameseTones(query);
    return foodsVn.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      const hay = removeVietnameseTones(`${item.name} ${item.unit}`);
      return hay.includes(normalizedQuery);
    });
  }, [query, selectedCategory]);

  const diaryDetails = useMemo(() => {
    return diary
      .map((entry) => {
        const food = foodMap.get(entry.foodId);
        if (!food) return null;
        return {
          ...entry,
          food,
          kcal: Math.round(food.kcal * entry.multiplier),
          protein: Math.round(food.protein * entry.multiplier * 10) / 10,
          carb: Math.round(food.carb * entry.multiplier * 10) / 10,
          fat: Math.round(food.fat * entry.multiplier * 10) / 10,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [diary, foodMap]);

  const totals = useMemo(() => {
    return diaryDetails.reduce(
      (acc, item) => ({
        kcal: acc.kcal + item.kcal,
        protein: Math.round((acc.protein + item.protein) * 10) / 10,
        carb: Math.round((acc.carb + item.carb) * 10) / 10,
        fat: Math.round((acc.fat + item.fat) * 10) / 10,
      }),
      { kcal: 0, protein: 0, carb: 0, fat: 0 }
    );
  }, [diaryDetails]);

  const diaryById = useMemo(() => new Map(diary.map((d) => [d.foodId, d.multiplier])), [diary]);

  const ratioPercent = Math.min(
    100,
    Math.round((totals.kcal / Math.max(effectiveKcalGoal, 1)) * 100)
  );
  const isOverGoal = totals.kcal > effectiveKcalGoal;
  const remainingKcal = effectiveKcalGoal - totals.kcal;

  const renderDiaryContent = () => (
    <div className="space-y-4">
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-[#52645A]">Tổng calo hôm nay</span>
            <p
              className={[
                'font-display text-2xl font-extrabold tabular-nums',
                isOverGoal ? 'text-[#E85D4A]' : 'text-[#18261E]',
              ].join(' ')}
            >
              {totals.kcal.toLocaleString('vi-VN')}{' '}
              <span className="text-sm font-semibold text-[#52645A]">
                / {effectiveKcalGoal.toLocaleString('vi-VN')} kcal
              </span>
            </p>
          </div>
          <span
            className={[
              'rounded-full px-2.5 py-1 text-xs font-bold tabular-nums',
              isOverGoal ? 'bg-[#FDF0EE] text-[#C44535]' : 'bg-[#E3F1E8] text-[#2E7D4F]',
            ].join(' ')}
          >
            {isOverGoal
              ? `Vượt ${Math.abs(remainingKcal).toLocaleString('vi-VN')} kcal`
              : `Còn ${remainingKcal.toLocaleString('vi-VN')} kcal`}
          </span>
        </div>

        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6EFE8]">
          <div
            className={[
              'h-full rounded-full transition-all duration-300',
              isOverGoal ? 'bg-[#E85D4A]' : 'bg-[#2E7D4F]',
            ].join(' ')}
            style={{ width: `${ratioPercent}%` }}
          />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
          <div className="rounded-xl bg-[#FAF8F4] px-2 py-2">
            <span className="block text-[10px] font-semibold text-[#52645A]">Đạm</span>
            <span className="font-display text-sm font-extrabold text-[#2E7D4F]">
              {totals.protein}g
            </span>
          </div>
          <div className="rounded-xl bg-[#FAF8F4] px-2 py-2">
            <span className="block text-[10px] font-semibold text-[#52645A]">Tinh bột</span>
            <span className="font-display text-sm font-extrabold text-[#18261E]">
              {totals.carb}g
            </span>
          </div>
          <div className="rounded-xl bg-[#FAF8F4] px-2 py-2">
            <span className="block text-[10px] font-semibold text-[#52645A]">Chất béo</span>
            <span className="font-display text-sm font-extrabold text-[#18261E]">
              {totals.fat}g
            </span>
          </div>
        </div>
      </div>

      {isOverGoal && (
        <div className="rounded-2xl border border-[#F3CBC5] bg-[#FDF0EE] p-3.5 text-xs leading-relaxed text-[#7A271D]">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D4A]" />
            <div>
              <p className="font-bold">
                Hôm nay hơi vượt nhẹ mục tiêu {Math.abs(remainingKcal)} kcal!
              </p>
              <p className="mt-1">
                Thử giảm bớt 1 ly đồ uống ngọt hoặc đổi sang phần ăn giàu đạm/rau hơn. Nếu muốn ăn no đúng định lượng mà không cần tự cộng mỗi ngày:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <Link
                  to="/ket-qua#bang-gia"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#E85D4A] px-3 py-1.5 font-bold text-white hover:bg-[#D14C3A]"
                >
                  Xem thực đơn 10/30 ngày
                  <ArrowRight className="h-3 w-3" />
                </Link>
                {!hasCompletedQuiz && (
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 font-bold text-[#18261E] border border-[#E7C2BC]"
                  >
                    Làm Quiz 60s
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {diaryDetails.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBE0D1] bg-[#FAF8F4] p-5 text-center">
          <UtensilsCrossed className="mx-auto h-7 w-7 text-[#7A9484]" />
          <p className="mt-2 text-sm font-bold text-[#18261E]">Chưa có món nào hôm nay</p>
          <p className="mt-1 text-xs text-[#52645A]">
            Bấm <strong>+ Thêm</strong> ở các món bên cạnh để cộng dồn calo và đạm/carb/béo tức thì.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#314438]">
              Món đã chọn ({diaryDetails.length})
            </span>
            <button
              type="button"
              onClick={clearDiary}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C44535] hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa tất cả
            </button>
          </div>

          <div className="max-h-[42vh] space-y-2 overflow-y-auto pr-1 lg:max-h-[46vh]">
            {diaryDetails.map((item) => (
              <div
                key={item.foodId}
                className="rounded-2xl border border-[#E2ECE4] bg-[#FAF8F4] p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#18261E] sm:text-sm">{item.food.name}</p>
                    <p className="text-[11px] text-[#52645A]">{item.food.unit}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-display text-sm font-extrabold text-[#2E7D4F] tabular-nums">
                      {item.kcal} kcal
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFoodFromDiary(item.foodId)}
                      aria-label={`Xóa ${item.food.name}`}
                      className="rounded-lg p-1 text-[#7A8C82] hover:bg-white hover:text-[#E85D4A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {MULTIPLIERS.map((m) => {
                      const active = item.multiplier === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => updateFoodMultiplier(item.foodId, m)}
                          className={[
                            'rounded-lg px-2 py-1 text-[11px] font-bold tabular-nums transition-colors',
                            active
                              ? 'bg-[#2E7D4F] text-white'
                              : 'bg-white text-[#314438] border border-[#DDE8DF] hover:border-[#2E7D4F]',
                          ].join(' ')}
                        >
                          {m}x
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[10px] font-medium text-[#52645A] tabular-nums">
                    Đ:{item.protein}g · C:{item.carb}g · B:{item.fat}g
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EEF5EF] pb-28 lg:pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-8">
        {/* Thanh chuyển 2 Tab nổi bật ở đầu trang /kcal */}
        <div
          role="tablist"
          aria-label="Chọn công cụ dinh dưỡng"
          className="grid grid-cols-2 gap-2 rounded-2xl border border-[#CBE0D1] bg-white p-1.5 shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tdee'}
            onClick={() => setActiveTab('tdee')}
            className={[
              'flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all sm:text-sm',
              activeTab === 'tdee'
                ? 'bg-[#2E7D4F] text-white shadow-sm'
                : 'text-[#314438] hover:bg-[#EEF5EF]',
            ].join(' ')}
          >
            <Calculator className="h-4 w-4 shrink-0" />
            <span>Tính TDEE &amp; BMR</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lookup'}
            onClick={() => setActiveTab('lookup')}
            className={[
              'flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all sm:text-sm',
              activeTab === 'lookup'
                ? 'bg-[#2E7D4F] text-white shadow-sm'
                : 'text-[#314438] hover:bg-[#EEF5EF]',
            ].join(' ')}
          >
            <Flame className="h-4 w-4 shrink-0" />
            <span>Tra cứu Kcal món Việt</span>
          </button>
        </div>

        {/* ==================== TAB 1: TÍNH TDEE & BMR CHUẨN VIỆT (KIỂU BEFRESCO) ==================== */}
        {activeTab === 'tdee' && (
          <div className="mt-5 space-y-5 animate-fade-up">
            {/* Form nhập thông tin */}
            <div className="bx-card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
                    <Activity className="h-3.5 w-3.5" />
                    Công thức Harris-Benedict • Cập nhật trực tiếp
                  </span>
                  <h1 className="mt-2 font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
                    Tính chỉ số TDEE &amp; BMR của bạn
                  </h1>
                  <p className="mt-1 text-xs text-[#52645A] sm:text-sm">
                    Nhập chỉ số cơ thể và cường độ vận động — bảng mức Calo giữ cân, giảm cân, tăng cân sẽ tính ngay bên dưới.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-12">
                {/* Cột trái: Giới tính + 3 ô số */}
                <div className="space-y-4 lg:col-span-5">
                  <div>
                    <span className="block text-xs font-bold text-[#314438]">Giới tính</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                      {(
                        [
                          { id: 'nam' as Gender, label: 'Nam' },
                          { id: 'nu' as Gender, label: 'Nữ' },
                        ] as const
                      ).map((g) => {
                        const active = calcGender === g.id;
                        return (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setCalcGender(g.id)}
                            className={[
                              'min-h-[46px] rounded-xl border text-sm font-bold transition-all',
                              active
                                ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white shadow-xs'
                                : 'border-[#CBE0D1] bg-[#FAF8F4] text-[#314438] hover:border-[#2E7D4F]',
                            ].join(' ')}
                          >
                            {g.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="tdee-height" className="block text-xs font-bold text-[#314438]">
                        Chiều cao
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="tdee-height"
                          type="number"
                          inputMode="decimal"
                          min={100}
                          max={230}
                          value={calcHeight}
                          onChange={(e) => setCalcHeight(e.target.value)}
                          placeholder="160"
                          className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] py-3 pl-3 pr-10 text-base font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52645A]">
                          cm
                        </span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tdee-weight" className="block text-xs font-bold text-[#314438]">
                        Cân nặng
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="tdee-weight"
                          type="number"
                          inputMode="decimal"
                          step="0.5"
                          min={25}
                          max={220}
                          value={calcWeight}
                          onChange={(e) => setCalcWeight(e.target.value)}
                          placeholder="70"
                          className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] py-3 pl-3 pr-10 text-base font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52645A]">
                          kg
                        </span>
                      </div>
                    </div>

                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor="tdee-age" className="block text-xs font-bold text-[#314438]">
                        Tuổi
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="tdee-age"
                          type="number"
                          inputMode="numeric"
                          min={12}
                          max={95}
                          value={calcAge}
                          onChange={(e) => setCalcAge(e.target.value)}
                          placeholder="25"
                          className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] py-3 pl-3 pr-12 text-base font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52645A]">
                          tuổi
                        </span>
                      </div>
                    </div>
                  </div>

                  {!isCalcValid && (
                    <p className="rounded-xl bg-[#FDF0EE] px-3 py-2 text-xs font-medium text-[#C44535]">
                      Vui lòng nhập hợp lệ: Chiều cao (100–230 cm), Tuổi (12–95), Cân nặng (25–220 kg).
                    </p>
                  )}
                </div>

                {/* Cột phải: Bảng 2 cột 5 mức cường độ vận động chuẩn Befresco */}
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-2xl border border-[#DDE8DF]">
                    <div className="grid grid-cols-12 border-b border-[#DDE8DF] bg-[#EEF5EF] px-3.5 py-2.5 text-[11px] font-extrabold uppercase tracking-wide text-[#314438]">
                      <span className="col-span-6 sm:col-span-5">Cường độ vận động</span>
                      <span className="col-span-6 sm:col-span-7">Mô tả</span>
                    </div>
                    <div className="divide-y divide-[#EAF1EC] bg-white">
                      {befrescoActivityLevels.map((lvl) => {
                        const checked = calcActivity === lvl.id;
                        return (
                          <label
                            key={lvl.id}
                            className={[
                              'grid cursor-pointer grid-cols-12 items-center gap-2 px-3.5 py-3 text-xs transition-colors sm:text-sm',
                              checked ? 'bg-[#F5FBF7]' : 'hover:bg-[#FAF8F4]',
                            ].join(' ')}
                          >
                            <span className="col-span-6 flex items-center gap-2.5 font-bold text-[#18261E] sm:col-span-5">
                              <input
                                type="radio"
                                name="befresco-activity"
                                value={lvl.id}
                                checked={checked}
                                onChange={() => setCalcActivity(lvl.id)}
                                className="h-4 w-4 accent-[#2E7D4F]"
                              />
                              <span>{lvl.label}</span>
                            </span>
                            <span className="col-span-6 text-xs text-[#52645A] sm:col-span-7">
                              {lvl.description}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Khu vực Kết quả: Chỉ số CALO của bạn */}
            {tdeeResult && (
              <div className="bx-card p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAF1EC] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#18261E] sm:text-2xl">
                      Chỉ số CALO của bạn
                    </h2>
                    <p className="text-xs text-[#52645A]">
                      {calcGender === 'nu' ? 'Nữ' : 'Nam'} · {parsedAge} tuổi · {parsedHeight} cm ·{' '}
                      {parsedWeight} kg
                    </p>
                  </div>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#E3F1E8] px-3.5 py-2 text-xs font-bold text-[#2E7D4F] hover:bg-[#D5ECDE]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Nhận thực đơn 10/30 ngày theo chỉ số này →
                  </Link>
                </div>

                {/* BMR + TDEE 2 thẻ lớn */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#DDE8DF] bg-[#FAF8F4] p-4 sm:p-5">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#52645A]">
                      BMR của bạn
                    </span>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span
                        data-testid="befresco-bmr"
                        className="font-display text-3xl font-extrabold text-[#18261E] tabular-nums sm:text-4xl"
                      >
                        {tdeeResult.bmr.toLocaleString('vi-VN')}
                      </span>
                      <span className="text-xs font-semibold text-[#52645A]">Calo / ngày</span>
                    </div>
                    <p className="mt-1 text-xs text-[#52645A]">
                      Năng lượng tối thiểu cơ thể cần khi nghỉ ngơi hoàn toàn.
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[#2E7D4F] bg-[#2E7D4F] p-4 text-white sm:p-5">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#D6F3E0]">
                      TDEE của bạn
                    </span>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span
                        data-testid="befresco-tdee"
                        className="font-display text-3xl font-extrabold tabular-nums sm:text-4xl"
                      >
                        {tdeeResult.tdee.toLocaleString('vi-VN')}
                      </span>
                      <span className="text-xs font-semibold text-[#D6F3E0]">Calo / ngày</span>
                    </div>
                    <p className="mt-1 text-xs text-[#E4F7EB]">
                      Tổng năng lượng tiêu hao trung bình mỗi ngày theo mức vận động của bạn.
                    </p>
                  </div>
                </div>

                {/* Thẻ ngang nổi bật: Giữ cân */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#CBE0D1] bg-[#EEF5EF] px-4 py-3.5">
                  <div>
                    <span className="text-xs font-bold text-[#2E7D4F]">Giữ cân (100% TDEE)</span>
                    <p className="font-display text-lg font-extrabold text-[#18261E] tabular-nums sm:text-xl">
                      {tdeeResult.maintainKcal.toLocaleString('vi-VN')} Calo/ngày
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyGoalToLookup(tdeeResult.maintainKcal, 'Giữ cân')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#2E7D4F] border border-[#CBE0D1] hover:bg-[#2E7D4F] hover:text-white transition-colors"
                  >
                    <span>Dùng mức này cộng dồn món ăn</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* 2 bảng song song: Giảm cân | Tăng cân */}
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {/* Bảng Giảm cân */}
                  <div className="overflow-hidden rounded-2xl border border-[#CBE0D1] bg-white">
                    <div className="flex items-center gap-2 border-b border-[#DDE8DF] bg-[#F5FBF7] px-4 py-3">
                      <TrendingDown className="h-4 w-4 text-[#2E7D4F]" />
                      <h3 className="font-display text-sm font-extrabold text-[#18261E] sm:text-base">
                        Mục tiêu Giảm cân
                      </h3>
                    </div>
                    <div className="divide-y divide-[#EAF1EC]">
                      {tdeeResult.lossTiers.map((tier) => {
                        const isFast = tier.id === 'loss-fast';
                        return (
                          <div
                            key={tier.id}
                            className="flex items-center justify-between gap-3 px-4 py-3.5"
                          >
                            <div>
                              <p className="text-xs font-bold text-[#18261E] sm:text-sm">
                                {tier.label}
                              </p>
                              <p className="text-[11px] text-[#52645A]">{tier.rateLabel}</p>
                            </div>
                            <div className="text-right">
                              <p
                                className={[
                                  'font-display text-base font-extrabold tabular-nums',
                                  isFast ? 'text-[#E85D4A]' : 'text-[#2E7D4F]',
                                ].join(' ')}
                              >
                                {tier.kcal.toLocaleString('vi-VN')}{' '}
                                <span className="text-[11px] font-semibold">Calories/ngày</span>
                              </p>
                              <div className="mt-0.5 flex items-center justify-end gap-2">
                                <span className="rounded-full bg-[#EEF5EF] px-2 py-0.5 text-[10px] font-bold text-[#314438] tabular-nums">
                                  {tier.percentOfTdee}%
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleApplyGoalToLookup(tier.kcal, tier.label)}
                                  className="text-[11px] font-bold text-[#2E7D4F] hover:underline"
                                >
                                  Áp dụng →
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bảng Tăng cân */}
                  <div className="overflow-hidden rounded-2xl border border-[#DDE8DF] bg-white">
                    <div className="flex items-center gap-2 border-b border-[#DDE8DF] bg-[#FAF8F4] px-4 py-3">
                      <TrendingUp className="h-4 w-4 text-[#2E7D4F]" />
                      <h3 className="font-display text-sm font-extrabold text-[#18261E] sm:text-base">
                        Mục tiêu Tăng cân
                      </h3>
                    </div>
                    <div className="divide-y divide-[#EAF1EC]">
                      {tdeeResult.gainTiers.map((tier) => (
                        <div
                          key={tier.id}
                          className="flex items-center justify-between gap-3 px-4 py-3.5"
                        >
                          <div>
                            <p className="text-xs font-bold text-[#18261E] sm:text-sm">
                              {tier.label}
                            </p>
                            <p className="text-[11px] text-[#52645A]">{tier.rateLabel}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-display text-base font-extrabold text-[#18261E] tabular-nums">
                              {tier.kcal.toLocaleString('vi-VN')}{' '}
                              <span className="text-[11px] font-semibold">Calories/ngày</span>
                            </p>
                            <div className="mt-0.5 flex items-center justify-end gap-2">
                              <span className="rounded-full bg-[#FAF8F4] px-2 py-0.5 text-[10px] font-bold text-[#314438] tabular-nums">
                                {tier.percentOfTdee}%
                              </span>
                              <button
                                type="button"
                                onClick={() => handleApplyGoalToLookup(tier.kcal, tier.label)}
                                className="text-[11px] font-bold text-[#2E7D4F] hover:underline"
                              >
                                Áp dụng →
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lưu ý y tế chuẩn Befresco */}
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#F3CBC5] bg-[#FDF0EE] p-3.5 text-xs leading-relaxed text-[#7A271D]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D4A]" />
                  <p>
                    <strong>Lưu ý:</strong> Vui lòng tham khảo ý kiến bác sĩ khi bạn muốn giảm mức &gt;= 1kg/tuần. Vì chúng yêu cầu bạn tiêu thụ ít hơn mức khuyến nghị tối thiểu 1.200 calo/ngày.
                  </p>
                </div>

                {/* CTA đẩy nhanh sang Tab 2 + Quiz */}
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      handleApplyGoalToLookup(
                        Math.max(1200, tdeeResult.lossTiers[1].kcal),
                        'Giảm cân 0,5 kg/tuần'
                      )
                    }
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#23633E]"
                  >
                    <span>Dùng mức Giảm cân này để cộng dồn món ăn</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    to="/"
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#2E7D4F] bg-white px-5 py-3 text-sm font-bold text-[#2E7D4F] hover:bg-[#E3F1E8]/60"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Làm khảo sát nhận thực đơn 10/30 ngày</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: TRA CỨU & CỘNG DỒN KCAL 120 MÓN VIỆT ==================== */}
        {activeTab === 'lookup' && (
          <div className="mt-5 animate-fade-up">
            {appliedGoalToast && (
              <div
                role="status"
                className="mb-4 flex items-center justify-between gap-2 rounded-2xl bg-[#18261E] px-4 py-3 text-xs font-semibold text-white"
              >
                <span>{appliedGoalToast}</span>
                <button
                  type="button"
                  onClick={() => setAppliedGoalToast(null)}
                  className="text-white/70 hover:text-white"
                  aria-label="Đóng thông báo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Header + Goal Banner */}
            <div className="bx-card p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
                    <Flame className="h-3.5 w-3.5" />
                    Công cụ miễn phí · {foodsVn.length} món Việt Nam
                  </span>
                  <h1 className="mt-2 font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
                    Tra cứu &amp; Cộng dồn Kcal Món Việt
                  </h1>
                  <p className="mt-1 text-xs text-[#52645A] sm:text-sm">
                    Gõ không dấu hay có dấu đều ra ngay (thử gõ{' '}
                    <code className="rounded bg-[#EEF5EF] px-1.5 py-0.5 font-semibold text-[#18261E]">
                      uc ga
                    </code>
                    ,{' '}
                    <code className="rounded bg-[#EEF5EF] px-1.5 py-0.5 font-semibold text-[#18261E]">
                      pho bo
                    </code>
                    ,{' '}
                    <code className="rounded bg-[#EEF5EF] px-1.5 py-0.5 font-semibold text-[#18261E]">
                      tra sua
                    </code>
                    ).
                  </p>
                </div>

                {/* Goal switcher */}
                <div className="rounded-2xl border border-[#DDE8DF] bg-[#FAF8F4] p-3.5 md:min-w-[300px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#314438]">Mục tiêu Calo / ngày:</span>
                    <span className="font-display text-base font-extrabold text-[#2E7D4F] tabular-nums">
                      {effectiveKcalGoal.toLocaleString('vi-VN')} kcal
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#52645A]">
                    Chọn nhanh mức mục tiêu hoặc tự tính tại Tab Tính TDEE &amp; BMR:
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {PRESET_GOALS.map((preset) => {
                      const active =
                        customKcalGoal === preset || (customKcalGoal === null && preset === 1500);
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCustomKcalGoal(preset)}
                          className={[
                            'rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums transition-colors',
                            active
                              ? 'bg-[#2E7D4F] text-white'
                              : 'border border-[#DDE8DF] bg-white text-[#314438] hover:border-[#2E7D4F]',
                          ].join(' ')}
                        >
                          {preset.toLocaleString('vi-VN')}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('tdee')}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#2E7D4F] hover:underline"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    Tính TDEE &amp; BMR chính xác ở Tab 1 →
                  </button>
                </div>
              </div>
            </div>

            {/* Main 2-column layout on desktop */}
            <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-start">
              {/* Left: Search + Categories + Food list */}
              <div className="min-w-0 lg:col-span-7 xl:col-span-8">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52645A]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Tìm món ăn Việt (vd: uc ga, com tam, pho bo, tra sua, banh mi)..."
                    aria-label="Tìm kiếm món ăn Việt Nam"
                    className="w-full rounded-2xl border border-[#CBE0D1] bg-white py-3.5 pl-11 pr-10 text-sm font-medium text-[#18261E] shadow-2xs placeholder:text-[#7A8C82] focus:border-[#2E7D4F] focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#52645A] hover:bg-[#EEF5EF]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Category filter chips */}
                <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
                  {foodCategories.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={[
                          'rounded-full px-3 py-1.5 text-xs font-bold transition-colors sm:px-3.5 sm:py-2',
                          active
                            ? 'bg-[#2E7D4F] text-white shadow-xs'
                            : 'border border-[#DDE8DF] bg-white text-[#314438] hover:border-[#2E7D4F]',
                        ].join(' ')}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-[#52645A]">
                  <span>
                    Hiển thị{' '}
                    <strong className="text-[#18261E] tabular-nums">{filteredFoods.length}</strong>{' '}
                    món
                  </span>
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setSelectedCategory('all');
                      }}
                      className="font-semibold text-[#2E7D4F] hover:underline"
                    >
                      Xem lại tất cả
                    </button>
                  )}
                </div>

                {filteredFoods.length === 0 ? (
                  <div className="bx-card mt-3 p-8 text-center">
                    <p className="text-sm font-bold text-[#18261E]">
                      Không tìm thấy món khớp với “{query}”
                    </p>
                    <p className="mt-1 text-xs text-[#52645A]">
                      Thử gõ ngắn hơn như “com”, “ga”, “bun”, “pho” hoặc chuyển sang mục “Tất cả”.
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {filteredFoods.map((food) => {
                      const inDiaryMult = diaryById.get(food.id);
                      return (
                        <div
                          key={food.id}
                          className={[
                            'bx-card flex items-center justify-between gap-3 p-3.5 transition-colors',
                            inDiaryMult ? 'border-[#2E7D4F] bg-[#F6FBF8]' : '',
                          ].join(' ')}
                        >
                          <div className="min-w-0">
                            <h2 className="text-sm font-bold leading-snug text-[#18261E]">
                              {food.name}
                            </h2>
                            <p className="mt-0.5 text-xs text-[#52645A]">{food.unit}</p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] tabular-nums">
                              <span className="font-display font-extrabold text-[#2E7D4F]">
                                {food.kcal} kcal
                              </span>
                              <span className="text-[#8FA197]">•</span>
                              <span className="text-[#52645A]">Đ {food.protein}g</span>
                              <span className="text-[#52645A]">C {food.carb}g</span>
                              <span className="text-[#52645A]">B {food.fat}g</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => addFoodToDiary(food.id)}
                            className={[
                              'inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-colors',
                              inDiaryMult
                                ? 'bg-[#2E7D4F] text-white hover:bg-[#23633E]'
                                : 'border border-[#2E7D4F] bg-white text-[#2E7D4F] hover:bg-[#2E7D4F] hover:text-white',
                            ].join(' ')}
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{inDiaryMult ? `${inDiaryMult}x` : 'Thêm'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right: Desktop Sticky Diary Sidebar */}
              <aside className="hidden lg:sticky lg:top-20 lg:col-span-5 lg:block xl:col-span-4">
                <div className="bx-card p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-[#EAF1EC] pb-3">
                    <h2 className="font-display text-base font-extrabold text-[#18261E]">
                      Nhật ký ăn thử hôm nay
                    </h2>
                    <span className="rounded-full bg-[#EEF5EF] px-2.5 py-0.5 text-xs font-bold text-[#2E7D4F] tabular-nums">
                      {diaryDetails.length} món
                    </span>
                  </div>
                  {renderDiaryContent()}
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Bottom Bar + Expandable Drawer (chỉ hiển thị ở Tab 2) */}
      {activeTab === 'lookup' && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#CBE0D1] bg-white shadow-[0_-6px_24px_rgba(24,38,30,0.09)] lg:hidden">
          {mobileDrawerOpen && (
            <div className="max-h-[70vh] overflow-y-auto border-b border-[#EAF1EC] px-4 py-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-base font-extrabold text-[#18261E]">
                  Nhật ký ăn thử hôm nay
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="rounded-full bg-[#EEF5EF] p-1.5 text-[#314438]"
                  aria-label="Thu gọn nhật ký"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
              {renderDiaryContent()}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((o) => !o)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#18261E]">
                  Nhật ký hôm nay ({diaryDetails.length} món)
                </span>
                <span
                  className={[
                    'rounded-full px-2 py-0.5 text-[11px] font-extrabold tabular-nums',
                    isOverGoal ? 'bg-[#FDF0EE] text-[#E85D4A]' : 'bg-[#E3F1E8] text-[#2E7D4F]',
                  ].join(' ')}
                >
                  {totals.kcal} / {effectiveKcalGoal} kcal
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E6EFE8]">
                <div
                  className={[
                    'h-full rounded-full transition-all',
                    isOverGoal ? 'bg-[#E85D4A]' : 'bg-[#2E7D4F]',
                  ].join(' ')}
                  style={{ width: `${ratioPercent}%` }}
                />
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#2E7D4F] px-3 py-2 text-xs font-bold text-white">
              {mobileDrawerOpen ? 'Thu gọn' : 'Chi tiết'}
              {mobileDrawerOpen ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" />
              )}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

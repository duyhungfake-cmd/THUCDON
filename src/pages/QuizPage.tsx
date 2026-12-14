import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Clock,
  Flame,
  HeartHandshake,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  UserRound,
  Utensils,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  activityOptions,
  ageGroupOptions,
  cookingConditionOptions,
  cookingMethodOptions,
  foodPreferenceGroups,
  goalOptions,
  NO_DAIRY_OPTION_ID,
  occasionOptions,
  painPointOptions,
  studentReviews,
  type ActivityLevelId,
  type AgeGroupId,
  type Gender,
} from '../data/quizData';
import {
  assessWeightGoal,
  calculateBmi,
  calculateNutritionSummary,
  type FoodPreferencesSelection,
} from '../utils/nutrition';
import { submitQuizToGoogleSheet } from '../utils/sheetSubmission';
import { WeightForecastChart, YoYoComparisonChart } from '../components/QuizCharts';

const TOTAL_STEPS = 16; // Bước 1..15 trên QuizPage, Bước 16 là trang /ket-qua

function getSectionMeta(step: number): { section: string; label: string } {
  if (step <= 3) return { section: 'Thông tin & Mục tiêu', label: `Bước ${step}/${TOTAL_STEPS}` };
  if (step <= 6) return { section: 'Chỉ số cơ thể & BMI', label: `Bước ${step}/${TOTAL_STEPS}` };
  if (step <= 11) return { section: 'Thói quen & Bếp núc', label: `Bước ${step}/${TOTAL_STEPS}` };
  if (step <= 13) return { section: 'Lộ trình thực đơn', label: `Bước ${step}/${TOTAL_STEPS}` };
  if (step === 14) return { section: 'Nhận hồ sơ của bạn', label: `Bước 14/${TOTAL_STEPS}` };
  return { section: 'Đang thiết kế thực đơn', label: `Bước 15/${TOTAL_STEPS}` };
}

export function QuizPage() {
  const navigate = useNavigate();
  const { quizProfile, updateQuizProfile, completeQuiz } = useApp();

  const [step, setStep] = useState<number>(1);
  const [ageInput, setAgeInput] = useState<string>(String(quizProfile.age));
  const [heightInput, setHeightInput] = useState<string>(String(quizProfile.heightCm));
  const [weightInput, setWeightInput] = useState<string>(String(quizProfile.weightKg));
  const [targetWeightInput, setTargetWeightInput] = useState<string>(
    String(quizProfile.targetWeightKg)
  );

  // Bước 14: Thu thập thông tin khách hàng
  const [nameInput, setNameInput] = useState<string>(quizProfile.customerName ?? '');
  const [phoneInput, setPhoneInput] = useState<string>(quizProfile.customerPhone ?? '');
  const [emailInput, setEmailInput] = useState<string>(quizProfile.customerEmail ?? '');
  const [contactTouched, setContactTouched] = useState<boolean>(false);

  // Bước 15: Loading phân tích
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [reviewIndex, setReviewIndex] = useState<number>(0);

  const parsedAge = Number(ageInput);
  const parsedHeight = Number(heightInput);
  const parsedWeight = Number(weightInput);
  const parsedTarget = Number(targetWeightInput);

  const isAgeValid = Number.isInteger(parsedAge) && parsedAge >= 15 && parsedAge <= 80;
  const isHeightValid = Number.isFinite(parsedHeight) && parsedHeight >= 130 && parsedHeight <= 210;
  const isWeightValid = Number.isFinite(parsedWeight) && parsedWeight >= 35 && parsedWeight <= 160;
  const isTargetValid = Number.isFinite(parsedTarget) && parsedTarget >= 35 && parsedTarget <= 150;

  const trimmedName = nameInput.trim();
  const trimmedPhone = phoneInput.trim();
  const trimmedEmail = emailInput.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, '');

  const isNameValid = trimmedName.length >= 2;
  const isPhoneValid = trimmedPhone === '' || (phoneDigits.length >= 9 && phoneDigits.length <= 11);
  const isEmailValid = trimmedEmail === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
  const isContactValid = isNameValid && isPhoneValid && isEmailValid;

  const liveBmi = useMemo(() => {
    if (!isHeightValid || !isWeightValid) return null;
    return calculateBmi(parsedHeight, parsedWeight);
  }, [isHeightValid, isWeightValid, parsedHeight, parsedWeight]);

  const liveGoal = useMemo(() => {
    if (!isWeightValid || !isTargetValid) return null;
    return assessWeightGoal(parsedWeight, parsedTarget);
  }, [isWeightValid, isTargetValid, parsedWeight, parsedTarget]);

  const targetBmi = useMemo(() => {
    if (!isHeightValid || !isTargetValid) return null;
    return calculateBmi(parsedHeight, parsedTarget).bmi;
  }, [isHeightValid, isTargetValid, parsedHeight, parsedTarget]);

  const liveProfile = useMemo(
    () => ({
      ...quizProfile,
      age: isAgeValid ? parsedAge : quizProfile.age,
      heightCm: isHeightValid ? parsedHeight : quizProfile.heightCm,
      weightKg: isWeightValid ? parsedWeight : quizProfile.weightKg,
      targetWeightKg: isTargetValid ? parsedTarget : quizProfile.targetWeightKg,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      customerEmail: trimmedEmail,
    }),
    [
      quizProfile,
      isAgeValid,
      isHeightValid,
      isWeightValid,
      isTargetValid,
      parsedAge,
      parsedHeight,
      parsedWeight,
      parsedTarget,
      trimmedName,
      trimmedPhone,
      trimmedEmail,
    ]
  );

  const liveSummary = useMemo(() => calculateNutritionSummary(liveProfile), [liveProfile]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  // Bước 15: Màn hình phân tích 2.6 giây + luân phiên review -> chuyển sang /ket-qua (Bước 16)
  useEffect(() => {
    if (step !== 15) return;
    setAnalysisProgress(0);
    setReviewIndex(0);

    const startTime = Date.now();
    const durationMs = 2600;

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setAnalysisProgress(pct);
      if (pct >= 100) {
        window.clearInterval(progressTimer);
        completeQuiz(liveProfile);
        window.setTimeout(() => {
          navigate('/ket-qua');
        }, 220);
      }
    }, 55);

    const reviewTimer = window.setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % studentReviews.length);
    }, 900);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(reviewTimer);
    };
  }, [step, navigate, completeQuiz, liveProfile]);

  const goBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const toggleMulti = (field: 'goals' | 'painPoints' | 'cookingMethods', id: string) => {
    const current = quizProfile[field];
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    updateQuizProfile({ [field]: next });
  };

  const toggleFoodPreference = (
    groupKey: keyof FoodPreferencesSelection,
    optionId: string,
    exclusiveOptionId?: string
  ) => {
    const currentList = quizProfile.foodPreferences[groupKey];
    let nextList: string[];

    if (exclusiveOptionId && optionId === exclusiveOptionId) {
      nextList = currentList.includes(optionId) ? [] : [optionId];
    } else {
      const withoutExclusive = exclusiveOptionId
        ? currentList.filter((id) => id !== exclusiveOptionId)
        : currentList;
      nextList = withoutExclusive.includes(optionId)
        ? withoutExclusive.filter((id) => id !== optionId)
        : [...withoutExclusive, optionId];
    }

    updateQuizProfile({
      foodPreferences: {
        ...quizProfile.foodPreferences,
        [groupKey]: nextList,
      },
    });
  };

  const handleSelectAgeGroup = (groupId: AgeGroupId, representativeAge?: number) => {
    const suggested = representativeAge ?? 25;
    setAgeInput(String(suggested));
    updateQuizProfile({ ageGroup: groupId, age: suggested });
    setStep(3);
  };

  const handleStep4Next = () => {
    if (!isAgeValid || !isHeightValid || !isWeightValid) return;
    updateQuizProfile({ age: parsedAge, heightCm: parsedHeight, weightKg: parsedWeight });
    if (parsedTarget > parsedWeight + 20 || parsedTarget < parsedWeight - 35) {
      const suggested = Math.max(42, Math.round(parsedWeight - 5));
      setTargetWeightInput(String(suggested));
      updateQuizProfile({ targetWeightKg: suggested });
    }
    setStep(5);
  };

  const handleStep5Next = () => {
    if (!isTargetValid) return;
    updateQuizProfile({ targetWeightKg: parsedTarget });
    setStep(6);
  };

  const handleSubmitLeadAndAnalyze = () => {
    setContactTouched(true);
    if (!isContactValid) return;

    const finalProfile = {
      ...liveProfile,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      customerEmail: trimmedEmail,
    };
    const finalSummary = calculateNutritionSummary(finalProfile);

    updateQuizProfile({
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      customerEmail: trimmedEmail,
    });

    // Non-blocking fire-and-forget gửi về Google Sheet
    void submitQuizToGoogleSheet(finalProfile, finalSummary);
    setStep(15);
  };

  const sectionMeta = getSectionMeta(step);
  const progressPercent = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="min-h-[calc(100vh-61px)] bg-[#EEF5EF] pb-16">
      {step > 1 && (
        <div className="sticky top-[57px] z-30 border-b border-[#DDE8DF] bg-[#EEF5EF]/95 backdrop-blur-sm">
          <div className="mx-auto max-w-[480px] px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              {step < 15 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE8DF] bg-white text-[#18261E] hover:border-[#2E7D4F] hover:text-[#2E7D4F]"
                  aria-label="Quay lại bước trước"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              ) : (
                <span className="h-8 w-8" />
              )}

              <div className="text-center">
                <p className="text-xs font-bold text-[#18261E]">{sectionMeta.section}</p>
                <p className="text-[11px] font-medium text-[#52645A] tabular-nums">
                  {sectionMeta.label}
                </p>
              </div>

              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E3F1E8] text-[#2E7D4F]">
                <Check className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#DAE7DD]">
              <div
                className="h-full rounded-full bg-[#2E7D4F] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div
        className={[
          'mx-auto px-4 pb-10 pt-6 sm:pt-8',
          step === 11 ? 'max-w-[560px]' : 'max-w-[460px]',
        ].join(' ')}
      >
        {/* ==================== BƯỚC 1: INTRO & GIỚI TÍNH ==================== */}
        {step === 1 && (
          <div className="animate-fade-up">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE0D1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#2E7D4F] shadow-2xs">
                <Clock className="h-3.5 w-3.5" />
                Khảo sát 60 giây — Miễn phí
              </span>

              <h1 className="mt-4 font-display text-[26px] font-extrabold leading-[1.22] tracking-tight text-[#18261E] sm:text-[30px]">
                Tạo lộ trình Eat Clean món Việt cho riêng bạn
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#52645A] sm:text-[15px]">
                Ăn no, nấu 15 phút, không nhịn đói — thiết kế riêng cho học sinh, sinh viên &amp; dân văn phòng.
              </p>
            </div>

            <div className="mt-6">
              <p className="text-center text-xs font-bold uppercase tracking-wider text-[#52645A]">
                Bước 1/{TOTAL_STEPS} — Chọn giới tính để tính chỉ số BMR/TDEE
              </p>

              <div className="mt-3 grid grid-cols-2 gap-3.5">
                {(
                  [
                    { id: 'nu' as Gender, label: 'Nữ', sub: 'Cân đối vóc dáng, gọn eo' },
                    { id: 'nam' as Gender, label: 'Nam', sub: 'Giảm mỡ bụng, giữ cơ' },
                  ] as const
                ).map((item) => {
                  const selected = quizProfile.gender === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        updateQuizProfile({ gender: item.id });
                        setStep(2);
                      }}
                      className={[
                        'bx-card bx-card-hover group flex min-h-[156px] flex-col items-center justify-center p-5 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D4F]',
                        selected ? 'border-[#2E7D4F] ring-2 ring-[#2E7D4F]/15' : '',
                      ].join(' ')}
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E3F1E8] text-[#2E7D4F] transition-transform group-hover:scale-105">
                        <UserRound className="h-7 w-7" />
                      </span>
                      <span className="mt-3.5 font-display text-lg font-extrabold text-[#18261E]">
                        {item.label}
                      </span>
                      <span className="mt-1 text-xs text-[#52645A]">{item.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: ShieldCheck, text: 'Chuẩn BMI Châu Á' },
                { icon: Utensils, text: '100% Món Việt' },
                { icon: Flame, text: 'Lộ trình 10/30N' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center gap-1 rounded-2xl border border-[#DDE8DF] bg-white/75 px-2 py-2.5"
                >
                  <Icon className="h-4 w-4 text-[#2E7D4F]" />
                  <span className="text-[11px] font-semibold text-[#314438]">{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/ket-qua#bang-gia"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D4F] underline-offset-4 hover:underline sm:text-sm"
              >
                Đã biết chỉ số? Xem thẳng bảng giá &amp; thực đơn
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* ==================== BƯỚC 2: NHÓM ĐỘ TUỔI & LỐI SỐNG ==================== */}
        {step === 2 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Nhóm độ tuổi &amp; nhịp sống hiện tại của bạn?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Giúp gợi ý nhịp ăn hợp lịch học/làm (bạn sẽ có thể nhập chính xác tuổi thật ở bước tiếp theo).
            </p>

            <div className="mt-5 space-y-3">
              {ageGroupOptions.map((opt) => {
                const active = quizProfile.ageGroup === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectAgeGroup(opt.id as AgeGroupId, opt.representativeAge)}
                    className={[
                      'bx-card bx-card-hover flex min-h-[64px] w-full items-center justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#18261E] sm:text-[15px]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-0.5 text-xs text-[#52645A]">{opt.description}</p>
                      )}
                    </div>
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== BƯỚC 3: 6 MỤC TIÊU THỰC ĐƠN (CHỌN NHIỀU) ==================== */}
        {step === 3 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Mục tiêu bạn mong muốn nhất lúc này?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Hãy chọn nhiều đáp án phù hợp với bạn để chúng mình tìm ra thực đơn phù hợp nhất nhé!
            </p>

            <div className="mt-5 space-y-3">
              {goalOptions.map((opt) => {
                const active = quizProfile.goals.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleMulti('goals', opt.id)}
                    className={[
                      'bx-card bx-card-hover flex min-h-[68px] w-full items-start justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold leading-snug text-[#18261E] sm:text-[15px]">
                        {opt.label}
                      </p>
                      {opt.description && (
                        <p className="mt-1 text-xs leading-relaxed text-[#52645A]">
                          {opt.description}
                        </p>
                      )}
                    </div>
                    <span
                      className={[
                        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={quizProfile.goals.length === 0}
              onClick={() => setStep(4)}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] disabled:cursor-not-allowed disabled:opacity-45 sm:text-base"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 4: ĐỘ TUỔI + CHIỀU CAO + CÂN NẶNG + BMI CHÂU Á ==================== */}
        {step === 4 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Độ tuổi, chiều cao &amp; cân nặng hiện tại của bạn?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Nhập chính xác để tính đúng chỉ số BMI châu Á, BMR và TDEE của riêng bạn.
            </p>

            <div className="bx-card mt-5 space-y-4 p-5">
              <div>
                <label htmlFor="quiz-age" className="block text-xs font-bold text-[#314438]">
                  Độ tuổi hiện tại (15 – 80)
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="quiz-age"
                    type="number"
                    inputMode="numeric"
                    min={15}
                    max={80}
                    value={ageInput}
                    onChange={(e) => setAgeInput(e.target.value)}
                    placeholder="Ví dụ: 25"
                    className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] px-4 py-3 pr-16 text-lg font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#52645A]">
                    tuổi
                  </span>
                </div>
                {!isAgeValid && ageInput !== '' && (
                  <p className="mt-1 text-xs font-medium text-[#E85D4A]">
                    Vui lòng nhập số tuổi nguyên từ 15 đến 80.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quiz-height" className="block text-xs font-bold text-[#314438]">
                    Chiều cao (cm)
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="quiz-height"
                      type="number"
                      inputMode="decimal"
                      min={130}
                      max={210}
                      value={heightInput}
                      onChange={(e) => setHeightInput(e.target.value)}
                      placeholder="160"
                      className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] px-3.5 py-3 pr-11 text-lg font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52645A]">
                      cm
                    </span>
                  </div>
                  {!isHeightValid && heightInput !== '' && (
                    <p className="mt-1 text-[11px] font-medium text-[#E85D4A]">
                      Từ 130 – 210 cm
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quiz-weight" className="block text-xs font-bold text-[#314438]">
                    Cân nặng (kg)
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="quiz-weight"
                      type="number"
                      inputMode="decimal"
                      step="0.5"
                      min={35}
                      max={160}
                      value={weightInput}
                      onChange={(e) => setWeightInput(e.target.value)}
                      placeholder="58"
                      className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] px-3.5 py-3 pr-11 text-lg font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#52645A]">
                      kg
                    </span>
                  </div>
                  {!isWeightValid && weightInput !== '' && (
                    <p className="mt-1 text-[11px] font-medium text-[#E85D4A]">
                      Từ 35 – 160 kg
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Thẻ phản hồi BMI chuẩn châu Á */}
            {liveBmi && (
              <div className="bx-card mt-4 p-4 animate-fade-up">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#52645A]">Chỉ số BMI của bạn</span>
                    <p className="font-display text-2xl font-extrabold text-[#18261E] tabular-nums">
                      {liveBmi.bmi}
                    </p>
                  </div>
                  <span
                    className={[
                      'rounded-full px-3 py-1 text-xs font-bold',
                      liveBmi.tone === 'healthy'
                        ? 'bg-[#E3F1E8] text-[#2E7D4F]'
                        : liveBmi.tone === 'caution'
                          ? 'bg-[#FEF3DC] text-[#A16207]'
                          : liveBmi.tone === 'info'
                            ? 'bg-[#E6F2FA] text-[#1D6B99]'
                            : 'bg-[#FDF0EE] text-[#C44535]',
                    ].join(' ')}
                  >
                    {liveBmi.category}
                  </span>
                </div>

                {/* Thanh phân loại BMI 4 đoạn khớp chính xác positionPercent */}
                <div className="mt-3.5">
                  <div className="relative">
                    <div className="grid h-2.5 w-full grid-cols-4 overflow-hidden rounded-full">
                      <div className="bg-[#7CC4E8]" />
                      <div className="bg-[#2E7D4F]" />
                      <div className="bg-[#F2B84B]" />
                      <div className="bg-[#E85D4A]" />
                    </div>
                    <div
                      data-testid="bmi-indicator"
                      className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#18261E] shadow-sm transition-all duration-300"
                      style={{ left: `${liveBmi.positionPercent}%` }}
                    />
                  </div>
                  <div className="mt-1.5 grid grid-cols-4 text-center text-[10px] font-semibold text-[#52645A]">
                    <span>Thiếu cân</span>
                    <span>Bình thường</span>
                    <span>Thừa cân</span>
                    <span>Béo phì</span>
                  </div>
                </div>

                <p className="mt-3 rounded-xl bg-[#FAF8F4] p-3 text-xs leading-relaxed text-[#314438]">
                  {liveBmi.message}
                </p>

                <p className="mt-2.5 text-[11px] leading-relaxed text-[#6A7C71]">
                  Phân loại BMI dành cho người trưởng thành châu Á. BMI chỉ là chỉ số sàng lọc, không thay thế đánh giá sức khỏe toàn diện.
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={!isAgeValid || !isHeightValid || !isWeightValid}
              onClick={handleStep4Next}
              className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] disabled:cursor-not-allowed disabled:opacity-45 sm:text-base"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 5: CÂN NẶNG MỤC TIÊU + LỘ TRÌNH 10N / 30N ==================== */}
        {step === 5 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Cân nặng mục tiêu bạn muốn chạm tới?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Hiện tại bạn đang ở mức{' '}
              <strong className="text-[#18261E] tabular-nums">{parsedWeight} kg</strong>.
            </p>

            <div className="bx-card mt-5 p-5">
              <label htmlFor="quiz-target" className="block text-xs font-bold text-[#314438]">
                Cân nặng mong muốn (kg)
              </label>
              <div className="relative mt-1.5">
                <input
                  id="quiz-target"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min={35}
                  max={150}
                  value={targetWeightInput}
                  onChange={(e) => setTargetWeightInput(e.target.value)}
                  placeholder="Ví dụ: 52"
                  className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] px-4 py-3.5 pr-14 text-lg font-bold text-[#18261E] tabular-nums focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#52645A]">
                  kg
                </span>
              </div>
              {!isTargetValid && targetWeightInput !== '' && (
                <p className="mt-1.5 text-xs font-medium text-[#E85D4A]">
                  Vui lòng nhập cân nặng mục tiêu từ 35 kg đến 150 kg.
                </p>
              )}
            </div>

            {liveGoal && (
              <div
                className={[
                  'bx-card mt-4 p-4 animate-fade-up',
                  liveGoal.isMultiStage || (targetBmi !== null && targetBmi < 17.5)
                    ? 'border-[#2E7D4F]/40 bg-[#F5FBF7]'
                    : 'bg-white',
                ].join(' ')}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#2E7D4F]" />
                    <p className="font-display text-base font-extrabold text-[#18261E] tabular-nums">
                      {liveGoal.headline}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D4F]">
                    {liveGoal.recommendedPackage === '10-ngay' ? 'Gợi ý: Gói 10 ngày' : 'Gợi ý: Gói 30 ngày'}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#314438] sm:text-sm">
                  {liveGoal.note}
                </p>
                {targetBmi !== null && targetBmi < 17.5 && (
                  <p className="mt-2 rounded-xl bg-white p-2.5 text-xs font-medium text-[#C44535]">
                    Lưu ý an toàn dinh dưỡng: Mức cân này tương ứng BMI ~{targetBmi} (khá thấp). Bạn nên ưu tiên giữ mức BMI từ 18,5 trở lên để đủ năng lượng học tập và làm việc.
                  </p>
                )}
              </div>
            )}

            <button
              type="button"
              disabled={!isTargetValid}
              onClick={handleStep5Next}
              className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] disabled:cursor-not-allowed disabled:opacity-45 sm:text-base"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 6: INTERSTITIAL #1 (YO-YO VS EAT CLEAN) ==================== */}
        {step === 6 && (
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
              <HeartHandshake className="h-3.5 w-3.5" />
              Tại sao ăn kiêng khắt khe hay bỏ cuộc?
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Giảm cân bền vững nhờ ăn ngon — không phải nhịn ăn khổ sở
            </h2>

            <div className="mt-4">
              <YoYoComparisonChart />
            </div>

            <div className="bx-card mt-4 bg-[#FAF8F4] p-4">
              <p className="text-sm font-bold leading-relaxed text-[#18261E]">
                “Không bắt bạn chỉ ăn ức gà luộc &amp; khoai lang ngán ngẩm - vẫn ăn cơm, bún, phở đúng khẩu phần!”
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#52645A]">
                Cắt calo quá đột ngột khiến cơ thể mệt lả, thèm ngọt dữ dội rồi ăn bù tăng cân lại. Với Eat Clean món Việt, bạn vẫn ăn no 3 bữa chính + 1 bữa phụ hoặc 2 bữa chính 1 bữa phụ ... tùy theo thói quen sinh hoạt cá nhân của bạn để giảm mỡ đều mỗi tuần.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStep(7)}
              className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] sm:text-base"
            >
              <span>Tôi hiểu rồi, tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 7: MỨC ĐỘ VẬN ĐỘNG ==================== */}
        {step === 7 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Mức độ vận động hàng ngày của bạn?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Dùng để tính chính xác tổng năng lượng tiêu hao TDEE mỗi ngày.
            </p>

            <div className="mt-5 space-y-3">
              {activityOptions.map((opt) => {
                const active = quizProfile.activityLevel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      updateQuizProfile({ activityLevel: opt.id as ActivityLevelId });
                      setStep(8);
                    }}
                    className={[
                      'bx-card bx-card-hover flex min-h-[64px] w-full items-center justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#18261E] sm:text-[15px]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-0.5 text-xs text-[#52645A]">{opt.description}</p>
                      )}
                    </div>
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== BƯỚC 8: KHÓ KHĂN LỚN NHẤT (CHỌN NHIỀU) ==================== */}
        {step === 8 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Khó khăn lớn nhất khiến bạn hay nản khi giảm cân?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">Chọn tất cả điểm bạn đang gặp phải.</p>

            <div className="mt-5 space-y-3">
              {painPointOptions.map((opt) => {
                const active = quizProfile.painPoints.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleMulti('painPoints', opt.id)}
                    className={[
                      'bx-card bx-card-hover flex min-h-[60px] w-full items-center justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#18261E]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-0.5 text-xs text-[#52645A]">{opt.description}</p>
                      )}
                    </div>
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={quizProfile.painPoints.length === 0}
              onClick={() => setStep(9)}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] disabled:cursor-not-allowed disabled:opacity-45 sm:text-base"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 9: ĐIỀU KIỆN NẤU NƯỚNG ==================== */}
        {step === 9 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Điều kiện nấu nướng &amp; thời gian của bạn?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Để hồ sơ gợi ý cách chuẩn bị bữa gọn nhẹ nhất (kể cả khi ở trọ hoặc mang cơm đi làm).
            </p>

            <div className="mt-5 space-y-3">
              {cookingConditionOptions.map((opt) => {
                const active = quizProfile.cookingCondition === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      updateQuizProfile({ cookingCondition: opt.id });
                      setStep(10);
                    }}
                    className={[
                      'bx-card bx-card-hover flex min-h-[64px] w-full items-center justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#18261E] sm:text-[15px]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-0.5 text-xs text-[#52645A]">{opt.description}</p>
                      )}
                    </div>
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== BƯỚC 10: PHƯƠNG PHÁP CHẾ BIẾN (CHỌN NHIỀU) ==================== */}
        {step === 10 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Phương pháp chế biến bạn hay dùng / ưu tiên?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Có thể chọn nhiều cách chế biến phù hợp với căn bếp của bạn.
            </p>

            <div className="mt-5 space-y-3">
              {cookingMethodOptions.map((opt) => {
                const active = quizProfile.cookingMethods.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleMulti('cookingMethods', opt.id)}
                    className={[
                      'bx-card bx-card-hover flex min-h-[64px] w-full items-center justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#18261E] sm:text-[15px]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-0.5 text-xs text-[#52645A]">{opt.description}</p>
                      )}
                    </div>
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={quizProfile.cookingMethods.length === 0}
              onClick={() => setStep(11)}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] disabled:cursor-not-allowed disabled:opacity-45 sm:text-base"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 11: KHẢO SÁT SỞ THÍCH ĂN UỐNG (4 NHÓM) ==================== */}
        {step === 11 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Khảo sát sở thích ăn uống
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52645A]">
              Bạn hãy chọn những loại thực phẩm mình muốn sử dụng trong thực đơn. Có thể chọn nhiều đáp án trong mỗi nhóm. Chúng tôi sẽ dựa vào lựa chọn của bạn để xây dựng thực đơn phù hợp.
            </p>

            <div className="mt-5 space-y-4">
              {foodPreferenceGroups.map((group) => {
                const selectedList = quizProfile.foodPreferences[group.key];
                return (
                  <section key={group.key} className="bx-card p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-extrabold text-[#18261E]">
                        {group.title}
                      </h3>
                      <span className="rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D4F] tabular-nums">
                        Đã chọn {selectedList.length}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">{group.prompt}</p>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {group.options.map((opt) => {
                        const active = selectedList.includes(opt.id);
                        const isExclusive = opt.id === NO_DAIRY_OPTION_ID;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              toggleFoodPreference(group.key, opt.id, group.exclusiveOptionId)
                            }
                            className={[
                              'flex min-h-[48px] items-start justify-between gap-2.5 rounded-xl border p-3 text-left transition-all',
                              isExclusive ? 'sm:col-span-2' : '',
                              active
                                ? isExclusive
                                  ? 'border-[#E85D4A] bg-[#FDF0EE]/70 ring-1 ring-[#E85D4A]/20'
                                  : 'border-[#2E7D4F] bg-[#F5FBF7] ring-1 ring-[#2E7D4F]/20'
                                : 'border-[#DDE8DF] bg-[#FAF8F4] hover:border-[#2E7D4F]/60',
                            ].join(' ')}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold leading-snug text-[#18261E] sm:text-sm">
                                {opt.label}
                              </p>
                              {opt.description && (
                                <p className="mt-0.5 text-[11px] leading-snug text-[#52645A]">
                                  {opt.description}
                                </p>
                              )}
                            </div>
                            <span
                              className={[
                                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
                                active
                                  ? isExclusive
                                    ? 'border-[#E85D4A] bg-[#E85D4A] text-white'
                                    : 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                                  : 'border-[#C6D8CB] bg-white',
                              ].join(' ')}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setStep(12)}
              className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] sm:text-base"
            >
              <span>Tiếp tục</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 12: DỊP SẮP TỚI ==================== */}
        {step === 12 && (
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Bạn muốn thay đổi vóc dáng cho dịp nào sắp tới?
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Một cột mốc cụ thể sẽ giúp bạn giữ động lực tốt hơn gấp đôi.
            </p>

            <div className="mt-5 space-y-3">
              {occasionOptions.map((opt) => {
                const active = quizProfile.occasion === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      updateQuizProfile({ occasion: opt.id });
                      setStep(13);
                    }}
                    className={[
                      'bx-card bx-card-hover flex min-h-[64px] w-full items-center justify-between gap-3 p-4 text-left',
                      active ? 'border-[#2E7D4F] bg-[#F5FBF7] ring-2 ring-[#2E7D4F]/15' : '',
                    ].join(' ')}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#18261E] sm:text-[15px]">{opt.label}</p>
                      {opt.description && (
                        <p className="mt-0.5 text-xs text-[#52645A]">{opt.description}</p>
                      )}
                    </div>
                    <span
                      className={[
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                        active
                          ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                          : 'border-[#C6D8CB] bg-white',
                      ].join(' ')}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== BƯỚC 13: INTERSTITIAL #2 (LỘ TRÌNH THỰC TẾ 10N / 30N) ==================== */}
        {step === 13 && (
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
              <Sparkles className="h-3.5 w-3.5" />
              {liveSummary.goal.stageLabel}
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#18261E] tabular-nums">
              {liveSummary.goal.stageTargetSummary}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#52645A]">
              {liveSummary.goal.note}
            </p>

            <div className="mt-4">
              <WeightForecastChart
                points={liveSummary.goal.trajectoryPoints}
                startWeight={liveProfile.weightKg}
                endWeightLabel={
                  liveSummary.goal.isMultiStage
                    ? `${liveSummary.goal.stageMinWeightKg}–${liveSummary.goal.stageMaxWeightKg} kg`
                    : `${liveSummary.goal.stageEndWeightKg} kg`
                }
                stageBadge={
                  liveSummary.goal.horizonDays === 10 ? 'Khung 10 ngày' : 'Chặng 30 ngày'
                }
              />
            </div>

            <div className="bx-card mt-4 flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F4] px-4 py-3 text-xs">
              <div>
                <span className="text-[#52645A]">Gói thực đơn đề xuất</span>
                <p className="font-bold text-[#18261E]">
                  {liveSummary.goal.recommendedPackage === '10-ngay'
                    ? 'Gói Khởi Động 10 ngày (149.000đ)'
                    : 'Gói Toàn Diện 30 ngày (399.000đ)'}
                </p>
              </div>
              <span className="rounded-xl bg-[#E3F1E8] px-3 py-1.5 font-bold text-[#2E7D4F]">
                Giảm an toàn 4–6 kg/tháng
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStep(14)}
              className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] sm:text-base"
            >
              <span>Tiếp tục nhận hồ sơ dinh dưỡng</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 14: THU THẬP THÔNG TIN & GỬI GOOGLE SHEET ==================== */}
        {step === 14 && (
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
              <Sparkles className="h-3.5 w-3.5" />
              Bước cuối trước khi xem hồ sơ
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#18261E]">
              Nhận hồ sơ dinh dưỡng &amp; gợi ý thực đơn của bạn
            </h2>
            <p className="mt-1.5 text-sm text-[#52645A]">
              Chỉ cần để lại tên gọi để Bếp Xanh cá nhân hóa hồ sơ và hỗ trợ khi bạn cần tư vấn thêm.
            </p>

            <div className="bx-card mt-5 space-y-4 p-5">
              <div>
                <label htmlFor="lead-name" className="block text-xs font-bold text-[#314438]">
                  Họ và tên <span className="text-[#E85D4A]">*</span>
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A7C71]" />
                  <input
                    id="lead-name"
                    type="text"
                    autoComplete="name"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm font-semibold text-[#18261E] placeholder:font-normal placeholder:text-[#83958B] focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                  />
                </div>
                {contactTouched && !isNameValid && (
                  <p className="mt-1 text-xs font-medium text-[#E85D4A]">
                    Vui lòng nhập họ và tên của bạn (tối thiểu 2 ký tự).
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lead-phone" className="block text-xs font-bold text-[#314438]">
                  Số điện thoại / Zalo{' '}
                  <span className="font-normal text-[#6A7C71]">(không bắt buộc)</span>
                </label>
                <div className="relative mt-1.5">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A7C71]" />
                  <input
                    id="lead-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="Ví dụ: 0912 345 678"
                    className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm font-semibold text-[#18261E] tabular-nums placeholder:font-normal placeholder:text-[#83958B] focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                  />
                </div>
                {contactTouched && !isPhoneValid && (
                  <p className="mt-1 text-xs font-medium text-[#E85D4A]">
                    Số điện thoại chưa hợp lệ (cần 9–11 chữ số, hoặc để trống).
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lead-email" className="block text-xs font-bold text-[#314438]">
                  Email <span className="font-normal text-[#6A7C71]">(không bắt buộc)</span>
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A7C71]" />
                  <input
                    id="lead-email"
                    type="email"
                    autoComplete="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Ví dụ: minhanh@gmail.com"
                    className="w-full rounded-xl border border-[#C9DBC9] bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm font-semibold text-[#18261E] placeholder:font-normal placeholder:text-[#83958B] focus:border-[#2E7D4F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D4F]/20"
                  />
                </div>
                {contactTouched && !isEmailValid && (
                  <p className="mt-1 text-xs font-medium text-[#E85D4A]">
                    Địa chỉ Email chưa đúng định dạng (hoặc bạn có thể để trống).
                  </p>
                )}
              </div>

              <p className="flex items-start gap-2 rounded-xl bg-[#EEF5EF] p-3 text-[11px] leading-relaxed text-[#314438]">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E7D4F]" />
                <span>
                  Thông tin chỉ dùng để lưu hồ sơ thực đơn &amp; hỗ trợ tư vấn khi bạn cần — không spam.
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleSubmitLeadAndAnalyze}
              className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] sm:text-base"
            >
              <span>Hoàn tất &amp; Xem hồ sơ của tôi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ==================== BƯỚC 15: ANIMATED LOADER PHÂN TÍCH ==================== */}
        {step === 15 && (
          <div className="animate-fade-up pt-4">
            <div className="bx-card p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E3F1E8] font-display text-xl font-extrabold text-[#2E7D4F] tabular-nums">
                {analysisProgress}%
              </div>

              <h2 className="mt-4 font-display text-xl font-extrabold text-[#18261E]">
                Đang tổng hợp hồ sơ cho {trimmedName || 'bạn'}…
              </h2>
              <p className="mt-1 text-xs text-[#52645A]">
                Vui lòng chờ trong giây lát, kết quả BMI, BMR, TDEE và thực đơn mẫu sẽ mở ngay.
              </p>

              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#E3F1E8]">
                <div
                  className="h-full rounded-full bg-[#2E7D4F] transition-all duration-100"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>

              <ul className="mt-5 space-y-2.5 text-left text-xs sm:text-sm">
                {[
                  { threshold: 25, text: 'Tính toán BMI châu Á, BMR & TDEE theo độ tuổi thật' },
                  { threshold: 60, text: 'Đối chiếu 4 nhóm sở thích món Việt & cách chế biến' },
                  { threshold: 90, text: 'Hoàn thiện lộ trình thực đơn 10 ngày / 30 ngày' },
                ].map((item) => {
                  const done = analysisProgress >= item.threshold;
                  return (
                    <li
                      key={item.text}
                      className="flex items-center gap-2.5 rounded-xl bg-[#FAF8F4] px-3 py-2.5"
                    >
                      <span
                        className={[
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors',
                          done ? 'bg-[#2E7D4F] text-white' : 'bg-[#DAE7DD] text-transparent',
                        ].join(' ')}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className={done ? 'font-semibold text-[#18261E]' : 'text-[#52645A]'}>
                        {item.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="bx-card mt-4 bg-[#FAF8F4] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-[#E8A317]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D4F]">
                  {studentReviews[reviewIndex].result}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#18261E] sm:text-sm">
                “{studentReviews[reviewIndex].quote}”
              </p>
              <p className="mt-2 text-xs font-semibold text-[#52645A]">
                — {studentReviews[reviewIndex].name}, {studentReviews[reviewIndex].role}
              </p>
            </div>
          </div>
        )}

        {step >= 1 && step < 15 && (
          <p className="mt-8 text-center text-[11px] text-[#6A7C71]">
            Chỉ số BMI chuẩn châu Á • Lộ trình thực đơn món Việt 10 ngày &amp; 30 ngày
          </p>
        )}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Flame,
  Lock,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { faqItems } from '../data/faqData';
import {
  cookingConditionOptions,
  methodSolutions,
  studentReviews,
} from '../data/quizData';
import { sampleMealDays } from '../data/sampleMeals';
import { formatVnd, siteConfig } from '../data/siteConfig';
import { WeightForecastChart } from '../components/QuizCharts';

export function ResultPage() {
  const {
    quizProfile,
    hasCompletedQuiz,
    nutritionSummary,
    resetQuiz,
    openZaloModal,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (location.hash === '#bang-gia') {
      const target = document.getElementById('bang-gia');
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash]);

  const activeDay = sampleMealDays[selectedDayIndex];

  const dayTotals = useMemo(() => {
    return activeDay.meals.reduce(
      (acc, meal) => ({
        kcal: acc.kcal + meal.kcal,
        protein: acc.protein + meal.protein,
        carb: acc.carb + meal.carb,
        fat: acc.fat + meal.fat,
      }),
      { kcal: 0, protein: 0, carb: 0, fat: 0 }
    );
  }, [activeDay]);

  const cookingLabel = useMemo(() => {
    return (
      cookingConditionOptions.find((c) => c.id === quizProfile.cookingCondition)?.label ??
      'Nấu nhanh 15–20 phút'
    );
  }, [quizProfile.cookingCondition]);

  const displayName = quizProfile.customerName?.trim() || 'bạn';

  const bmiBadgeClass =
    nutritionSummary.bmi.tone === 'healthy'
      ? 'bg-[#E3F1E8] text-[#2E7D4F]'
      : nutritionSummary.bmi.tone === 'caution'
        ? 'bg-[#FEF3DC] text-[#A16207]'
        : nutritionSummary.bmi.tone === 'info'
          ? 'bg-[#E6F2FA] text-[#1D6B99]'
          : 'bg-[#FDF0EE] text-[#C44535]';

  const handleRetakeQuiz = () => {
    resetQuiz();
    navigate('/');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* ==================== 14.1. HỒ SƠ DINH DƯỠNG & KHÓA MỜ PHƯƠNG ÁN A ==================== */}
      <section className="bg-[#EEF5EF] pb-12 pt-6 sm:pt-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {!hasCompletedQuiz && (
            <div className="mb-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#CBE0D1] bg-white px-4 py-3.5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#314438]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                <span>
                  Bạn đang xem hồ sơ minh họa mẫu. Làm <strong>khảo sát 60 giây</strong> để tính đúng BMI châu Á, BMR và TDEE của riêng bạn.
                </span>
              </div>
              <Link
                to="/"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#2E7D4F] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#23633E]"
              >
                Làm Quiz ngay
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* Header row */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#2E7D4F] border border-[#CBE0D1]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {hasCompletedQuiz
                  ? `Hồ sơ dinh dưỡng của ${displayName}`
                  : 'Hồ sơ dinh dưỡng tham khảo'}
              </span>
              <h1 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#18261E] sm:text-4xl">
                Lộ trình Eat Clean món Việt cho mục tiêu{' '}
                <span className="text-[#2E7D4F] tabular-nums">{quizProfile.targetWeightKg} kg</span>
              </h1>
              <p className="mt-2 text-sm text-[#52645A] sm:text-base">
                {quizProfile.gender === 'nu' ? 'Nữ' : 'Nam'} •{' '}
                <span className="tabular-nums">{quizProfile.age} tuổi</span> •{' '}
                <span className="tabular-nums">{quizProfile.heightCm} cm</span> •{' '}
                <span className="tabular-nums">{quizProfile.weightKg} kg</span> →{' '}
                <strong className="text-[#18261E] tabular-nums">{quizProfile.targetWeightKg} kg</strong> •{' '}
                {cookingLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRetakeQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C9DBC9] bg-white px-3 py-2 text-xs font-semibold text-[#314438] hover:border-[#2E7D4F] hover:text-[#2E7D4F]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại khảo sát
            </button>
          </div>

          {/* 4 Key Metrics: 3 thẻ miễn phí (BMI, BMR, TDEE) + Thẻ 4 khóa mờ (Calo mục tiêu) */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="bx-card p-4">
              <span className="text-xs font-medium text-[#52645A]">Chỉ số BMI</span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18261E] tabular-nums">
                {nutritionSummary.bmi.bmi}
              </p>
              <span className={['mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold', bmiBadgeClass].join(' ')}>
                {nutritionSummary.bmi.category}
              </span>
            </div>

            <div className="bx-card p-4">
              <span className="text-xs font-medium text-[#52645A]">BMR (Nền cơ bản)</span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18261E] tabular-nums">
                {nutritionSummary.bmr.toLocaleString('vi-VN')}
              </p>
              <span className="mt-1 block text-[11px] text-[#52645A]">kcal / ngày nghỉ ngơi</span>
            </div>

            <div className="bx-card p-4">
              <span className="text-xs font-medium text-[#52645A]">TDEE (Tiêu hao)</span>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18261E] tabular-nums">
                {nutritionSummary.tdee.toLocaleString('vi-VN')}
              </p>
              <span className="mt-1 block text-[11px] text-[#52645A]">kcal / ngày giữ cân</span>
            </div>

            {/* Ô thứ 4: Khóa mờ Calo mục tiêu / ngày theo Phương án A */}
            <button
              type="button"
              onClick={() => openZaloModal('30-ngay')}
              className="group relative overflow-hidden rounded-2xl border-2 border-[#2E7D4F] bg-[#2E7D4F] p-4 text-left text-white shadow-md shadow-[#2E7D4F]/15 transition-colors hover:bg-[#23633E]"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D6F3E0]">
                <Flame className="h-3.5 w-3.5" />
                Calo mục tiêu / ngày
              </span>
              <div className="relative mt-1 flex items-center gap-2">
                <p
                  aria-hidden="true"
                  className="font-display text-2xl font-extrabold tabular-nums blur-md select-none pointer-events-none sm:text-3xl"
                >
                  {nutritionSummary.targetKcal.toLocaleString('vi-VN')}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                  <Lock className="h-3 w-3" />
                  Đã khóa
                </span>
              </div>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#E8F8EE] underline-offset-2 group-hover:underline">
                Mở khóa khi đăng ký →
              </span>
            </button>
          </div>

          {/* Khu vực Khóa mờ Phương án A: Macros + Bản đồ lộ trình 30 ngày chi tiết */}
          <div className="relative mt-5 overflow-hidden rounded-3xl border border-[#CBE0D1] bg-white/60 p-3 sm:p-4">
            {/* Nội dung nền làm mờ hoàn toàn */}
            <div
              aria-hidden="true"
              className="grid gap-4 blur-md select-none pointer-events-none md:grid-cols-2"
            >
              <div className="bx-card p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-extrabold text-[#18261E]">
                    Gợi ý dinh dưỡng mỗi ngày (Macros)
                  </h2>
                  <span className="rounded-full bg-[#FAF8F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#52645A]">
                    30% Đạm · 45% Carb · 25% Béo
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl bg-[#FAF8F4] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#18261E]">Chất đạm (Protein)</span>
                      <span className="font-display text-base font-extrabold text-[#2E7D4F] tabular-nums">
                        {nutritionSummary.macros.proteinG}g / ngày
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52645A]">
                      Quy đổi: {nutritionSummary.macros.proteinHands}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F4] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#18261E]">Tinh bột tốt (Carb)</span>
                      <span className="font-display text-base font-extrabold text-[#18261E] tabular-nums">
                        {nutritionSummary.macros.carbG}g / ngày
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52645A]">
                      Quy đổi: {nutritionSummary.macros.carbCups}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FAF8F4] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#18261E]">Chất béo tốt (Fat)</span>
                      <span className="font-display text-base font-extrabold text-[#18261E] tabular-nums">
                        {nutritionSummary.macros.fatG}g / ngày
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52645A]">
                      Quy đổi: {nutritionSummary.macros.fatThumbs}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <WeightForecastChart
                  points={nutritionSummary.goal.trajectoryPoints}
                  startWeight={quizProfile.weightKg}
                  endWeightLabel={`${nutritionSummary.goal.stageEndWeightKg} kg`}
                  stageBadge={
                    nutritionSummary.goal.horizonDays === 10 ? 'Khung 10 ngày' : 'Chặng 30 ngày'
                  }
                />
                <div className="bx-card mt-3 bg-white px-4 py-3 text-xs text-[#52645A]">
                  {nutritionSummary.goal.stageTargetSummary}
                </div>
              </div>
            </div>

            {/* Lớp phủ ổ khóa sắc nét & CTA nổi bật */}
            <div className="absolute inset-0 flex items-center justify-center bg-white/55 p-4 backdrop-blur-[2px]">
              <div className="w-full max-w-lg rounded-2xl border-2 border-[#2E7D4F]/30 bg-white/98 p-5 text-center shadow-xl shadow-[#18261E]/10 sm:p-6">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F1E8] text-[#2E7D4F]">
                  <Lock className="h-6 w-6" />
                </span>
                <h2 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#18261E] sm:text-xl">
                  Bản đồ lộ trình 30 ngày, mức Calo mục tiêu &amp; bảng Macros riêng cho{' '}
                  <span className="text-[#2E7D4F]">{displayName}</span> đã sẵn sàng!
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#52645A] sm:text-sm">
                  Đăng ký <strong>Gói 10 ngày (149k)</strong> hoặc{' '}
                  <strong>Gói 30 ngày (399k)</strong> qua Zalo để mở khóa trọn bộ lộ trình cá nhân hóa + file PDF thực đơn &amp; Ebook hướng dẫn.
                </p>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                  <button
                    type="button"
                    onClick={() => openZaloModal('30-ngay')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#23633E]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Đăng ký qua Zalo để mở khóa ngay</span>
                  </button>
                  <a
                    href="#bang-gia"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-[#CBE0D1] bg-[#FAF8F4] px-4 py-3 text-xs font-bold text-[#18261E] transition-colors hover:border-[#2E7D4F] hover:text-[#2E7D4F] sm:text-sm"
                  >
                    <span>Xem bảng giá 10 ngày / 30 ngày</span>
                    <ArrowDown className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 14.2. ĐỊNH VỊ PHƯƠNG PHÁP & 5 NỖI ĐAU ==================== */}
      <section className="bg-[#FAF8F4] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
              Vì sao Eat Clean món Việt dễ theo tới cùng?
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
              Giải quyết trọn vẹn 5 nỗi lo khiến bạn từng bỏ cuộc
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52645A]">
              Không ép nhịn đói, không cần ăn toàn đồ Tây xa lạ — mọi bữa ăn đều xoay quanh mâm cơm Việt quen thuộc, cân chỉnh chuẩn calo để bạn theo nhẹ tênh.
            </p>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {methodSolutions.map((item, idx) => (
              <div
                key={item.title}
                className={[
                  'bx-card p-5',
                  idx === 4 ? 'sm:col-span-2 lg:col-span-2 bg-[#F5FBF7]' : '',
                ].join(' ')}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#E3F1E8] text-[#2E7D4F]">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-3 font-display text-base font-extrabold text-[#18261E]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#E85D4A]">{item.pain}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#52645A] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 14.3. XEM TRƯỚC THỰC ĐƠN MẪU NGÀY 1 (1500 KCAL) & NGÀY 2 ==================== */}
      <section className="bg-[#EEF5EF] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#2E7D4F] border border-[#CBE0D1]">
                <Utensils className="h-3.5 w-3.5" />
                Xem thử trước khi đăng ký
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
                Thực đơn mẫu Eat Clean món Việt (Ngày 1 &amp; Ngày 2)
              </h2>
              <p className="mt-1.5 text-sm text-[#52645A]">
                Định lượng chi tiết từng nguyên liệu &amp; calo — chi phí đi chợ chỉ ~45k–65k/ngày.
              </p>
            </div>

            <div className="inline-flex self-start rounded-2xl border border-[#CBE0D1] bg-white p-1">
              {sampleMealDays.map((dayPlan, idx) => {
                const active = selectedDayIndex === idx;
                return (
                  <button
                    key={dayPlan.day}
                    type="button"
                    onClick={() => setSelectedDayIndex(idx)}
                    className={[
                      'rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm',
                      active
                        ? 'bg-[#2E7D4F] text-white shadow-xs'
                        : 'text-[#314438] hover:bg-[#EEF5EF]',
                    ].join(' ')}
                  >
                    {dayPlan.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bx-card mt-5 flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3.5 text-xs sm:text-sm">
            <div>
              <p className="font-display font-extrabold text-[#18261E]">{activeDay.theme}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#52645A]">
                <span className="inline-flex items-center gap-1">
                  <Wallet className="h-3.5 w-3.5 text-[#2E7D4F]" />
                  {activeDay.estimatedCost}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#2E7D4F]" />
                  {activeDay.totalPrepHint}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-[#EEF5EF] px-3.5 py-2 tabular-nums">
              <span className="font-display text-base font-extrabold text-[#2E7D4F]">
                {dayTotals.kcal.toLocaleString('vi-VN')} kcal
              </span>
              <span className="text-[11px] text-[#52645A]">
                ({dayTotals.protein}g Đạm · {dayTotals.carb}g Carb · {dayTotals.fat}g Béo)
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            {activeDay.meals.map((meal) => (
              <article key={meal.slot} className="bx-card flex flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E3F1E8] px-2.5 py-1 text-xs font-bold text-[#2E7D4F]">
                      {meal.slot} · {meal.timeHint}
                    </span>
                    <span className="font-display text-sm font-extrabold text-[#18261E] tabular-nums">
                      {meal.kcal} kcal
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-[#18261E]">
                    {meal.title}
                  </h3>

                  <div className="mt-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#52645A]">
                      Định lượng chi tiết:
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[#314438]">
                      {meal.ingredients.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E7D4F]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#52645A] tabular-nums">
                    <span className="rounded-lg bg-[#FAF8F4] px-2 py-1">Đạm ~{meal.protein}g</span>
                    <span className="rounded-lg bg-[#FAF8F4] px-2 py-1">Carb ~{meal.carb}g</span>
                    <span className="rounded-lg bg-[#FAF8F4] px-2 py-1">Béo ~{meal.fat}g</span>
                    <span className="rounded-lg bg-[#FAF8F4] px-2 py-1">
                      {meal.prepLabel ?? `Nấu ~${meal.prepMinutes} phút`}
                    </span>
                  </div>
                </div>

                <p className="mt-3 rounded-xl border border-[#EAF1EC] bg-[#FAF8F4] p-2.5 text-xs leading-relaxed text-[#52645A]">
                  <strong className="text-[#2E7D4F]">Mẹo SV / Văn phòng:</strong> {meal.tip}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 14.4. MINH HỌA BỘ SẢN PHẨM NHẬN ĐƯỢC ==================== */}
      <section className="bg-[#FAF8F4] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
              Nhận trọn bộ ngay sau khi đăng ký
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
              Bạn sẽ nhận được 3 công cụ đồng hành trực quan
            </h2>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="bx-card flex flex-col justify-between p-5">
              <div>
                <div className="rounded-xl border border-[#DDE8DF] bg-[#FAF8F4] p-3.5 shadow-inner">
                  <div className="flex items-center justify-between border-b border-[#DDE8DF] pb-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2E7D4F]">
                      <FileText className="h-3.5 w-3.5" />
                      PDF Thực Đơn A4
                    </span>
                    <span className="rounded bg-[#E3F1E8] px-1.5 py-0.5 text-[10px] font-bold text-[#2E7D4F]">
                      10N / 30N
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5 text-[11px]">
                    <div className="flex justify-between rounded bg-white px-2 py-1.5">
                      <span className="font-semibold text-[#18261E]">Sáng: Bánh mì ốp la + sữa</span>
                      <span className="font-bold text-[#2E7D4F] tabular-nums">390 kcal</span>
                    </div>
                    <div className="flex justify-between rounded bg-white px-2 py-1.5">
                      <span className="font-semibold text-[#18261E]">Trưa: Cơm lứt + nạc thăn</span>
                      <span className="font-bold text-[#2E7D4F] tabular-nums">540 kcal</span>
                    </div>
                    <div className="flex justify-between rounded bg-white px-2 py-1.5">
                      <span className="font-semibold text-[#18261E]">Tối: Canh bí tôm + đậu phụ</span>
                      <span className="font-bold text-[#2E7D4F] tabular-nums">412 kcal</span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-base font-extrabold text-[#18261E]">
                  1. File PDF Thực đơn sắc nét
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">
                  Mở xem ngay trên điện thoại hoặc in dán tủ lạnh, có sẵn định lượng món Việt &amp; bảng đi chợ theo tuần.
                </p>
              </div>
            </div>

            <div className="bx-card flex flex-col justify-between p-5">
              <div>
                <div className="rounded-xl border border-[#2E7D4F]/25 bg-[#2E7D4F] p-4 text-white">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#C6ECD4]">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      Ebook Cẩm Nang
                    </span>
                    <span>Gói 30 ngày</span>
                  </div>
                  <p className="mt-3 font-display text-base font-extrabold leading-snug">
                    Ăn Sạch Món Việt &amp; Bí Kíp Ăn Ngoài Không Tăng Cân
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1 text-[10px] font-medium">
                    <span className="rounded-full bg-white/15 px-2 py-0.5">40+ món hoán đổi</span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5">Đi tiệc / Trà sữa</span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-base font-extrabold text-[#18261E]">
                  2. Ebook Cẩm nang &amp; Đổi món
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">
                  Biết ngay cách đổi món khi ngán/dị ứng hải sản và bí kíp chọn món khi tụ tập bạn bè, ăn cơm ngoài.
                </p>
              </div>
            </div>

            <div className="bx-card flex flex-col justify-between p-5">
              <div>
                <div className="rounded-xl border border-[#DDE8DF] bg-[#EEF5EF] p-3.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#18261E]">
                    <span className="inline-flex items-center gap-1 text-[#2E7D4F]">
                      <Smartphone className="h-3.5 w-3.5" />
                      Web App Theo Dõi
                    </span>
                    <span className="tabular-nums text-[#2E7D4F]">Ngày 4/30</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                    <div className="h-full w-3/4 rounded-full bg-[#2E7D4F]" />
                  </div>
                  <div className="mt-2.5 space-y-1.5 text-[11px]">
                    {['Đã ăn bữa sáng (390 kcal)', 'Đã mang hộp bữa trưa', 'Uống đủ 2L nước lọc'].map(
                      (task) => (
                        <div key={task} className="flex items-center gap-1.5 text-[#314438]">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2E7D4F] text-white">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{task}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-base font-extrabold text-[#18261E]">
                  3. Web App theo dõi tiến độ
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">
                  Tick tiến độ từng bữa, lưu nhật ký cân nặng và checklist đi chợ gọn nhẹ ngay trên điện thoại (không cần tải app nặng máy).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 14.5. KHỐI NEO GIÁ & SO SÁNH CHI PHÍ THÔNG MINH ==================== */}
      <section className="bg-[#EEF5EF] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
              So sánh 1 lần đầu tư rõ ràng với chi phí ăn uống mỗi tháng
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Chi phí nhỏ hơn vài ly trà sữa — nhưng đổi lại là thói quen ăn uống lành mạnh và vóc dáng nhẹ nhàng lâu dài.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#F0D2CE] bg-white p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#C44535]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF0EE]">
                  <X className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-extrabold">
                  Cách cũ tốn kém &amp; dễ tăng cân lại
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#314438]">
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D4A]" />
                  <span>
                    <strong>Trà giảm cân / thuốc không rõ nguồn gốc:</strong> 600.000đ – 2.000.000đ/tháng, dễ mất nước, mệt tim và bật cân ngay khi ngưng.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D4A]" />
                  <span>
                    <strong>Ăn vặt &amp; trà sữa buổi chiều:</strong> ~50.000đ/ly × 15 ngày ={' '}
                    <strong className="tabular-nums">750.000đ/tháng</strong> (nạp thêm hàng nghìn calo rỗng).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D4A]" />
                  <span>
                    <strong>Tự mò mẫm nhịn ăn sai cách:</strong> Tốn thời gian, hoa mắt khi học/làm, ăn ức gà luộc 3 hôm là bỏ cuộc.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#2E7D4F] bg-[#F5FBF7] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#2E7D4F]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2E7D4F] text-white">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-extrabold">
                  Lộ trình {siteConfig.brandName}
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#18261E]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                  <span>
                    <strong>Gói trải nghiệm 10 ngày — 149.000đ:</strong> Chỉ bằng ~3 ly trà sữa để làm quen nếp ăn sạch &amp; cảm nhận cơ thể nhẹ hẳn.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                  <span>
                    <strong>Gói toàn diện 30 ngày — 399.000đ:</strong> Chỉ{' '}
                    <strong className="text-[#2E7D4F] tabular-nums">~13.300đ / ngày</strong> cho trọn bộ PDF 30 ngày + Ebook ăn ngoài + danh sách đi chợ 4 tuần + Web theo dõi.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                  <span>
                    <strong>An toàn 100% từ thực phẩm tự nhiên:</strong> Dùng được nhiều lần, tiết kiệm tiền chợ và bảo vệ sức khỏe lâu dài.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 14.6. BẢNG GIÁ 2 GÓI CHỐT ĐƠN ZALO ==================== */}
      <section id="bang-gia" className="scroll-mt-20 bg-[#FAF8F4] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
              <CalendarDays className="h-3.5 w-3.5" />
              Chọn lộ trình phù hợp với bạn
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
              Bảng giá Thực đơn Eat Clean món Việt
            </h2>
            <p className="mt-2 text-sm text-[#52645A]">
              Chốt đơn &amp; nhận file trực tiếp qua Zalo cá nhân — tin nhắn đã tự điền sẵn hồ sơ của bạn.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 md:items-stretch">
            {(() => {
              const pkg10 = siteConfig.packages['10-ngay'];
              return (
                <div className="bx-card flex flex-col justify-between p-6">
                  <div>
                    <span className="inline-block rounded-full bg-[#EEF5EF] px-3 py-1 text-xs font-bold text-[#314438]">
                      Trải nghiệm khởi động
                    </span>
                    <h3 className="mt-3 font-display text-xl font-extrabold text-[#18261E]">
                      {pkg10.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">{pkg10.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-2 border-y border-[#EAF1EC] py-4">
                      <span className="font-display text-3xl font-extrabold text-[#18261E] tabular-nums">
                        {formatVnd(pkg10.price)}
                      </span>
                      <span className="text-xs font-medium text-[#52645A]">/ trọn gói 10 ngày</span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-[#2E7D4F]">
                      {pkg10.pricePerDayText}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm text-[#314438]">
                      {pkg10.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D4F]" />
                          <span className="text-xs leading-relaxed sm:text-sm">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openZaloModal('10-ngay')}
                    className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#2E7D4F] bg-white px-5 py-3 text-sm font-bold text-[#2E7D4F] transition-colors hover:bg-[#2E7D4F] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{pkg10.ctaLabel}</span>
                  </button>
                </div>
              );
            })()}

            {(() => {
              const pkg30 = siteConfig.packages['30-ngay'];
              return (
                <div className="relative flex flex-col justify-between rounded-2xl border-2 border-[#2E7D4F] bg-white p-6 shadow-xl shadow-[#2E7D4F]/10">
                  {pkg30.badge && (
                    <span className="absolute -top-3.5 right-5 rounded-full bg-[#E85D4A] px-3.5 py-1 text-xs font-extrabold text-white shadow-sm">
                      {pkg30.badge}
                    </span>
                  )}

                  <div>
                    <span className="inline-block rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-bold text-[#2E7D4F]">
                      Lộ trình đầy đủ 4 tuần
                    </span>
                    <h3 className="mt-3 font-display text-xl font-extrabold text-[#18261E]">
                      {pkg30.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">{pkg30.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-2 border-y border-[#EAF1EC] py-4">
                      <span className="font-display text-3xl font-extrabold text-[#2E7D4F] tabular-nums sm:text-4xl">
                        {formatVnd(pkg30.price)}
                      </span>
                      <span className="text-xs font-medium text-[#52645A]">/ trọn gói 30 ngày</span>
                    </div>
                    <p className="mt-2 text-xs font-bold text-[#E85D4A]">{pkg30.pricePerDayText}</p>

                    <ul className="mt-4 space-y-2.5 text-sm text-[#18261E]">
                      {pkg30.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2E7D4F] text-white">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span className="text-xs leading-relaxed sm:text-sm">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openZaloModal('30-ngay')}
                    className="mt-6 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-[#2E7D4F]/20 transition-colors hover:bg-[#23633E] sm:text-base"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{pkg30.ctaLabel}</span>
                  </button>
                </div>
              );
            })()}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl border border-[#CBE0D1] bg-[#EEF5EF] px-4 py-3.5 text-center text-xs font-semibold text-[#18261E] sm:text-sm">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#2E7D4F]" />
            <span>
              Muốn thử Gói 10 ngày trước? Sau đó nâng cấp lên Gói 30 ngày chỉ cần bù đúng{' '}
              <strong className="text-[#2E7D4F] tabular-nums">
                {formatVnd(siteConfig.upgradeDiff)}
              </strong>
              !
            </span>
          </div>
        </div>
      </section>

      {/* ==================== REVIEW HỌC VIÊN VIỆT NAM ==================== */}
      <section className="bg-[#EEF5EF] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-center font-display text-2xl font-extrabold text-[#18261E]">
            Cảm nhận thực tế từ sinh viên &amp; dân văn phòng
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {studentReviews.map((review) => (
              <div key={review.name} className="bx-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex gap-0.5 text-[#E8A317]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="mt-2 inline-block rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D4F]">
                    {review.result}
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-[#314438] sm:text-sm">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-4 border-t border-[#EAF1EC] pt-3">
                  <p className="text-xs font-bold text-[#18261E]">{review.name}</p>
                  <p className="text-[11px] text-[#52645A]">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 14.7. FAQ ACCORDION + MIỄN TRỪ TRÁCH NHIỆM ==================== */}
      <section className="bg-[#FAF8F4] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-display text-2xl font-extrabold text-[#18261E] sm:text-3xl">
            Câu hỏi thường gặp
          </h2>

          <div className="mt-6 space-y-2.5">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="bx-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
                  >
                    <span className="text-sm font-bold text-[#18261E] sm:text-[15px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={[
                        'h-4 w-4 shrink-0 text-[#2E7D4F] transition-transform duration-200',
                        isOpen ? 'rotate-180' : '',
                      ].join(' ')}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EAF1EC] bg-[#FAF8F4]/70 px-4 py-3.5 text-xs leading-relaxed text-[#314438] sm:px-5 sm:text-sm">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[#DDE8DF] bg-white p-4 sm:p-5">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#52645A]" />
              <div className="text-xs leading-relaxed text-[#52645A]">
                <strong className="text-[#18261E]">Miễn trừ trách nhiệm dinh dưỡng:</strong> Các chỉ số BMI, BMR, TDEE, dự báo cân nặng và thực đơn của {siteConfig.brandName} mang tính chất tham khảo dinh dưỡng lành mạnh dành cho người trưởng thành khỏe mạnh. Kết quả thay đổi vóc dáng phụ thuộc vào cơ địa và mức độ tuân thủ của mỗi người. Phụ nữ mang thai, đang cho con bú, thanh thiếu niên đang tuổi phát triển mạnh hoặc người có bệnh lý nền (tiểu đường, tim mạch, thận, rối loạn ăn uống…) vui lòng tham khảo ý kiến bác sĩ hoặc chuyên gia y tế trước khi áp dụng chế độ ăn thâm hụt calo.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

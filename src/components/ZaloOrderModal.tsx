import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  QrCode,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cookingConditionOptions } from '../data/quizData';
import { formatVnd, siteConfig, type PackageId } from '../data/siteConfig';
import { buildZaloOrderMessage } from '../utils/nutrition';

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ZaloOrderModal() {
  const {
    zaloModalOpen,
    closeZaloModal,
    selectedPackage,
    setSelectedPackage,
    quizProfile,
    hasCompletedQuiz,
    nutritionSummary,
  } = useApp();

  const [toastText, setToastText] = useState<string | null>(null);
  const [phoneCopied, setPhoneCopied] = useState(false);

  useEffect(() => {
    if (!zaloModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeZaloModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zaloModalOpen, closeZaloModal]);

  const cookingLabel = useMemo(() => {
    return cookingConditionOptions.find((c) => c.id === quizProfile.cookingCondition)?.label;
  }, [quizProfile.cookingCondition]);

  const packageDetails = useMemo(() => {
    if (selectedPackage === '10-ngay') {
      const pkg = siteConfig.packages['10-ngay'];
      return {
        label: pkg.shortName,
        priceText: formatVnd(pkg.price),
      };
    }
    if (selectedPackage === '30-ngay') {
      const pkg = siteConfig.packages['30-ngay'];
      return {
        label: pkg.shortName,
        priceText: formatVnd(pkg.price),
      };
    }
    return {
      label: 'tư vấn chọn gói Thực đơn 10 ngày / 30 ngày',
      priceText: undefined,
    };
  }, [selectedPackage]);

  const composedMessage = useMemo(
    () =>
      buildZaloOrderMessage({
        brandName: siteConfig.brandName,
        packageLabel: packageDetails.label,
        packagePriceText: packageDetails.priceText,
        profile: hasCompletedQuiz ? quizProfile : null,
        summary: hasCompletedQuiz ? nutritionSummary : null,
        cookingLabel,
      }),
    [packageDetails, hasCompletedQuiz, quizProfile, nutritionSummary, cookingLabel]
  );

  if (!zaloModalOpen) return null;

  const showToast = (msg: string) => {
    setToastText(msg);
    window.setTimeout(() => {
      setToastText((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const handleCopyAndOpenZalo = async () => {
    const copied = await copyTextSafe(composedMessage);
    showToast(
      copied
        ? 'Đã sao chép hồ sơ! Dán vào ô chat Zalo để gửi ngay.'
        : 'Mở Zalo thành công — bạn có thể sao chép đoạn tin nhắn phía trên để gửi.'
    );
    window.open(siteConfig.zaloUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOnly = async () => {
    const copied = await copyTextSafe(composedMessage);
    showToast(
      copied ? 'Đã sao chép tin nhắn đăng ký!' : 'Trình duyệt chặn tự động sao chép, vui lòng bôi đen để copy.'
    );
  };

  const handleCopyPhone = async () => {
    const copied = await copyTextSafe(siteConfig.zaloPhoneRaw);
    if (copied) {
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2200);
    }
  };

  const pkgButtons: { id: PackageId; title: string; sub: string; popular?: boolean }[] = [
    {
      id: '10-ngay',
      title: 'Gói 10 ngày',
      sub: formatVnd(siteConfig.packages['10-ngay'].price),
    },
    {
      id: '30-ngay',
      title: 'Gói 30 ngày',
      sub: formatVnd(siteConfig.packages['30-ngay'].price),
      popular: true,
    },
    {
      id: 'tu-van',
      title: 'Tư vấn thêm',
      sub: 'Hỏi trước khi mua',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#18261E]/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="zalo-modal-title"
      onClick={closeZaloModal}
    >
      <div
        className="animate-fade-up max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-2.5 py-1 text-xs font-semibold text-[#2E7D4F]">
              <MessageCircle className="h-3.5 w-3.5" />
              Nhận thực đơn trực tiếp qua Zalo
            </span>
            <h2
              id="zalo-modal-title"
              className="mt-2 font-display text-lg font-extrabold text-[#18261E] sm:text-xl"
            >
              Gửi hồ sơ &amp; đăng ký cùng {siteConfig.brandShort}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeZaloModal}
            aria-label="Đóng cửa sổ Zalo"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDE8DF] text-[#52645A] hover:bg-[#EEF5EF] hover:text-[#18261E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Package quick switcher */}
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#52645A]">
            1. Chọn nhu cầu của bạn
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {pkgButtons.map((btn) => {
              const active = selectedPackage === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSelectedPackage(btn.id)}
                  className={[
                    'relative flex flex-col items-start rounded-2xl border p-2.5 text-left transition-all',
                    active
                      ? 'border-[#2E7D4F] bg-[#E3F1E8]/60 ring-2 ring-[#2E7D4F]/20'
                      : 'border-[#DDE8DF] bg-white hover:border-[#2E7D4F]/50',
                  ].join(' ')}
                >
                  {btn.popular && (
                    <span className="mb-1 inline-block rounded-full bg-[#E85D4A] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      Phổ biến
                    </span>
                  )}
                  <span className="text-xs font-bold text-[#18261E] sm:text-sm">{btn.title}</span>
                  <span className="mt-0.5 text-[11px] font-semibold text-[#2E7D4F] tabular-nums">
                    {btn.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pre-composed message preview */}
        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#52645A]">
              2. Tin nhắn đã soạn sẵn cho bạn
            </p>
            <button
              type="button"
              onClick={handleCopyOnly}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E7D4F] hover:underline"
            >
              <Copy className="h-3.5 w-3.5" />
              Sao chép riêng
            </button>
          </div>
          <div className="mt-2 rounded-2xl border border-[#DDE8DF] bg-[#FAF8F4] p-3.5 text-sm leading-relaxed text-[#18261E]">
            {composedMessage}
          </div>
          {!hasCompletedQuiz && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#52645A]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#2E7D4F]" />
              Mẹo: Làm khảo sát 60 giây trước để tin nhắn tự điền sẵn tên, tuổi, BMI, TDEE, cách chế biến và sở thích món ăn của bạn.
            </p>
          )}
        </div>

        {/* Toast feedback */}
        {toastText && (
          <div
            role="status"
            className="mt-3 flex items-center gap-2 rounded-xl bg-[#18261E] px-3.5 py-2.5 text-xs font-medium text-white"
          >
            <Check className="h-4 w-4 shrink-0 text-[#6EE7A8]" />
            <span>{toastText}</span>
          </div>
        )}

        {/* Primary 1-tap CTA */}
        <button
          type="button"
          onClick={handleCopyAndOpenZalo}
          className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E] sm:text-base"
        >
          <Copy className="h-4 w-4 shrink-0" />
          <span>Sao chép tin nhắn &amp; Mở Zalo</span>
          <ExternalLink className="h-4 w-4 shrink-0" />
        </button>

        {/* Desktop fallback: Zalo phone + QR */}
        <div className="mt-5 rounded-2xl border border-[#DDE8DF] bg-[#EEF5EF]/60 p-3.5">
          <p className="text-xs font-semibold text-[#314438]">
            Đang xem trên máy tính? Kết nối nhanh qua SĐT hoặc mã QR Zalo:
          </p>
          <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:items-stretch">
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-[#DDE8DF] bg-white p-3 w-full">
              <div>
                <span className="text-[11px] font-medium text-[#52645A]">Số Zalo cá nhân</span>
                <p className="mt-0.5 flex items-center gap-1.5 font-display text-base font-extrabold text-[#18261E] tabular-nums">
                  <Phone className="h-4 w-4 text-[#2E7D4F]" />
                  {siteConfig.zaloPhone}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DDE8DF] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#18261E] hover:border-[#2E7D4F] hover:text-[#2E7D4F]"
              >
                {phoneCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2E7D4F]" />
                    Đã sao chép SĐT
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Sao chép số Zalo
                  </>
                )}
              </button>
            </div>

            {/* QR slot */}
            <div className="flex w-full sm:w-36 shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-[#B7D0BE] bg-white p-3 text-center">
              {siteConfig.zaloQrImageUrl ? (
                <img
                  src={siteConfig.zaloQrImageUrl}
                  alt={`Mã QR Zalo ${siteConfig.brandName}`}
                  className="h-24 w-24 rounded-lg object-contain"
                />
              ) : (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF5EF] text-[#2E7D4F]">
                    <QrCode className="h-7 w-7" />
                  </div>
                  <span className="mt-1.5 text-[11px] font-semibold text-[#18261E]">
                    Khung QR Zalo
                  </span>
                  <span className="mt-0.5 text-[10px] leading-tight text-[#52645A]">
                    Gắn ảnh QR trong <code className="font-mono">siteConfig.ts</code>
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

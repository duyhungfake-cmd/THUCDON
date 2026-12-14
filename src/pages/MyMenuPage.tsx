import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  KeyRound,
  MessageCircle,
  ShoppingBasket,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { siteConfig } from '../data/siteConfig';

const upcomingFeatures = [
  {
    icon: KeyRound,
    title: 'Nhập mã kích hoạt Gói 10N / 30N',
    description:
      'Mở khóa toàn bộ lộ trình riêng bằng mã nhận trực tiếp qua Zalo sau khi đăng ký — không cần tạo tài khoản rườm rà.',
  },
  {
    icon: CheckSquare,
    title: 'Tick tiến độ từng bữa & nhật ký cân nặng',
    description:
      'Đánh dấu hoàn thành Sáng – Trưa – Phụ – Tối mỗi ngày và theo dõi biểu đồ cân nặng giảm đều theo tuần.',
  },
  {
    icon: ShoppingBasket,
    title: 'Danh sách đi chợ tự động theo tuần',
    description:
      'Gom sẵn nguyên liệu chợ Việt theo từng đợt 3–5 ngày để mua 1 lần gọn nhẹ, không dư thừa hay lãng phí.',
  },
  {
    icon: BookOpen,
    title: 'Đọc & tải trọn bộ Ebook PDF',
    description:
      'Truy cập nhanh Ebook Cẩm nang Eat Clean, bảng hoán đổi 40+ món Việt và bí kíp ăn ngoài mọi lúc trên điện thoại.',
  },
];

export function MyMenuPage() {
  const { openZaloModal } = useApp();

  return (
    <div className="min-h-[calc(100vh-61px)] bg-[#EEF5EF] pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="bx-card p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-3.5 py-1.5 text-xs font-bold text-[#2E7D4F]">
            <Sparkles className="h-3.5 w-3.5" />
            Sắp kích hoạt ở Giai đoạn 2
          </span>

          <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-[#18261E] sm:text-3xl">
            Cổng Bàn Giao Thực Đơn &amp; Theo Dõi Tiến Độ {siteConfig.brandShort}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#52645A] sm:text-base">
            Không gian riêng dành cho học viên đã đăng ký Gói 10 ngày và Gói 30 ngày đang được hoàn thiện. Hiện tại sau khi đăng ký qua Zalo, bạn vẫn nhận ngay trọn bộ File PDF Thực đơn sắc nét &amp; Ebook hướng dẫn để bắt đầu ngay hôm nay.
          </p>

          {/* 4 upcoming features */}
          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {upcomingFeatures.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#DDE8DF] bg-[#FAF8F4] p-4"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F1E8] text-[#2E7D4F]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-3 font-display text-sm font-extrabold text-[#18261E] sm:text-base">
                  {title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52645A]">{description}</p>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/"
              className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#2E7D4F] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#23633E]"
            >
              <span>Làm khảo sát 60 giây</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => openZaloModal('30-ngay')}
              className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-[#2E7D4F] bg-white px-5 py-3 text-sm font-bold text-[#2E7D4F] transition-colors hover:bg-[#E3F1E8]/60"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Nhắn Zalo nhận tư vấn</span>
            </button>
          </div>

          <div className="mt-5 text-center">
            <Link
              to="/ket-qua"
              className="text-xs font-semibold text-[#2E7D4F] hover:underline sm:text-sm"
            >
              Xem trước Thực đơn mẫu Ngày 1–2 &amp; Bảng giá →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

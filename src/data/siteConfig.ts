export type PackageId = '10-ngay' | '30-ngay' | 'tu-van';

export interface ProductPackage {
  id: '10-ngay' | '30-ngay';
  name: string;
  shortName: string;
  days: number;
  price: number;
  pricePerDayText: string;
  badge?: string;
  tagline: string;
  ctaLabel: string;
  highlight?: boolean;
  features: string[];
}

export const siteConfig = {
  brandName: 'Bếp Xanh EatClean',
  brandShort: 'Bếp Xanh',
  slogan: 'Ăn ngon món Việt — Nhẹ dáng không nhịn đói',
  zaloPhone: '0900 000 000',
  zaloPhoneRaw: '0900000000',
  zaloUrl: 'https://zalo.me/0900000000',
  fanpageUrl: 'https://facebook.com/bepxanheatclean',
  tiktokUrl: 'https://tiktok.com/@bepxanheatclean',
  // Thay bằng đường dẫn ảnh thật (ví dụ '/qr-zalo.png' đặt trong thư mục public/) khi đã có ảnh QR Zalo
  zaloQrImageUrl: '' as string,
  // Dán URL Web App Google Apps Script (ví dụ 'https://script.google.com/macros/s/.../exec') để tự động lưu dữ liệu Quiz về Google Sheet
  googleSheetWebhookUrl: '' as string,
  upgradeDiff: 250000,
  packages: {
    '10-ngay': {
      id: '10-ngay',
      name: 'Gói Khởi Động — 10 Ngày',
      shortName: 'Gói 10 ngày',
      days: 10,
      price: 149000,
      pricePerDayText: '~14.900đ / ngày (bằng 3 ly trà sữa)',
      tagline: 'Phù hợp trải nghiệm, tập làm quen nhịp ăn Eat Clean món Việt gọn nhẹ.',
      ctaLabel: 'Đăng ký Gói 10 ngày qua Zalo',
      highlight: false,
      features: [
        'File PDF Thực đơn 10 ngày món Việt sắc nét (in được hoặc xem điện thoại)',
        'Định lượng sẵn theo chén, muỗng, lòng bàn tay — không cần cân tiểu ly phức tạp',
        'Danh sách đi chợ chia sẵn theo đợt, tối ưu ngân sách 45k–65k/ngày',
        'Quyền mở khóa Web App theo dõi tiến độ 10 ngày (khi kích hoạt)',
        'Hỗ trợ nâng cấp lên Gói 30 ngày bất kỳ lúc nào — chỉ cần bù đúng 250.000đ',
      ],
    },
    '30-ngay': {
      id: '30-ngay',
      name: 'Gói Toàn Diện — 30 Ngày',
      shortName: 'Gói 30 ngày',
      days: 30,
      price: 399000,
      pricePerDayText: 'Chỉ ~13.300đ / ngày cho trọn lộ trình',
      badge: 'Khuyên dùng & Tiết kiệm nhất',
      tagline: 'Đủ 4 tuần biến tấu đa dạng không ngán, kèm trọn bộ Ebook & bí kíp ăn ngoài.',
      ctaLabel: 'Đăng ký Gói 30 ngày qua Zalo',
      highlight: true,
      features: [
        'Trọn bộ PDF Thực đơn 30 ngày món Việt đa dạng, ăn no không lặp lại nhàm chán',
        'Tặng kèm Ebook Cẩm nang Eat Clean & Bí kíp đi tiệc, ăn ngoài (cheat thông minh)',
        'Bảng hoán đổi 40+ món Việt khi dị ứng, ăn trọ hoặc hết nguyên liệu ở chợ',
        'Danh sách đi chợ chi tiết trọn 4 tuần & mẹo sơ chế 15 phút mang hộp đi học/làm',
        'Quyền mở khóa Web App theo dõi đủ 30 ngày + nhật ký cân nặng',
      ],
    },
  } satisfies Record<'10-ngay' | '30-ngay', ProductPackage>,
};

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

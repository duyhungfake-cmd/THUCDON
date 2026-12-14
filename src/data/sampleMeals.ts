export interface SampleMealItem {
  slot: 'Bữa Sáng' | 'Bữa Trưa' | 'Bữa Phụ Chiều' | 'Bữa Tối';
  timeHint: string;
  title: string;
  portion?: string;
  ingredients: string[];
  kcal: number;
  protein: number;
  carb: number;
  fat: number;
  prepMinutes: number;
  prepLabel?: string;
  tip: string;
}

export interface SampleDayPlan {
  day: number;
  label: string;
  theme: string;
  estimatedCost: string;
  totalPrepHint: string;
  meals: SampleMealItem[];
}

export const sampleMealDays: SampleDayPlan[] = [
  {
    day: 1,
    label: 'Ngày 1 (1500 kcal)',
    theme: 'THỰC ĐƠN GIẢM CÂN 1500 KCAL/NGÀY',
    estimatedCost: '~55.000đ / ngày',
    totalPrepHint: 'Nấu gọn ~15 phút/bữa chính',
    meals: [
      {
        slot: 'Bữa Sáng',
        timeHint: '07:00 – 08:00',
        title: 'Bánh mì nguyên cám ốp la trứng + Sữa tươi không đường',
        ingredients: [
          '2 lát bánh mì nguyên cám (60g): 160 kcal',
          '2 quả trứng gà: 140 kcal',
          '1/2 thìa cà phê dầu ăn (2,5ml): 23 kcal',
          '110ml sữa tươi không đường: 67 kcal',
        ],
        kcal: 390,
        protein: 22,
        carb: 34,
        fat: 18,
        prepMinutes: 7,
        tip: 'Bận đi học/làm có thể thay bánh mì bằng 1 củ khoai lang luộc vừa (100–120g) + 2 trứng luộc sẵn. Sữa có thể mang theo uống cùng.',
      },
      {
        slot: 'Bữa Trưa',
        timeHint: '12:00 – 13:00',
        title: 'Cơm gạo lứt + Thịt nạc thăn heo + Rau luộc xanh',
        ingredients: [
          '120g cơm gạo lứt (cơm chín): 180 kcal',
          '200g thịt nạc thăn heo: 300 kcal',
          '300g rau luộc (cải xanh, bông cải): 60 kcal',
        ],
        kcal: 540,
        protein: 49,
        carb: 48,
        fat: 16,
        prepMinutes: 15,
        tip: 'Ướp thịt với 1 thìa nước mắm nhạt, sả băm và tiêu trước 10 phút. Có thể chia thịt thành 2 phần nhỏ để chế biến nhanh, mang cơm đi học hoặc đi làm.',
      },
      {
        slot: 'Bữa Phụ Chiều',
        timeHint: '15:30 – 16:00',
        title: 'Sữa chua không đường + Ổi tươi bỏ hạt',
        ingredients: ['100g sữa chua không đường: 60 kcal', '150g ổi bỏ hạt: 90 kcal'],
        kcal: 150,
        protein: 6,
        carb: 30,
        fat: 1,
        prepMinutes: 2,
        prepLabel: 'Chuẩn bị ~2 phút',
        tip: 'Chia ổi thành hộp nhỏ từ sáng, bảo quản lạnh. Ăn đúng khung 15h30 giúp hạn chế cơn thèm trà sữa và bánh tráng buổi chiều.',
      },
      {
        slot: 'Bữa Tối',
        timeHint: '18:30 – 19:30',
        title: 'Canh bí xanh nấu tôm + Đậu phụ trắng áp chảo + Cơm trắng',
        ingredients: [
          '1 tô canh bí xanh với 100g tôm bóc vỏ: 130 kcal (90 kcal tôm + 40 kcal bí xanh)',
          '200g đậu phụ trắng: 117 kcal',
          '80g cơm trắng (1/2 chén): 120 kcal',
          '5ml dầu ăn dùng áp chảo đậu phụ: 45 kcal',
        ],
        kcal: 412,
        protein: 40,
        carb: 34,
        fat: 16,
        prepMinutes: 15,
        tip: 'Nếu dị ứng tôm, thay bằng 100g thịt nạc thăn băm nấu canh bí xanh. Có thể dùng nồi chiên không dầu để chế biến đậu phụ, không cần thêm dầu.',
      },
    ],
  },
  {
    day: 2,
    label: 'Ngày 2 (Đổi vị)',
    theme: 'Đổi vị món nước thanh mát — Hợp cả bếp nồi cơm điện ở trọ',
    estimatedCost: '~56.000đ / ngày',
    totalPrepHint: '15 phút/bữa — Không cầu kỳ gia vị',
    meals: [
      {
        slot: 'Bữa Sáng',
        timeHint: '07:00 – 08:00',
        title: 'Yến mạch nấu trứng & thịt nạc băm (kiểu cháo mặn Việt Nam)',
        ingredients: [
          '45g yến mạch cán dẹt: 170 kcal',
          '1 quả trứng gà: 70 kcal',
          '50g thịt nạc thăn băm + hành ngò, tiêu xay: 90 kcal',
        ],
        kcal: 330,
        protein: 23,
        carb: 34,
        fat: 11,
        prepMinutes: 8,
        tip: 'Dành cho ai không hợp yến mạch ngọt: nấu mặn như cháo sườn rất dễ ăn, ấm bụng buổi sáng.',
      },
      {
        slot: 'Bữa Trưa',
        timeHint: '12:00 – 13:00',
        title: 'Bún gạo lứt trộn thịt heo nạc áp chảo + rau sống mắm tỏi ớt',
        ingredients: [
          '120g bún gạo lứt đã trụng: 155 kcal',
          '120g thịt nạc vai áp chảo ít dầu: 245 kcal',
          'Xà lách, giá đỗ, dưa leo + 1 thìa mắm chua ngọt ít đường: 60 kcal',
        ],
        kcal: 460,
        protein: 36,
        carb: 49,
        fat: 12,
        prepMinutes: 15,
        tip: 'Để nước mắm vào hũ nhỏ riêng khi mang đi làm, lúc ăn mới rưới để rau giữ nguyên độ giòn.',
      },
      {
        slot: 'Bữa Phụ Chiều',
        timeHint: '15:30 – 16:00',
        title: 'Sữa đậu nành không đường + Hạnh nhân / đậu phộng rang mộc',
        ingredients: [
          '200ml sữa đậu nành không đường: 78 kcal',
          '15g hạnh nhân hoặc đậu phộng rang không muối: 87 kcal',
        ],
        kcal: 165,
        protein: 10,
        carb: 11,
        fat: 9,
        prepMinutes: 1,
        prepLabel: 'Chuẩn bị ~1 phút',
        tip: 'Đủ chất béo tốt và đạm thực vật giúp đầu óc tỉnh táo làm việc tới giờ tan tầm.',
      },
      {
        slot: 'Bữa Tối',
        timeHint: '18:30 – 19:30',
        title: 'Cá basa (hoặc cá nục) hấp gừng hành + Rau muống luộc + Cơm gạo lứt',
        ingredients: [
          '130g phi lê cá basa hấp xì dầu gừng: 185 kcal',
          '1 đĩa rau muống luộc chấm mắm tỏi: 40 kcal',
          '120g cơm gạo lứt chín: 180 kcal',
        ],
        kcal: 405,
        protein: 34,
        carb: 35,
        fat: 13,
        prepMinutes: 15,
        tip: 'Có thể đặt xửng hấp cá ngay phía trên nồi cơm điện cùng lúc nấu cơm — tiết kiệm tối đa thời gian ở trọ.',
      },
    ],
  },
];

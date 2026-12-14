export type Gender = 'nu' | 'nam';

export type AgeGroupId = '16-22' | '23-30' | '31-40' | '40+';

export type ActivityLevelId = 'sedentary' | 'light' | 'moderate' | 'active';

export type BefrescoActivityId = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  badge?: string;
  multiplier?: number;
  representativeAge?: number;
}

export interface FoodPreferenceGroup {
  key: 'proteins' | 'dairy' | 'carbs' | 'fats';
  title: string;
  prompt: string;
  exclusiveOptionId?: string;
  options: { id: string; label: string; description?: string }[];
}

export interface QuizReview {
  name: string;
  role: string;
  result: string;
  quote: string;
}

export const ageGroupOptions: QuizOption[] = [
  {
    id: '16-22',
    label: '16 – 22 tuổi (Học sinh – Sinh viên)',
    description: 'Ưu tiên món rẻ, dễ làm ở trọ, tiết kiệm thời gian đi học',
    representativeAge: 20,
  },
  {
    id: '23-30',
    label: '23 – 30 tuổi (Dân văn phòng trẻ)',
    description: 'Ngồi máy tính nhiều, cần mang hộp gọn hoặc linh hoạt khi ăn ngoài',
    representativeAge: 25,
  },
  {
    id: '31-40',
    label: '31 – 40 tuổi (Văn phòng / Gia đình)',
    description: 'Cần thực đơn hài hòa với mâm cơm gia đình, bền sức đi làm',
    representativeAge: 34,
  },
  {
    id: '40+',
    label: 'Trên 40 tuổi',
    description: 'Ưu tiên giảm mỡ êm ái, nhẹ bụng, bảo vệ sức khỏe lâu dài',
    representativeAge: 43,
  },
];

export const goalOptions: QuizOption[] = [
  {
    id: 'thuc-don-giu-dang',
    label: 'Bụng phẳng, eo thon, tự tin mặc đẹp trong những dịp đặc biệt - Thực đơn giữ dáng',
    description:
      'Tạm biệt ngấn mỡ bụng, tự tin diện váy body, quần jeans trong dịp Tết, kỷ yếu, du lịch hay những buổi hẹn hò.',
  },
  {
    id: 'thuc-don-can-bang',
    label: 'Giảm cân không nhịn đói, không bỏ cơm - Thực đơn cân bằng đủ nhóm chất',
    description:
      'Ăn đủ 3–4 bữa chính và bữa phụ, vẫn được thưởng thức cơm ngon, ăn uống đủ chất mà không phải ép bản thân nhịn đói.',
  },
  {
    id: 'thuc-don-sau-sinh',
    label: 'Lấy lại vóc dáng sau sinh hoặc sau thời gian tăng cân - Thực đơn dinh dưỡng sau sinh',
    description:
      'Cải thiện vóc dáng, đảm bảo dinh dưỡng, dễ áp dụng tại nhà và phù hợp với quỹ thời gian hạn chế.',
  },
  {
    id: 'thuc-don-theo-lo-trinh',
    label: 'Giảm cân bền vững, không lo tăng cân trở lại - Thực đơn giảm cân theo lộ trình',
    description:
      'Không ăn kiêng cực đoan, không ép cân cấp tốc, từng bước xây dựng thói quen ăn uống lành mạnh để duy trì vóc dáng lâu dài.',
  },
  {
    id: 'thuc-don-ban-ron',
    label: 'Ăn healthy tiện lợi, không mất thời gian - Thực đơn healthy cho người bận rộn',
    description:
      'Có sẵn thực đơn từng ngày, định lượng rõ ràng, dễ nấu, dễ chuẩn bị và thuận tiện mang đi học, đi làm.',
  },
  {
    id: 'thuc-don-tiet-kiem-sv',
    label:
      'Giảm cân tiết kiệm, ăn ngon không tốn kém - Thực đơn healthy tiết kiệm cho học sinh, sinh viên',
    description:
      'Nguyên liệu bình dân, món ăn đa dạng, hợp khẩu vị người Việt, dễ mua tại chợ và siêu thị với chi phí hợp lý.',
  },
];

export const activityOptions: QuizOption[] = [
  {
    id: 'sedentary',
    label: 'Ngồi học / văn phòng cả ngày',
    description: 'Ít đi lại, chủ yếu ngồi bàn học hoặc máy tính',
    multiplier: 1.2,
  },
  {
    id: 'light',
    label: 'Đi lại nhẹ hoặc tập 1–2 buổi / tuần',
    description: 'Đi bộ quanh trường/công ty, thỉnh thoảng vận động nhẹ',
    multiplier: 1.375,
  },
  {
    id: 'moderate',
    label: 'Tập luyện đều 3–4 buổi / tuần',
    description: 'Gym, cầu lông, chạy bộ, cardio tại nhà hoặc yoga',
    multiplier: 1.55,
  },
  {
    id: 'active',
    label: 'Vận động nhiều 5+ buổi / tuần',
    description: 'Tập cường độ khá đều đặn hoặc công việc di chuyển liên tục',
    multiplier: 1.725,
  },
];

export const befrescoActivityLevels: {
  id: BefrescoActivityId;
  label: string;
  description: string;
  multiplier: number;
}[] = [
  {
    id: 'sedentary',
    label: 'Vận động ít',
    description: 'Vận động cơ bản',
    multiplier: 1.2,
  },
  {
    id: 'light',
    label: 'Vận động nhẹ',
    description: 'Tập luyện 1–3 buổi/tuần',
    multiplier: 1.375,
  },
  {
    id: 'moderate',
    label: 'Vận động vừa',
    description: 'Tập luyện 4–5 buổi/tuần',
    multiplier: 1.55,
  },
  {
    id: 'active',
    label: 'Vận động nhiều',
    description: 'Tập luyện 6–7 buổi/tuần',
    multiplier: 1.725,
  },
  {
    id: 'very-active',
    label: 'Vận động cực nhiều',
    description: 'Cấp độ vận động viên',
    multiplier: 1.9,
  },
];

export const painPointOptions: QuizOption[] = [
  {
    id: 'thieu-thoi-gian',
    label: 'Không có thời gian nấu nướng cầu kỳ',
    description: 'Sáng vội đi học/đi làm, tối về chỉ muốn nấu nhanh 15 phút',
  },
  {
    id: 'them-tra-sua',
    label: 'Hay thèm trà sữa, bánh ngọt buổi chiều',
    description: 'Tầm 15h–16h dễ đói miệng và order đồ uống có đường',
  },
  {
    id: 'com-bui-dau-mo',
    label: 'Phải ăn cơm bụi ngoài hàng nhiều dầu mỡ',
    description: 'Khó ước lượng calo, ăn xong hay bị nặng bụng, buồn ngủ',
  },
  {
    id: 'an-kieng-khat-khe',
    label: 'Từng thử ăn kiêng nhưng quá ngán nên bỏ cuộc',
    description: 'Chỉ ăn ức gà luộc + khoai lang vài hôm là chán nản',
  },
  {
    id: 'chung-can-tang-lai',
    label: 'Hay chững cân hoặc tăng cân lại sau khi ngưng',
    description: 'Cân xuống nhanh lúc nhịn nhưng ăn bình thường là bật lại',
  },
];

export const cookingConditionOptions: QuizOption[] = [
  {
    id: 'noi-com-dien',
    label: 'Chỉ có nồi cơm điện / bếp mini ở trọ',
    description: 'Cần món hấp, áp chảo ít dầu, nấu 1 nồi cực gọn',
  },
  {
    id: 'nau-nhanh-15p',
    label: 'Nấu nhanh 15–20 phút mỗi bữa',
    description: 'Có bếp cơ bản, ưu tiên công thức ít bước, dễ rửa bát',
  },
  {
    id: 'meal-prep',
    label: 'Nấu sẵn buổi tối đóng hộp mang đi học / đi làm',
    description: 'Ướp sẵn nguyên liệu, trưa hâm lại vẫn ngon không bị khô',
  },
  {
    id: 'an-com-nha',
    label: 'Ăn cùng gia đình (chỉnh khẩu phần từ mâm cơm nhà)',
    description: 'Không muốn tách bếp riêng, chỉ cần biết gắp bao nhiêu cho đúng',
  },
];

export const cookingMethodOptions: QuizOption[] = [
  {
    id: 'hap-luoc',
    label: 'Hấp, luộc',
    description: 'Nhanh gọn, giữ vị tự nhiên, hạn chế tối đa dầu mỡ thừa',
  },
  {
    id: 'noi-chien-khong-dau',
    label: 'Dùng nồi chiên không dầu',
    description: 'Thơm giòn như nướng/áp chảo, rảnh tay không cần đứng canh bếp',
  },
  {
    id: 'xao-it-dau',
    label: 'Xào với 1 ít dầu',
    description: 'Đậm vị mâm cơm Việt, dễ ăn hơn khi kết hợp gia vị truyền thống',
  },
];

export const NO_DAIRY_OPTION_ID = 'khong-su-dung-sua';

export const foodPreferenceGroups: FoodPreferenceGroup[] = [
  {
    key: 'proteins',
    title: '1. Nhóm chất đạm (Protein)',
    prompt:
      'Bạn muốn sử dụng những nguồn đạm nào trong thực đơn? Có thể chọn nhiều nhóm. Trong mỗi nhóm, chỉ cần chọn 1 hoặc một vài loại thực phẩm mà bạn yêu thích.',
    options: [
      { id: 'thit-nac-heo', label: 'Thịt nạc heo', description: 'Vai heo, thăn heo, đùi heo' },
      {
        id: 'thit-ga-khong-da',
        label: 'Thịt gà không da',
        description: 'Ức gà, đùi gà, má đùi gà không da',
      },
      { id: 'thit-nac-bo', label: 'Thịt nạc bò', description: 'Bắp bò, thăn bò, vai bò' },
      {
        id: 'ca-nuoc-ngot',
        label: 'Cá nước ngọt',
        description: 'Cá trắm, diêu hồng, rô phi, cá bớp, cá lóc...',
      },
      {
        id: 'hai-san',
        label: 'Hải sản',
        description: 'Tôm, ngao, ốc... — Dị ứng hải sản không chọn',
      },
      {
        id: 'ca-beo-tot',
        label: 'Cá giàu chất béo tốt',
        description: 'Cá hồi, cá thu, cá basa, cá trích, cá mòi, cá cơm, cá nục...',
      },
      { id: 'trung-ga', label: 'Trứng gà' },
      { id: 'dau-phu', label: 'Đậu phụ' },
    ],
  },
  {
    key: 'dairy',
    title: '2. Nhóm sữa và chế phẩm từ sữa',
    prompt: 'Bạn có muốn sử dụng các thực phẩm sau trong thực đơn không?',
    exclusiveOptionId: NO_DAIRY_OPTION_ID,
    options: [
      { id: 'sua-tuoi-khong-duong', label: 'Sữa tươi không đường' },
      { id: 'sua-chua-khong-duong', label: 'Sữa chua không đường' },
      { id: 'sua-tuoi-it-duong', label: 'Sữa tươi ít đường' },
      { id: 'sua-chua-it-duong', label: 'Sữa chua ít đường' },
      { id: 'sua-hat-khong-duong', label: 'Sữa hạt không đường tự nấu hoặc mua' },
      { id: NO_DAIRY_OPTION_ID, label: 'Không sử dụng sữa và chế phẩm từ sữa' },
    ],
  },
  {
    key: 'carbs',
    title: '3. Nhóm tinh bột (Carbohydrate)',
    prompt: 'Bạn yêu thích những nguồn tinh bột nào? Có thể chọn nhiều đáp án.',
    options: [
      { id: 'com-trang', label: 'Cơm trắng' },
      { id: 'com-gao-lut', label: 'Cơm gạo lứt' },
      { id: 'khoai-lang', label: 'Khoai lang' },
      { id: 'ngo-ngot', label: 'Ngô ngọt' },
      { id: 'yen-mach', label: 'Yến mạch' },
      { id: 'sandwich-nguyen-cam', label: 'Sandwich nguyên cám (loại không hạt)' },
      { id: 'bun-pho-gao-lut', label: 'Bún, phở gạo lứt' },
    ],
  },
  {
    key: 'fats',
    title: '4. Nhóm chất béo tốt (Healthy Fats)',
    prompt: 'Bạn muốn bổ sung những nguồn chất béo tốt nào vào thực đơn?',
    options: [
      {
        id: 'cac-loai-hat',
        label: 'Các loại hạt',
        description:
          'Hạnh nhân, hạt điều, lạc, macca, chia, óc chó, dẻ cười, hướng dương... không muối',
      },
      { id: 'qua-bo', label: 'Quả bơ' },
      {
        id: 'dau-thuc-vat',
        label: 'Các loại dầu thực vật',
        description: 'Dầu đậu nành, oliu, dầu lạc, dầu hướng dương...',
      },
    ],
  },
];

export const occasionOptions: QuizOption[] = [
  {
    id: 'khoe-dep-ngay',
    label: 'Không cần dịp gì, muốn khỏe đẹp và nhẹ người ngay',
    description: 'Tạo thói quen ăn uống gọn gàng cho chính mình',
  },
  {
    id: 'du-lich-chup-anh',
    label: 'Chuẩn bị đi du lịch / chụp ảnh kỷ yếu, check-in',
    description: 'Lên hình tự tin, không phải né góc chụp',
  },
  {
    id: 'tiec-dam-cuoi',
    label: 'Sắp dự tiệc / Đám cưới / Họp lớp',
    description: 'Mặc đồ ôm dáng thoải mái hơn trong thời gian tới',
  },
  {
    id: 'mac-do-dep',
    label: 'Tự tin mặc đồ đẹp đi học / đi làm mỗi ngày',
    description: 'Cải thiện vóc dáng và tinh thần tỉnh táo suốt ca làm',
  },
];

export const studentReviews: QuizReview[] = [
  {
    name: 'Minh Anh',
    role: 'Nhân viên Marketing, 25 tuổi (TP.HCM)',
    result: 'Giảm 4,5 kg sau 30 ngày',
    quote:
      'Mình sợ nhất là ăn ức gà luộc nhạt nhẽo, nhưng thực đơn toàn món Việt như bún gạo lứt thịt băm, gà áp chảo lá chanh, cơm gạo lứt cá hồi áp chảo nên ăn no tới tối luôn.',
  },
  {
    name: 'Khánh Linh',
    role: 'Sinh viên năm 3, 21 tuổi (Hà Nội)',
    result: 'Giảm 4,1 kg trong 30 ngày — ~52k/ngày',
    quote:
      'Ở trọ chỉ có đúng cái nồi cơm điện với chảo chống dính nhỏ mà vẫn nấu theo thực đơn cực gọn. Có bảng đổi món nên hôm nào chợ hết cá mình đổi sang trứng, đậu phụ rất dễ.',
  },
  {
    name: 'Hoàng Nam',
    role: 'Kỹ sư phần mềm, 28 tuổi (Đà Nẵng)',
    result: 'Giảm 5 cm vòng bụng sau 1 tháng',
    quote:
      'Tối chuẩn bị đồ hộp 20 phút, trưa mang lên công ty hâm lại đỡ hẳn cảnh gọi cơm văn phòng nhiều dầu. Buổi chiều cũng hết buồn ngủ và bớt gọi trà sữa hẳn.',
  },
];

export const methodSolutions = [
  {
    title: 'Ăn no đủ chất, không cắt cơm cực đoan',
    pain: 'Giải quyết nỗi lo nhịn đói, hoa mắt, dễ bỏ cuộc giữa chừng',
    detail:
      'Vẫn giữ cơm trắng/gạo lứt, bún, phở, bánh mì nguyên cám đúng khẩu phần kết hợp đủ đạm & chất xơ để no lâu 4–5 tiếng.',
  },
  {
    title: '100% nguyên liệu chợ & siêu thị Việt Nam',
    pain: 'Không cần tìm đồ Tây đắt đỏ hay nguyên liệu khó mua',
    detail:
      'Ức gà, trứng, đậu phụ, cá nục/cá basa, rau muống, cải ngọt, bí xanh, chuối, ổi… ước tính chỉ 45.000đ – 65.000đ/ngày.',
  },
  {
    title: 'Nấu nhanh 15 phút — hợp cả bếp trọ lẫn mang hộp',
    pain: 'Không mất cả tiếng đứng bếp mỗi ngày',
    detail:
      'Công thức tối giản bước nêm nếm, ưu tiên hấp luộc, nồi chiên không dầu và sơ chế 1 lần cho cả bữa trưa hôm sau.',
  },
  {
    title: 'Bí kíp đi tiệc, ăn ngoài & xử lý cơn thèm vặt',
    pain: 'Không bị "vỡ kế hoạch" khi tụ tập bạn bè hay thèm trà sữa',
    detail:
      'Bí quyết lựa chọn món ăn khi đi ăn phở, bún, cơm văn phòng, dự tiệc và kiểm soát cơn thèm ăn mà không cần nhịn.',
  },
  {
    title: 'Định lượng bằng chén & lòng bàn tay trực quan',
    pain: 'Không cần ám ảnh cân từng gram rau hay tính toán rối não',
    detail:
      'Mỗi bữa đã quy đổi sẵn ra chén cơm, quả trứng, miếng thịt bằng lòng bàn tay để bạn áp dụng ngay từ bữa đầu tiên.',
  },
];

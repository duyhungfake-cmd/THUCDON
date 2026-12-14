export type FoodCategory =
  | 'tinh-bot'
  | 'dam'
  | 'rau-trai-cay'
  | 'an-ngoai'
  | 'do-uong-an-vat';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  unit: string;
  kcal: number;
  protein: number;
  carb: number;
  fat: number;
  note?: string;
}

export const foodCategories: { id: 'all' | FoodCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'tinh-bot', label: 'Tinh bột & Cơm' },
  { id: 'dam', label: 'Đạm (Thịt/Cá/Trứng/Đậu)' },
  { id: 'rau-trai-cay', label: 'Rau củ & Trái cây' },
  { id: 'an-ngoai', label: 'Món ăn ngoài' },
  { id: 'do-uong-an-vat', label: 'Đồ uống & Ăn vặt' },
];

export const foodsVn: FoodItem[] = [
  // ===== 1. TINH BỘT & CƠM (22 món) =====
  { id: 'com-trang-lung', name: 'Cơm trắng (chén lưng)', category: 'tinh-bot', unit: '1 chén lưng (~100g chín)', kcal: 130, protein: 2.7, carb: 28, fat: 0.3 },
  { id: 'com-trang-day', name: 'Cơm trắng (chén đầy)', category: 'tinh-bot', unit: '1 chén đầy (~150g chín)', kcal: 195, protein: 4, carb: 42, fat: 0.4 },
  { id: 'com-gao-lut', name: 'Cơm gạo lứt', category: 'tinh-bot', unit: '1 chén lưng (~120g chín)', kcal: 135, protein: 3.1, carb: 28, fat: 1.1 },
  { id: 'khoai-lang-luoc', name: 'Khoai lang luộc / hấp', category: 'tinh-bot', unit: '1 củ vừa (~150g)', kcal: 130, protein: 2.4, carb: 30, fat: 0.2 },
  { id: 'khoai-tay-luoc', name: 'Khoai tây luộc', category: 'tinh-bot', unit: '1 củ vừa (~150g)', kcal: 116, protein: 2.8, carb: 26, fat: 0.1 },
  { id: 'ngo-nep-luoc', name: 'Bắp (ngô) nếp luộc', category: 'tinh-bot', unit: '1 trái vừa (~180g hạt)', kcal: 175, protein: 5.5, carb: 38, fat: 1.8 },
  { id: 'ngo-ngot-luoc', name: 'Bắp (ngô) Mỹ luộc', category: 'tinh-bot', unit: '1 trái vừa (~150g hạt)', kcal: 145, protein: 4.8, carb: 31, fat: 1.9 },
  { id: 'yen-mach-can-det', name: 'Yến mạch cán dẹt (sống)', category: 'tinh-bot', unit: '40g (~4 thìa canh)', kcal: 152, protein: 5.4, carb: 27, fat: 2.8 },
  { id: 'banh-mi-nguyen-cam', name: 'Bánh mì nguyên cám sandwich', category: 'tinh-bot', unit: '2 lát (~60g)', kcal: 156, protein: 6.8, carb: 27, fat: 2.4 },
  { id: 'banh-mi-o-khong', name: 'Bánh mì ổ Việt Nam (không nhân)', category: 'tinh-bot', unit: '1 ổ vừa (~85g)', kcal: 230, protein: 7.5, carb: 46, fat: 1.5 },
  { id: 'bun-tuoi', name: 'Bún tươi', category: 'tinh-bot', unit: '1 chén vừa (~150g)', kcal: 165, protein: 2.5, carb: 37, fat: 0.3 },
  { id: 'bun-gao-lut', name: 'Bún gạo lứt (đã trụng)', category: 'tinh-bot', unit: '1 đĩa vừa (~130g)', kcal: 155, protein: 3.6, carb: 33, fat: 0.9 },
  { id: 'banh-pho-tuoi', name: 'Bánh phở tươi', category: 'tinh-bot', unit: '1 phần vừa (~150g)', kcal: 210, protein: 4.2, carb: 46, fat: 0.5 },
  { id: 'mien-dong', name: 'Miến dong (đã trụng)', category: 'tinh-bot', unit: '1 chén lớn (~150g)', kcal: 145, protein: 0.4, carb: 36, fat: 0.1 },
  { id: 'nui-luoc', name: 'Nui gạo / nui ống luộc', category: 'tinh-bot', unit: '1 chén (~140g chín)', kcal: 182, protein: 5.5, carb: 38, fat: 0.8 },
  { id: 'mi-goi-an-lien', name: 'Mì gói ăn liền (1 gói thường)', category: 'tinh-bot', unit: '1 gói (~75g)', kcal: 350, protein: 7.5, carb: 51, fat: 13 },
  { id: 'xoi-trang', name: 'Xôi trắng (không topping)', category: 'tinh-bot', unit: '1 gói nhỏ (~150g)', kcal: 280, protein: 5.2, carb: 62, fat: 0.6 },
  { id: 'xoi-dau-xanh', name: 'Xôi đậu xanh / xôi xéo nhỏ', category: 'tinh-bot', unit: '1 gói vừa (~200g)', kcal: 390, protein: 10, carb: 68, fat: 8.5 },
  { id: 'chao-trang', name: 'Cháo trắng loãng', category: 'tinh-bot', unit: '1 tô vừa (~300g)', kcal: 135, protein: 2.8, carb: 30, fat: 0.3 },
  { id: 'banh-trang-cuon', name: 'Bánh tráng mỏng cuốn gỏi', category: 'tinh-bot', unit: '5 lá (~40g)', kcal: 130, protein: 1.6, carb: 30, fat: 0.2 },
  { id: 'banh-chung', name: 'Bánh chưng (miếng nhỏ 1/8 cái)', category: 'tinh-bot', unit: '1 miếng (~120g)', kcal: 265, protein: 8.5, carb: 41, fat: 7.2 },
  { id: 'khoai-mon-luoc', name: 'Khoai môn luộc', category: 'tinh-bot', unit: '100g chín', kcal: 112, protein: 1.5, carb: 26, fat: 0.1 },

  // ===== 2. ĐẠM — THỊT, CÁ, TRỨNG, ĐẬU (28 món) =====
  { id: 'uc-ga-luoc', name: 'Ức gà bỏ da luộc / hấp', category: 'dam', unit: '100g chín', kcal: 165, protein: 31, carb: 0, fat: 3.6 },
  { id: 'uc-ga-ap-chao', name: 'Ức gà áp chảo ít dầu', category: 'dam', unit: '120g chín', kcal: 215, protein: 36, carb: 1, fat: 6.5 },
  { id: 'dui-ga-bo-da', name: 'Đùi gà bỏ da luộc / nướng', category: 'dam', unit: '100g thịt chín', kcal: 185, protein: 26, carb: 0, fat: 8.2 },
  { id: 'canh-ga-chien', name: 'Cánh gà chiên nước mắm', category: 'dam', unit: '2 cánh vừa (~130g)', kcal: 310, protein: 22, carb: 8, fat: 21 },
  { id: 'thit-heo-nac-than', name: 'Thịt heo nạc thăn luộc / áp chảo', category: 'dam', unit: '100g chín', kcal: 155, protein: 27, carb: 0, fat: 4.8 },
  { id: 'thit-heo-nac-vai', name: 'Thịt heo nạc vai luộc / rim ít dầu', category: 'dam', unit: '100g chín', kcal: 205, protein: 25, carb: 1, fat: 11 },
  { id: 'thit-ba-chi-luoc', name: 'Thịt ba chỉ heo luộc', category: 'dam', unit: '100g chín', kcal: 340, protein: 16, carb: 0, fat: 30 },
  { id: 'suon-cot-let-nuong', name: 'Sườn cốt lết nướng', category: 'dam', unit: '1 miếng vừa (~110g)', kcal: 255, protein: 25, carb: 4, fat: 15 },
  { id: 'thit-bo-nac-xao', name: 'Thịt bò nạc thăn áp chảo / xào ít dầu', category: 'dam', unit: '100g chín', kcal: 190, protein: 28, carb: 0, fat: 8 },
  { id: 'thit-bo-bap-luoc', name: 'Bắp bò luộc', category: 'dam', unit: '100g chín', kcal: 175, protein: 29, carb: 0, fat: 6 },
  { id: 'trung-ga-luoc', name: 'Trứng gà luộc (cả quả)', category: 'dam', unit: '1 quả vừa (~50g)', kcal: 72, protein: 6.3, carb: 0.5, fat: 5 },
  { id: 'long-trang-trung', name: 'Lòng trắng trứng gà luộc', category: 'dam', unit: '2 lòng trắng', kcal: 34, protein: 7.2, carb: 0.4, fat: 0.1 },
  { id: 'trung-op-la', name: 'Trứng gà ốp la (chảo ít dầu)', category: 'dam', unit: '1 quả', kcal: 95, protein: 6.3, carb: 0.6, fat: 7.4 },
  { id: 'trung-vit-lon', name: 'Trứng vịt lộn', category: 'dam', unit: '1 quả', kcal: 182, protein: 13.6, carb: 4, fat: 12.4 },
  { id: 'trung-cut-luoc', name: 'Trứng cút luộc', category: 'dam', unit: '5 quả (~45g)', kcal: 71, protein: 5.9, carb: 0.3, fat: 5 },
  { id: 'ca-basa-hap', name: 'Cá basa phi lê hấp / áp chảo', category: 'dam', unit: '120g chín', kcal: 165, protein: 24, carb: 0, fat: 7 },
  { id: 'ca-hoi-ap-chao', name: 'Cá hồi áp chảo', category: 'dam', unit: '100g chín', kcal: 208, protein: 22, carb: 0, fat: 13 },
  { id: 'ca-nuc-kho', name: 'Cá nục hấp / kho nhạt', category: 'dam', unit: '1 con vừa (~100g thịt)', kcal: 145, protein: 23, carb: 1, fat: 5.2 },
  { id: 'ca-ro-phi-nuong', name: 'Cá rô phi / diêu hồng nướng', category: 'dam', unit: '120g thịt chín', kcal: 154, protein: 29, carb: 0, fat: 3.5 },
  { id: 'ca-thu-sot-ca', name: 'Cá thu sốt cà chua', category: 'dam', unit: '1 khứa vừa (~100g)', kcal: 220, protein: 21, carb: 4, fat: 13 },
  { id: 'tom-luoc', name: 'Tôm tươi luộc / hấp (đã bóc vỏ)', category: 'dam', unit: '100g chín (~7–8 con vừa)', kcal: 99, protein: 24, carb: 0.2, fat: 0.3 },
  { id: 'muc-hap-gung', name: 'Mực ống hấp gừng', category: 'dam', unit: '100g chín', kcal: 105, protein: 19, carb: 3, fat: 1.5 },
  { id: 'dau-phu-trang', name: 'Đậu phụ (đậu hũ) trắng hấp / luộc', category: 'dam', unit: '1 bìa vừa (~120g)', kcal: 92, protein: 9.8, carb: 2.2, fat: 5.2 },
  { id: 'dau-phu-chien', name: 'Đậu phụ chiên vàng', category: 'dam', unit: '1 bìa vừa (~100g)', kcal: 195, protein: 11, carb: 4, fat: 15 },
  { id: 'cha-lua', name: 'Chả lụa (giò lụa)', category: 'dam', unit: '2 lát vừa (~60g)', kcal: 138, protein: 12, carb: 3.5, fat: 8.5 },
  { id: 'thit-kho-tau', name: 'Thịt kho tàu (1 miếng thịt + 1/2 trứng)', category: 'dam', unit: '1 phần vừa (~100g)', kcal: 245, protein: 15, carb: 6, fat: 18 },
  { id: 'ca-ngu-ngam-nuoc', name: 'Cá ngừ đóng hộp ngâm nước', category: 'dam', unit: '1 hộp nhỏ (~100g cái)', kcal: 116, protein: 26, carb: 0, fat: 1 },
  { id: 'suon-xao-chua-ngot', name: 'Sườn non xào chua ngọt', category: 'dam', unit: '1 phần nhỏ (~100g)', kcal: 280, protein: 17, carb: 14, fat: 17 },

  // ===== 3. RAU CỦ & TRÁI CÂY (24 món) =====
  { id: 'rau-muong-luoc', name: 'Rau muống luộc', category: 'rau-trai-cay', unit: '1 đĩa vừa (~150g)', kcal: 30, protein: 3.5, carb: 4.2, fat: 0.3 },
  { id: 'rau-muong-xao-toi', name: 'Rau muống xào tỏi', category: 'rau-trai-cay', unit: '1 đĩa vừa (~150g)', kcal: 115, protein: 3.5, carb: 5.5, fat: 8.5 },
  { id: 'bong-cai-xanh-luoc', name: 'Bông cải xanh (súp lơ) luộc', category: 'rau-trai-cay', unit: '1 đĩa (~150g)', kcal: 52, protein: 4.2, carb: 10, fat: 0.5 },
  { id: 'cai-ngot-luoc', name: 'Cải ngọt / cải thìa luộc', category: 'rau-trai-cay', unit: '1 đĩa (~150g)', kcal: 24, protein: 2.3, carb: 3.6, fat: 0.3 },
  { id: 'bap-cai-luoc', name: 'Bắp cải luộc', category: 'rau-trai-cay', unit: '1 đĩa (~150g)', kcal: 36, protein: 1.9, carb: 8.2, fat: 0.2 },
  { id: 'dau-bap-luoc', name: 'Đậu bắp luộc', category: 'rau-trai-cay', unit: '100g (~8–10 trái)', kcal: 33, protein: 1.9, carb: 7.4, fat: 0.2 },
  { id: 'bi-xanh-luoc', name: 'Canh bí xanh / bí đao (không thịt)', category: 'rau-trai-cay', unit: '1 tô vừa (~250g)', kcal: 35, protein: 1, carb: 7.5, fat: 0.2 },
  { id: 'bi-do-hap', name: 'Bí đỏ hấp / luộc', category: 'rau-trai-cay', unit: '150g', kcal: 48, protein: 1.5, carb: 11, fat: 0.2 },
  { id: 'dua-leo', name: 'Dưa leo (dưa chuột) tươi', category: 'rau-trai-cay', unit: '1 trái vừa (~120g)', kcal: 18, protein: 0.8, carb: 4, fat: 0.1 },
  { id: 'ca-chua-bi', name: 'Cà chua bi / cà chua tươi', category: 'rau-trai-cay', unit: '100g (~8–10 quả bi)', kcal: 18, protein: 0.9, carb: 3.9, fat: 0.2 },
  { id: 'xa-lach-rau-song', name: 'Xà lách & rau sống thập cẩm', category: 'rau-trai-cay', unit: '1 đĩa lớn (~100g)', kcal: 17, protein: 1.4, carb: 3.2, fat: 0.2 },
  { id: 'canh-chua-ca', name: 'Canh chua cá (bạc hà, thơm, giá)', category: 'rau-trai-cay', unit: '1 tô vừa (~300ml)', kcal: 145, protein: 13, carb: 14, fat: 4 },
  { id: 'canh-rau-ngot-thit', name: 'Canh rau ngót thịt băm', category: 'rau-trai-cay', unit: '1 tô vừa (~250ml)', kcal: 95, protein: 8.5, carb: 6, fat: 4 },
  { id: 'chuoi-tieu-su', name: 'Chuối tiêu / chuối sứ chín', category: 'rau-trai-cay', unit: '1 quả vừa (~100g thịt)', kcal: 89, protein: 1.1, carb: 23, fat: 0.3 },
  { id: 'oi-khong-hat', name: 'Ổi tươi', category: 'rau-trai-cay', unit: '1 quả vừa (~150g)', kcal: 102, protein: 3.8, carb: 21, fat: 1.4 },
  { id: 'tao-tuoi', name: 'Táo tươi', category: 'rau-trai-cay', unit: '1 quả vừa (~160g)', kcal: 83, protein: 0.4, carb: 22, fat: 0.3 },
  { id: 'thanh-long', name: 'Thanh long trắng / ruột đỏ', category: 'rau-trai-cay', unit: '1/2 quả lớn (~180g)', kcal: 92, protein: 2, carb: 21, fat: 0.6 },
  { id: 'dua-hau', name: 'Dưa hấu', category: 'rau-trai-cay', unit: '2 miếng vừa (~200g)', kcal: 60, protein: 1.2, carb: 15, fat: 0.3 },
  { id: 'buoi-nam-roi', name: 'Bưởi tươi', category: 'rau-trai-cay', unit: '3 múi vừa (~180g)', kcal: 68, protein: 1.4, carb: 17, fat: 0.2 },
  { id: 'cam-sanh', name: 'Cam tươi (ăn nguyên múi)', category: 'rau-trai-cay', unit: '1 quả vừa (~150g)', kcal: 70, protein: 1.4, carb: 17, fat: 0.2 },
  { id: 'bo-tuoi', name: 'Quả bơ sáp', category: 'rau-trai-cay', unit: '1/2 quả vừa (~80g thịt)', kcal: 128, protein: 1.6, carb: 7, fat: 11.7 },
  { id: 'xoai-chin', name: 'Xoài chín', category: 'rau-trai-cay', unit: '1/2 quả vừa (~150g)', kcal: 90, protein: 1.2, carb: 22.5, fat: 0.6 },
  { id: 'du-du-chin', name: 'Đu đủ chín', category: 'rau-trai-cay', unit: '1 đĩa nhỏ (~180g)', kcal: 77, protein: 0.9, carb: 19, fat: 0.4 },
  { id: 'sau-rieng', name: 'Sầu riêng', category: 'rau-trai-cay', unit: '1 múi vừa (~100g thịt)', kcal: 147, protein: 1.5, carb: 27, fat: 5.3 },

  // ===== 4. MÓN ĂN NGOÀI PHỔ BIẾN (24 món) =====
  { id: 'pho-bo-tai', name: 'Phở bò tái (ít bánh phở)', category: 'an-ngoai', unit: '1 tô vừa', kcal: 430, protein: 27, carb: 52, fat: 11 },
  { id: 'pho-bo-dac-biet', name: 'Phở bò tái nạm gầu (tô lớn)', category: 'an-ngoai', unit: '1 tô lớn', kcal: 560, protein: 34, carb: 60, fat: 20 },
  { id: 'pho-ga', name: 'Phở gà ta (bỏ da)', category: 'an-ngoai', unit: '1 tô vừa', kcal: 410, protein: 28, carb: 50, fat: 9.5 },
  { id: 'bun-bo-hue', name: 'Bún bò Huế (tái nạm chả)', category: 'an-ngoai', unit: '1 tô vừa', kcal: 540, protein: 30, carb: 58, fat: 20 },
  { id: 'bun-cha-ha-noi', name: 'Bún chả Hà Nội', category: 'an-ngoai', unit: '1 suất tiêu chuẩn', kcal: 580, protein: 26, carb: 62, fat: 25 },
  { id: 'bun-rieu-cua', name: 'Bún riêu cua đậu phụ', category: 'an-ngoai', unit: '1 tô vừa', kcal: 420, protein: 21, carb: 54, fat: 13 },
  { id: 'bun-dau-mam-tom', name: 'Bún đậu mắm tôm thập cẩm (1 người)', category: 'an-ngoai', unit: '1 mẹt nhỏ', kcal: 690, protein: 30, carb: 68, fat: 33 },
  { id: 'bun-thit-nuong', name: 'Bún thịt nướng (có chả giò)', category: 'an-ngoai', unit: '1 tô vừa', kcal: 530, protein: 24, carb: 64, fat: 19 },
  { id: 'com-tam-suon', name: 'Cơm tấm sườn nướng (không mỡ hành nhiều)', category: 'an-ngoai', unit: '1 đĩa vừa', kcal: 590, protein: 28, carb: 72, fat: 20 },
  { id: 'com-tam-suon-bi-cha', name: 'Cơm tấm sườn bì chả trứng', category: 'an-ngoai', unit: '1 đĩa đầy đủ', kcal: 760, protein: 35, carb: 82, fat: 32 },
  { id: 'com-ga-xoi-mo', name: 'Cơm gà xối mỡ', category: 'an-ngoai', unit: '1 đĩa tiêu chuẩn', kcal: 680, protein: 30, carb: 75, fat: 28 },
  { id: 'com-rang-dua-bo', name: 'Cơm rang dưa bò / cơm chiên dương châu', category: 'an-ngoai', unit: '1 đĩa vừa', kcal: 640, protein: 22, carb: 78, fat: 26 },
  { id: 'com-binh-dan', name: 'Cơm bình dân văn phòng (1 mặn + 1 xào + canh)', category: 'an-ngoai', unit: '1 suất tiêu chuẩn', kcal: 620, protein: 25, carb: 76, fat: 23 },
  { id: 'banh-mi-thit-thap-cam', name: 'Bánh mì thịt chả pate bơ', category: 'an-ngoai', unit: '1 ổ đầy đủ', kcal: 470, protein: 18, carb: 52, fat: 21 },
  { id: 'banh-mi-trung-op-la', name: 'Bánh mì 2 trứng ốp la (ít bơ)', category: 'an-ngoai', unit: '1 ổ', kcal: 420, protein: 19, carb: 48, fat: 16 },
  { id: 'banh-cuon-cha', name: 'Bánh cuốn nóng + 2 miếng chả lụa', category: 'an-ngoai', unit: '1 đĩa vừa', kcal: 390, protein: 15, carb: 56, fat: 11 },
  { id: 'hu-tieu-nam-vang', name: 'Hủ tiếu Nam Vang nước', category: 'an-ngoai', unit: '1 tô vừa', kcal: 440, protein: 24, carb: 56, fat: 12 },
  { id: 'mi-quang-ga-tom', name: 'Mì Quảng gà tôm trứng', category: 'an-ngoai', unit: '1 tô vừa', kcal: 490, protein: 26, carb: 55, fat: 18 },
  { id: 'goi-cuon-tom-thit', name: 'Gỏi cuốn tôm thịt (kèm tương/mắm)', category: 'an-ngoai', unit: '2 cuốn vừa', kcal: 170, protein: 11, carb: 23, fat: 3.5 },
  { id: 'chao-long', name: 'Cháo lòng', category: 'an-ngoai', unit: '1 tô vừa', kcal: 380, protein: 22, carb: 42, fat: 13 },
  { id: 'banh-xeo', name: 'Bánh xèo miền Tây / miền Trung', category: 'an-ngoai', unit: '1 cái lớn (~250g)', kcal: 450, protein: 16, carb: 44, fat: 23 },
  { id: 'banh-canh-cua', name: 'Bánh canh cua', category: 'an-ngoai', unit: '1 tô vừa', kcal: 410, protein: 21, carb: 58, fat: 10 },
  { id: 'mi-xao-bo', name: 'Mì xào bò rau cải', category: 'an-ngoai', unit: '1 đĩa vừa', kcal: 560, protein: 24, carb: 62, fat: 24 },
  { id: 'banh-bao-thit', name: 'Bánh bao nhân thịt trứng cút', category: 'an-ngoai', unit: '1 cái lớn (~140g)', kcal: 340, protein: 13, carb: 48, fat: 10 },

  // ===== 5. ĐỒ UỐNG & ĂN VẶT VĂN PHÒNG (22 món) =====
  { id: 'tra-sua-tran-chau-m', name: 'Trà sữa trân châu đường đen (100% đường)', category: 'do-uong-an-vat', unit: '1 ly size M (~500ml)', kcal: 450, protein: 4, carb: 76, fat: 14 },
  { id: 'tra-sua-it-duong', name: 'Trà sữa 30% đường (không topping)', category: 'do-uong-an-vat', unit: '1 ly size M (~500ml)', kcal: 230, protein: 3, carb: 36, fat: 8 },
  { id: 'tra-dao-cam-sa', name: 'Trà đào cam sả (đường vừa)', category: 'do-uong-an-vat', unit: '1 ly size M', kcal: 155, protein: 0.5, carb: 38, fat: 0 },
  { id: 'ca-phe-sua-da', name: 'Cà phê sữa đá (phin sữa đặc)', category: 'do-uong-an-vat', unit: '1 ly tiêu chuẩn', kcal: 185, protein: 3.5, carb: 28, fat: 6.5 },
  { id: 'bac-xiu-da', name: 'Bạc xỉu đá', category: 'do-uong-an-vat', unit: '1 ly tiêu chuẩn', kcal: 240, protein: 5, carb: 35, fat: 8.5 },
  { id: 'ca-phe-den-khong-duong', name: 'Cà phê đen đá / Americano không đường', category: 'do-uong-an-vat', unit: '1 ly', kcal: 10, protein: 0.3, carb: 1.5, fat: 0 },
  { id: 'matcha-latte-it-duong', name: 'Matcha latte ít đường', category: 'do-uong-an-vat', unit: '1 ly size M', kcal: 195, protein: 6.5, carb: 27, fat: 6.5 },
  { id: 'nuoc-mia-da', name: 'Nước mía đá', category: 'do-uong-an-vat', unit: '1 ly (~350ml)', kcal: 190, protein: 0.5, carb: 47, fat: 0 },
  { id: 'nuoc-dua-tuoi', name: 'Nước dừa tươi (không đường, không cái)', category: 'do-uong-an-vat', unit: '1 trái vừa (~330ml)', kcal: 65, protein: 1, carb: 15, fat: 0.2 },
  { id: 'nuoc-ngot-co-gas', name: 'Nước ngọt có gas (lon thường)', category: 'do-uong-an-vat', unit: '1 lon (330ml)', kcal: 140, protein: 0, carb: 35, fat: 0 },
  { id: 'sua-tuoi-khong-duong', name: 'Sữa tươi tiệt trùng không đường', category: 'do-uong-an-vat', unit: '1 hộp (180ml)', kcal: 108, protein: 5.8, carb: 8.4, fat: 5.8 },
  { id: 'sua-dau-nanh-khong-duong', name: 'Sữa đậu nành không đường', category: 'do-uong-an-vat', unit: '1 hộp (200ml)', kcal: 78, protein: 6.8, carb: 4.5, fat: 3.6 },
  { id: 'sua-chua-khong-duong', name: 'Sữa chua trắng không đường', category: 'do-uong-an-vat', unit: '1 hộp (100g)', kcal: 62, protein: 3.7, carb: 5.2, fat: 3 },
  { id: 'sua-chua-co-duong', name: 'Sữa chua trắng có đường', category: 'do-uong-an-vat', unit: '1 hộp (100g)', kcal: 104, protein: 3.5, carb: 16, fat: 2.8 },
  { id: 'banh-trang-tron', name: 'Bánh tráng trộn (trứng cút, khô bò, sa tế)', category: 'do-uong-an-vat', unit: '1 bịch vừa', kcal: 360, protein: 9, carb: 52, fat: 13 },
  { id: 'banh-trang-nuong', name: 'Bánh tráng nướng Đà Lạt', category: 'do-uong-an-vat', unit: '1 cái đầy đủ', kcal: 310, protein: 11, carb: 35, fat: 14 },
  { id: 'ca-vien-chien', name: 'Cá viên / bò viên chiên thập cẩm', category: 'do-uong-an-vat', unit: '1 phần nhỏ (~120g)', kcal: 295, protein: 12, carb: 24, fat: 17 },
  { id: 'che-thai-thap-cam', name: 'Chè Thái / chè thập cẩm nước cốt dừa', category: 'do-uong-an-vat', unit: '1 ly vừa', kcal: 370, protein: 5, carb: 62, fat: 12 },
  { id: 'banh-flan', name: 'Bánh flan caramel', category: 'do-uong-an-vat', unit: '1 cái vừa (~80g)', kcal: 145, protein: 4.5, carb: 21, fat: 4.8 },
  { id: 'hat-hanh-nhan', name: 'Hạnh nhân / hạt điều rang mộc', category: 'do-uong-an-vat', unit: '20g (~15–18 hạt)', kcal: 118, protein: 4.2, carb: 4.3, fat: 10 },
  { id: 'banh-bong-lan-trung-muoi', name: 'Bánh bông lan trứng muối (ổ nhỏ)', category: 'do-uong-an-vat', unit: '1 miếng vừa (~100g)', kcal: 335, protein: 9, carb: 41, fat: 15 },
  { id: 'snack-khoai-tay', name: 'Snack khoai tây chiên (gói nhỏ)', category: 'do-uong-an-vat', unit: '1 gói (~45g)', kcal: 240, protein: 2.8, carb: 24, fat: 15 },
];

# Bếp Xanh EatClean — Web Giai đoạn 1

Ứng dụng Web Mobile-first phục vụ bán **Thực đơn giảm cân Eat Clean từ món ăn Việt Nam** cho học sinh – sinh viên & dân văn phòng:

1. **Phễu Quiz cá nhân hóa 16 bước (`/`):** Nhập độ tuổi thật, tính chuẩn **BMI châu Á (IDI & WPRO)**, 6 mục tiêu thực đơn, Phương pháp chế biến, Khảo sát sở thích ăn uống 4 nhóm, lộ trình thực tế **10 ngày / 30 ngày (giảm tối đa 4–6 kg/tháng)** và tự động gửi hồ sơ về **Google Sheet**.
2. **Trang Kết Quả Cá Nhân Hóa & Bán Hàng (`/ket-qua`):** Áp dụng khóa mờ **Phương án A** (mở rõ BMI, BMR, TDEE; khóa mờ Calo mục tiêu, Macros & Bản đồ lộ trình kèm CTA Zalo), 5 giải pháp thực tế, **Thực đơn mẫu Ngày 1 (`1500 kcal/ngày`) & Ngày 2**, bảng giá **10 ngày (149.000đ)** & **30 ngày (399.000đ)**, FAQ và miễn trừ trách nhiệm.
3. **Trang `/kcal` gồm 2 Tab riêng:**
   - **Tab 1 — Tính TDEE & BMR:** Tính live theo công thức Harris-Benedict chuẩn Việt (kiểu `befresco.vn`), 5 mức vận động, bảng Giữ cân + 3 mức Giảm cân + 3 mức Tăng cân + lưu ý y tế `< 1.200 kcal`.
   - **Tab 2 — Tra cứu Kcal 120 món Việt:** Tìm kiếm tiếng Việt có dấu/không dấu, cộng dồn khẩu phần (`0.5x / 1x / 1.5x / 2x`), đối chiếu mục tiêu Calo.
4. **Chốt đơn Zalo thông minh:** Tự động ghép Tên, Tuổi, BMI, TDEE, điều kiện nấu, phương pháp chế biến và khẩu vị vào tin nhắn, 1 chạm sao chép & mở Zalo.
5. **Trang chờ Giai đoạn 2 (`/thuc-don`):** Giới thiệu trước Cổng nhập mã kích hoạt & Web App theo dõi tiến độ.

---

## 1. Cách chạy xem ngay trên máy tính

Yêu cầu đã cài **Node.js** (khuyến nghị Node 20 trở lên). Mở Terminal tại `c:\thucdon\web-thucdon`:

```bash
cd c:\thucdon\web-thucdon
npm install
npm run dev
```

Mở trình duyệt tại đường dẫn hiển thị (thường là `http://localhost:5173`).

> **Lưu ý trên Windows PowerShell:** Nếu gặp thông báo chặn script `npm.ps1`, chạy bằng `npm.cmd run dev` hoặc dùng Command Prompt (`cmd`).

### Các lệnh kiểm tra chất lượng
```bash
npm run test       # Chạy test tự động cho BMI châu Á, lộ trình 10/30 ngày, Befresco TDEE, Zalo & Google Sheet
npm run typecheck  # Kiểm tra lỗi TypeScript
npm run build      # Đóng gói bản production vào thư mục dist/
```

---

## 2. Hướng dẫn chủ shop nối Google Sheet tự động (Miễn phí 0đ — 5 bước)

Toàn bộ dữ liệu khách điền ở cuối bài khảo sát (Tên, SĐT/Zalo, Email, BMI, BMR, TDEE, Mục tiêu, Phương pháp chế biến, 4 nhóm Sở thích ăn uống…) sẽ tự động ghi thành từng dòng mới vào Google Sheet của bạn:

1. **Tạo Google Sheet mới:** Truy cập [sheets.new](https://sheets.new) và đặt tên file (ví dụ: *Khách Hàng Quiz Bếp Xanh*).
2. **Mở Apps Script:** Trên thanh menu Google Sheet, bấm **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. **Dán mã có sẵn:** Xóa đoạn code mẫu trong cửa sổ Apps Script, mở file `google-apps-script/Code.gs` trong dự án này, copy toàn bộ dán vào rồi bấm **Lưu (Ctrl + S)**.
4. **Triển khai Web App:** Bấm nút **Triển khai (Deploy)** (góc trên phải) → **Tùy chọn triển khai mới (New deployment)** → chọn loại **Ứng dụng web (Web app)**:
   - *Thực thi với tư cách (Execute as):* **Tôi (Me)**
   - *Người có quyền truy cập (Who has access):* **Bất kỳ ai (Anyone)**
   - Bấm **Triển khai** → cấp quyền Google → copy đường dẫn **URL ứng dụng web** (kết thúc bằng `/exec`).
5. **Gắn URL vào Web:** Mở file `src/data/siteConfig.ts`, dán URL vừa copy vào dòng:
   ```ts
   googleSheetWebhookUrl: 'https://script.google.com/macros/s/DÁN_MÃ_CỦA_BẠN/exec',
   ```
   Lưu file rồi chạy lại `npm run build` / deploy lại lên Vercel hoặc Netlify. Từ đó trở đi mỗi lượt khách hoàn thành Quiz sẽ tự động tạo sheet `KhaoSatKhachHang` kèm hàng tiêu đề tiếng Việt đầy đủ!

---

## 3. Hướng dẫn chủ shop tự chỉnh sửa thông tin khác

| Muốn thay đổi gì? | Mở file nào? | Chỉnh mục nào? |
| --- | --- | --- |
| Tên thương hiệu, **số Zalo**, link Zalo, link Google Sheet, bảng giá | `src/data/siteConfig.ts` | `brandName`, `zaloPhone`, `zaloUrl`, `googleSheetWebhookUrl`, `packages` |
| Gắn **ảnh mã QR Zalo thật** | Đặt ảnh `qr-zalo.png` vào `public/` rồi sửa `src/data/siteConfig.ts` | `zaloQrImageUrl: '/qr-zalo.png'` |
| Sửa **Thực đơn mẫu Ngày 1 (`1500 kcal`) & Ngày 2** | `src/data/sampleMeals.ts` | Mảng `sampleMealDays` |
| Thêm / sửa **120 món ăn Việt Nam (`/kcal`)** | `src/data/foodsVn.ts` | Mảng `foodsVn` |
| Sửa 6 mục tiêu, Phương pháp chế biến, 4 nhóm Sở thích, Review | `src/data/quizData.ts` | `goalOptions`, `cookingMethodOptions`, `foodPreferenceGroups`, `studentReviews` |
| Sửa 7 câu hỏi thường gặp (FAQ) | `src/data/faqData.ts` | Mảng `faqItems` |

---

## 4. Cách đưa Web lên mạng miễn phí (Vercel hoặc Netlify)

Dự án đã cấu hình sẵn **SPA fallback** (`vercel.json` cho Vercel và `public/_redirects` cho Netlify):

- **Vercel:** Đẩy lên GitHub → Import trên [vercel.com](https://vercel.com) → chọn Framework `Vite` → **Deploy**.
- **Netlify:** Chạy `npm run build`, sau đó kéo-thả thư mục `dist/` lên [app.netlify.com/drop](https://app.netlify.com/drop) và bấm **Sign up / Claim site** để giữ link cố định 24/7.

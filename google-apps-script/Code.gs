/**
 * Bếp Xanh EatClean — Google Apps Script nhận dữ liệu khảo sát Quiz vào Google Sheet (Miễn phí 0đ)
 *
 * Cách cài đặt nhanh:
 * 1. Tạo 1 Google Sheet mới (vd: "Khach Hang Quiz Bep Xanh").
 * 2. Vào menu Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa mã mặc định, dán toàn bộ file này vào và bấm Lưu (Ctrl + S).
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Ứng dụng web (Web app):
 *    - Thực thi với tư cách (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai, cấp quyền, copy URL kết thúc bằng `/exec` dán vào `googleSheetWebhookUrl`
 *    trong file `src/data/siteConfig.ts`.
 */

const SHEET_NAME = 'KhaoSatKhachHang';

const HEADERS = [
  'Thời gian gửi',
  'Họ và tên',
  'Số điện thoại / Zalo',
  'Email',
  'Giới tính',
  'Độ tuổi',
  'Nhóm độ tuổi',
  'Chiều cao (cm)',
  'Cân nặng (kg)',
  'Cân nặng mục tiêu (kg)',
  'BMI',
  'Phân loại BMI',
  'BMR (kcal)',
  'TDEE (kcal)',
  'Gói khuyến nghị',
  'Mục tiêu thực đơn',
  'Mức độ vận động',
  'Khó khăn hiện tại',
  'Điều kiện nấu nướng',
  'Phương pháp chế biến',
  'Sở thích — Nhóm Đạm',
  'Sở thích — Nhóm Sữa',
  'Sở thích — Nhóm Tinh bột',
  'Sở thích — Chất béo tốt',
  'Dịp sắp tới',
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#E3F1E8');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet();

    const row = [
      data.submittedAt || new Date().toLocaleString('vi-VN'),
      data.customerName || '',
      data.customerPhone || '',
      data.customerEmail || '',
      data.gender || '',
      data.age || '',
      data.ageGroup || '',
      data.heightCm || '',
      data.weightKg || '',
      data.targetWeightKg || '',
      data.bmi || '',
      data.bmiCategory || '',
      data.bmr || '',
      data.tdee || '',
      data.recommendedPackage || '',
      data.goals || '',
      data.activityLevel || '',
      data.painPoints || '',
      data.cookingCondition || '',
      data.cookingMethods || '',
      data.prefProteins || '',
      data.prefDairy || '',
      data.prefCarbs || '',
      data.prefFats || '',
      data.occasion || '',
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(JSON.stringify({ status: 'ok' })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ready', service: 'Bep Xanh EatClean Quiz Webhook' })
  ).setMimeType(ContentService.MimeType.JSON);
}

# Stickman Story Studio — 9:16 Auto Silhouette Video Creator

Công cụ tạo video dọc `9:16` phong cách **Stickman / Silhouette True-Story Documentary (kiểu MR.F / YouTube Shorts / TikTok)** tự động từ nội dung văn bản, chạy được trên **mọi máy tính Windows / macOS / Linux** không cần cài đặt phức tạp và tích hợp **Auto-Update 1 chạm từ GitHub**.

Repository chính thức: **https://github.com/duynguyendnhhb08/cops**

---

## Tính năng nổi bật

- **✨ Đọc nội dung & Tự dựng clip theo từng câu**: Dán cốt truyện (Tiếng Việt hoặc English) → tool tự nhận diện quốc gia/bản đồ, sinh vật, nhân vật, bối cảnh, thời tiết và chia phân cảnh tự động.
- **🎥 8 góc máy quay ảo đa dạng**: *Wide*, *Zoom Push-In*, *Zoom Pull-Out*, *Pan Right*, *Pan Left*, *Close-Up*, *Dutch Tilt*, *Impact Shake* (tự luân phiên, không lặp lại góc quay ở 2 cảnh liền kề).
- **🌄 10 bối cảnh 2D & 5 hiệu ứng thời tiết**: Bờ sông, Ngôi làng, Rừng sâu, Đường rừng, Cầu treo núi, Biển khơi, Đường đêm, Phố đêm, Trong nhà gỗ, Nghĩa trang vách đá + Mưa, Bão sấm sét, Sương mù, Lửa, Viền đỏ kịch tính.
- **🐾 20+ nhân vật & VFX chuẩn viral**: Voi, Hổ, Gấu, Cá sấu, Trăn khổng lồ, Cá mập, Sói, Người lớn, Trẻ em, Cảnh sát/Kiểm lâm, Trực thăng rọi đèn, Ô tô, Thuyền, Quan tài, Hộp làm mờ **Censor Mosaic** thời gian thực, Vũng máu, Chớp lửa nòng súng, Nứt đất.
- **🎬 Xuất MP4 trực tiếp (`720×1280` HD / `1080×1920` Full HD)**: Kết xuất `H.264 + AAC` ngay trên trình duyệt bằng WebCodecs (`mp4-muxer`), không cần cài FFmpeg.
- **🔄 Auto-Update tích hợp sẵn**: Tự kiểm tra bản mới từ `https://github.com/duynguyendnhhb08/cops.git` ngay khi mở tool và cho phép cập nhật tự động 1 chạm.

---

## Cách chạy trên bất kỳ máy tính nào (Không cần cài Node.js!)

### 1. Trên Windows 10 / 11 (Khuyên dùng — 0 cài đặt)
1. Bấm nút **Code → Download ZIP** trên GitHub (hoặc tải trực tiếp: `https://github.com/duynguyendnhhb08/cops/archive/refs/heads/main.zip`).
2. Giải nén thư mục.
3. **Nhấp đúp vào file `START_WINDOWS.bat`**.
   - Nếu máy có Node.js → chạy qua `launcher/server.mjs`.
   - Nếu máy **chưa cài bất cứ thứ gì (không có Node.js, không có Git, không có Python)** → tự động chạy qua Windows PowerShell (`launcher/server.ps1`) và mở ngay trình duyệt!
4. Để cập nhật bản mới: bấm nút **v1.2.0 / Update** ngay trên góc phải trong tool → **Cập Nhật Tự Động Ngay** (hoặc nhấp đúp `UPDATE_WINDOWS.bat`).

### 2. Trên macOS / Linux
```bash
chmod +x START_MAC_LINUX.sh
./START_MAC_LINUX.sh
```

### 3. Dành cho lập trình viên (Chế độ phát triển)
```bash
git clone https://github.com/duynguyendnhhb08/cops.git
cd cops
npm install
npm run dev
```

---

## Cách phát hành bản cập nhật mới (cho chủ repo)
Mỗi khi bạn chỉnh sửa code và muốn tất cả máy tính khác tự động nhận bản cập nhật:
1. Chạy `npm run build` để cập nhật thư mục `dist/`.
2. Tăng số phiên bản (ví dụ `"1.2.0"` → `"1.3.0"`) trong 3 chỗ:
   - `version.json` & `public/version.json` (kèm danh sách `changelog`)
   - `APP_VERSION` trong `src/engine/updater.ts`
3. Chạy `npm run build`, sau đó `git add . && git commit -m "Release v1.3.0" && git push origin main`.
4. Mọi máy tính đang mở tool sẽ tự động thấy nút xanh **Update v1.3.0!** và cập nhật chỉ với 1 click.

# Ví Thông Minh – PWA quản lý tài chính cá nhân (iPhone)

Ứng dụng web cài lên màn hình chính iPhone, chạy offline, dữ liệu chỉ lưu trên máy (IndexedDB).

- Thu/chi/chuyển ví, nhiều ví (tiền mặt, ngân hàng, thẻ tín dụng, ví điện tử), danh mục tuỳ biến
- Báo cáo & biểu đồ; ngân sách JARS / 50-30-20 / theo danh mục với cảnh báo 80%/100%
- Mục tiêu tiết kiệm, giao dịch định kỳ, vay & cho vay
- Khoá PIN 6 số + Face ID (passkey), nhắc ghi chép, nhắc sao lưu, xuất Excel (.xlsx), sao lưu/khôi phục JSON
- Sáng/tối theo hệ thống

Mã nguồn ở `src/`, chạy `./build.sh` để ghép thành `app.js`. Khi phát hành bản mới, tăng `CACHE` trong `sw.js`.

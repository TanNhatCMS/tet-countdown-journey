# Tết Countdown Journey

Trang web đếm ngược Tết Nguyên Đán với cổng chào, hành trình 12 con giáp, pháo hoa và âm thanh. Sau hành trình, bộ đếm và lời chúc theo ngày xuất hiện trên cửa đình; có thể xem lại hành trình và bật hoặc tắt âm thanh.

## Chạy trên máy

Đây là website tĩnh, không cần cài các gói npm. Từ thư mục dự án, chạy:

```powershell
python -m http.server 8766 --bind 127.0.0.1
```

Mở `http://127.0.0.1:8766/` trong trình duyệt và bấm **Mở cổng đón xuân**. Trình duyệt có thể yêu cầu tương tác trước khi phát âm thanh.

## Dữ liệu Tết

Bộ đếm dùng múi giờ Việt Nam (UTC+7), với ngày mùng 1 Tết được liệt kê trong `countdown.js` đến năm 2038. Cần cập nhật dữ liệu sau phạm vi đó. Hình ảnh và nghi thức của hành trình hiện gắn với năm 2026–2027, dù bộ đếm tự chuyển sang Tết kế tiếp.

Các thông số thời gian mở cổng, di chuyển và lời chúc có thể điều chỉnh trong `config.js`.

# Sóng Quanh Ta
- server/: máy chủ Node.js + giao diện web (server/public/index.html)
- android/: mã nguồn APK (WebView). Đóng gói lại: sh build.sh

## Chạy trên máy tính
    cd server && node server.js
Mở http://localhost:3000

## Đưa lên Render
1. Đẩy mã nguồn lên một kho GitHub.
2. Render > New > Web Service > chọn kho.
3. Root Directory: server | Build Command: npm install | Start Command: npm start
4. Lấy địa chỉ https://...onrender.com, dán vào ô "Địa chỉ máy chủ" trong app APK.

## Lưu ý
Dữ liệu nằm trong data.json. Gói miễn phí có thể mất dữ liệu khi máy chủ khởi động lại.
Bản demo không có đăng nhập: ai có địa chỉ đều xem, thêm, xóa được.

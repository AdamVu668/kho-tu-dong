# Website Hoàng Hiệp Realty

Site tĩnh, mỗi căn một trang riêng để Google đọc được. Đây là web CHÍNH.

## Tin lấy ở đâu

Google Trang tính (`sheetUrl` trong `site.config.json`), **chỉ các tin đã duyệt** ở trang Đăng tin. Không đọc thẳng khonhapho.

- `build.js` dựng trang. GitHub chạy mỗi giờ một lần (`.github/workflows/web.yml`), có thể trễ.
- `assets/app.js` đọc lại Trang tính khi khách mở web: căn vừa duyệt hiện ngay, căn đã gỡ thì ẩn, đổi giá thì đổi theo.
- Không đọc được Trang tính thì việc dựng báo lỗi và web giữ bản cũ.

## Tệp

| Tệp | Việc |
|---|---|
| `assets/mau.js` | Khuôn thẻ tin, trang từng căn (dùng cả lúc dựng và trên trình duyệt) |
| `assets/loc.js`, `goc/chuan.js` | Bộ lọc chữ, máy sinh từ app FB A-Z. Đừng sửa tay |
| `goc/` | Trang Đăng tin và biểu tượng, chép nguyên ra gốc web |
| `site.config.json` | Tên, số điện thoại, Zalo. App FB A-Z tìm `sheetUrl` trong trang chủ, đừng xoá |
| `kho-web.js`, `data/` | Bản cũ, không còn dùng |

Link kiểu `#can/MÃ` tự chuyển sang trang của căn. Ảnh Google phải có `referrerpolicy="no-referrer"`.

## Tên miền riêng

Repo → Settings → Pages → Custom domain. Sau đó đặt biến `BASE_PATH` = `/` và `SITE_URL` = `https://ten-mien` (Settings → Secrets and variables → Actions → Variables).

## Web cập nhật chậm
Lịch dựng web đặt mỗi giờ, nhưng GitHub hay bỏ lượt: đo ngày 20-22/12/2026 chỉ chạy 2-4 lần/ngày. Cần lên ngay (đổi giá, gỡ ảnh) thì vào GitHub > Actions > "Đăng website" > Run workflow, hoặc đẩy một thay đổi bất kỳ trong thư mục web.

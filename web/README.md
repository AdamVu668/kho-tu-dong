# Website bán nhà đất Hà Nội

Site tĩnh (HTML/CSS/JS thuần, không cần framework). Mỗi tin có một trang riêng để Google đọc được.

## Chạy thử

```bash
npm run web:build      # tạo web/dist từ dữ liệu mẫu
npm run web:dev        # tạo rồi mở http://localhost:3000
```

Khi chưa có nguồn tin thật, site dùng `data/sample-listings.json`. Lúc đó đầu mỗi trang có dòng vàng
báo **“dữ liệu mẫu”**.

## Các trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Trang chủ: ô tìm kiếm, tin mới, các quận, form ký gửi |
| `/nha-dat/` | Toàn bộ tin, lọc theo từ khoá / quận / loại / giá, sắp xếp (lọc lưu trên URL, ví dụ `?loai=chungcu&gia=3-5`) |
| `/khu-vuc/<quan>/` | Tin theo từng quận (tốt cho SEO “nhà đất Cầu Giấy”…) |
| `/tin/<ten-tin>/` | Chi tiết: ảnh, thông số, mô tả, bản đồ, form hẹn xem, schema `RealEstateListing` |
| `/lien-he/` | Liên hệ & ký gửi |
| `sitemap.xml`, `robots.txt` | Tạo tự động khi có `siteUrl` |

## Cấu hình – `site.config.json`

- `hotline`, `zalo`, `email`, `diaChi`: điền là nút gọi / Zalo tự hiện.
- `siteUrl`: tên miền thật, dùng cho sitemap và canonical.
- `listingsUrl`: đường dẫn trả về JSON danh sách tin (có thể thay bằng secret `LISTINGS_URL`).
- `leadUrl`: nơi nhận form khách để lại số điện thoại (Apps Script Web App).

## Nối với Google Sheet

`build.js` nhận JSON dạng `{ "items": [ ... ] }` (hoặc một mảng). Mỗi tin có các trường giống tin
`run.js` gửi về Sheet: `id, cat, catName, type, t, d, area, floors, front, rooms, price, legal, feats, bai,
diaChi, ngay`. Thêm `anh` là mảng URL ảnh công khai, và `sold: true` để ẩn căn đã bán.

Trong Apps Script đang dùng, thêm 2 việc:

1. **`doGet`** trả về các tin đang bán ở dạng JSON trên (ảnh phải là link công khai, ví dụ
   ảnh Drive đã chia sẻ: `https://lh3.googleusercontent.com/d/<ID>`).
2. Trong **`doPost`** xử lý `action: "lead"`: ghi các trường `ten, sdt, nhuCau, ghiChu, tin, trang, luc` vào
   một tab “Khách web”, rồi trả `{ "ok": true }`. Nhánh này **không** kiểm tra `KHO_KEY`, vì form
   chạy công khai trên trình duyệt. Đừng cho nhánh này làm gì khác ngoài ghi thêm một dòng.

## Đăng lên mạng (GitHub Pages)

Workflow `.github/workflows/web.yml` dựng và đăng site khi push lên `main` và 6 tiếng một lần
(để cập nhật tin mới). Cần làm một lần:

1. Repo → **Settings → Pages → Source: GitHub Actions**. Lưu ý: GitHub Pages của repo **riêng tư**
   cần gói trả phí; nếu không, có thể chuyển sang Cloudflare Pages / Netlify trỏ vào thư mục `web/dist`.
2. (Tuỳ chọn) Thêm secret `LISTINGS_URL` = link Apps Script trả JSON.
3. (Tuỳ chọn) Dùng tên miền riêng: khai báo ở Settings → Pages và đặt biến `SITE_URL`.

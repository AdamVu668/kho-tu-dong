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

## Tin thật từ kho (khonhapho.com)

`web/kho-web.js` dùng lại phần đăng nhập, đọc tin, viết lại nội dung và xử lý ảnh của `run.js`:

- Đọc 4 trang "Tin mới nhất" của kho (khoảng 120 tin; đổi bằng biến `WEB_SO_TRANG`). Bỏ căn đã bán, căn ngoài 13 quận và căn trùng.
- Giá đăng = giá kho − 2%, làm tròn lên 0,1 tỷ, giống `run.js`.
- Ảnh: bỏ ảnh đầu (thường là mặt tiền), lấy tối đa 6 ảnh, phóng, làm sáng, nén. Ảnh đã xử lý được giữ lại cho
  lần sau; ảnh của căn không còn trên web bị xoá.
- **Không** đưa lên web: số nhà, số căn hộ, số điện thoại, giá kho, ghi chú gốc, mã tin của kho.

```bash
KNP_USER=... KNP_PASS=... node web/kho-web.js
LISTINGS_FILE=web/.cache/kho.json node web/build.js
```

Không truyền `LISTINGS_FILE` / `LISTINGS_URL` thì web dùng dữ liệu mẫu.

## Form khách để lại số điện thoại

Đặt `leadUrl` trong `site.config.json` là link Apps Script Web App. Trong `doPost`, xử lý `action: "lead"`:
ghi các trường `ten, sdt, nhuCau, ghiChu, tin, trang, luc` vào một tab "Khách web", rồi trả `{ "ok": true }`.
Nhánh này không kiểm tra `KHO_KEY`, vì form chạy công khai; đừng cho nó làm gì khác ngoài ghi thêm dòng.

## Đăng lên mạng (GitHub Pages)

Workflow `.github/workflows/web.yml` lấy tin kho, dựng và đăng site khi push lên `main` và 6 tiếng
một lần. Nó dùng lại secret `KNP_USER`, `KNP_PASS` đã có, và xếp hàng chung với workflow "Lấy hàng kho"
để không đăng nhập kho cùng lúc. Nếu lấy tin kho lỗi, web giữ nguyên bản cũ. Cần làm một lần:

1. Repo → **Settings → Pages → Source: GitHub Actions**. Lưu ý: GitHub Pages của repo **riêng tư**
   cần gói trả phí; nếu không, có thể chuyển sang Cloudflare Pages / Netlify trỏ vào thư mục `web/dist`.
2. (Tuỳ chọn) Dùng tên miền riêng: khai báo ở Settings → Pages và đặt biến `SITE_URL`.

# Quán Ruột

Bản đồ quán ăn và cafe riêng cho hai người, gồm TP.HCM, Hà Nội, Đà Nẵng và Nha Trang.

- `site/`: toàn bộ trang web (HTML, CSS, JavaScript thuần, không cần build).
- `scripts/`: script lấy dữ liệu bản đồ, danh sách quán có nguồn (`seed*.txt`) và kiểm thử (`t4.py`).

## Chạy thử trên máy

    python3 -m http.server 8123 -d site

Mở http://localhost:8123. Khi chạy ngoài Claude, trang xem và lọc được nhưng không lưu được quán, vì phần lưu dùng cơ sở dữ liệu của trang trên Claude (`window.claude`). Muốn chạy độc lập thì cần thay phần đó trong `site/app.js` bằng một cơ sở dữ liệu khác.

## Danh sách chung

Quán đã lưu nằm trong collection `places`. Mỗi quán có `by` (ai lưu), `ratings` và `notes` tách theo hai người: `o` là chủ trang, `g` là người được mời. Chỉ chủ trang và người có quyền Editor đọc, ghi được.

## Thêm quán gợi ý

Thêm dòng vào `scripts/seed-<thành phố>.txt`, sửa đường dẫn trong `seed2.py` cho khớp máy rồi chạy. Kết quả ghi vào `site/picks.json`.

## Nguồn

- Bản đồ và vị trí: © OpenStreetMap contributors (ODbL), Overture Maps.
- MapLibre GL JS: giấy phép BSD 3-Clause.
- Ảnh minh họa: Flickr, CC BY 2.0, tên tác giả trong `site/credits.json`.
- Thông tin quán: các bài viết công khai, đường dẫn nằm trong từng quán ở `site/picks.json`.

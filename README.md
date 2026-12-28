# Quán Ruột

Bản đồ quán ăn và cafe riêng cho hai người, gồm TP.HCM, Hà Nội, Đà Nẵng và Nha Trang.

- `docs/`: toàn bộ trang web (HTML, CSS, JavaScript thuần, không cần build).
- `scripts/`: script lấy dữ liệu bản đồ, danh sách quán có nguồn (`seed*.txt`) và kiểm thử (`t4.py`).

## Chạy thử trên máy

    python3 -m http.server 8123 -d docs

Mở http://localhost:8123.

## Lưu playlist

- Bản web công khai (GitHub Pages, thư mục `docs/`): playlist nằm trong trình duyệt của từng người, không cần tài khoản. Nút "Gửi playlist" tạo link chứa playlist, người nhận mở ra sẽ thấy ở mục "Bạn mình". Ai có link đó đều đọc được điểm và ghi chú trong playlist.
- Bản chạy trên Claude: hai người dùng chung cơ sở dữ liệu của trang (`window.claude`), thấy playlist của nhau ngay.

Trên mỗi quán, `saved`, `at`, `visits`, `ratings` và `notes` tách theo hai người: `o` là chủ trang (hoặc chủ trình duyệt), `g` là bạn mình.

## Thêm quán gợi ý

Script dùng tên thư mục `site/` cho phần web, tương ứng `docs/` ở đây. Thêm dòng vào `scripts/seed-<thành phố>.txt`, sửa đường dẫn trong `seed2.py` cho khớp máy rồi chạy. Kết quả ghi vào `docs/picks.json`.

## Nguồn

- Bản đồ và vị trí: © OpenStreetMap contributors (ODbL), Overture Maps.
- MapLibre GL JS: giấy phép BSD 3-Clause.
- Ảnh minh họa: Flickr, CC BY 2.0, tên tác giả trong `docs/credits.json`.
- Thông tin quán: các bài viết công khai, đường dẫn nằm trong từng quán ở `docs/picks.json`.

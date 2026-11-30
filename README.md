# Phòng Phỏng Vấn

Web luyện phỏng vấn theo từng vị trí và từng vòng tuyển dụng: sàng lọc CV, phỏng vấn HR, bài test, phỏng vấn chuyên môn, phỏng vấn hành vi (STAR), vòng cuối và đàm phán lương.

Trang web tĩnh (HTML, CSS, JavaScript thuần), không cần server hay cơ sở dữ liệu. Tiến độ luyện tập lưu trong trình duyệt của người dùng.

## Tính năng

- Chọn vị trí, xem toàn bộ quy trình tuyển dụng theo thứ tự các vòng.
- Mỗi vòng có: ai phỏng vấn, thời lượng, họ đánh giá gì, mẹo chuẩn bị, danh sách câu hỏi kèm "người phỏng vấn muốn biết" và gợi ý trả lời.
- Luyện từng câu, luyện cả vòng, hoặc **phỏng vấn thử trọn quy trình** (câu hỏi ngẫu nhiên từ mọi vòng).
- Đồng hồ đếm giờ, khung viết câu trả lời, checklist tự kiểm tra (STAR cho vòng hành vi), tự chấm 1–5 điểm.
- Tổng kết sau mỗi buổi, luyện lại các câu dưới 4 điểm.
- Trang Tiến độ: lịch sử các câu đã luyện và điểm.

## Chạy trên máy

Mở thẳng file `index.html` bằng trình duyệt, hoặc chạy một server tĩnh:

```bash
npx serve .
# hoặc
python3 -m http.server 8000
```

## Thêm hoặc sửa vị trí

Toàn bộ dữ liệu nằm trong 2 file:

| File | Nội dung |
| --- | --- |
| `js/data/rounds.js` | Các vòng tuyển dụng dùng chung và câu hỏi chung (HR, hành vi, vòng cuối, đàm phán lương…) |
| `js/data/positions.js` | Danh sách vị trí. Mỗi vị trí thêm câu hỏi riêng cho vòng bài test, vòng chuyên môn hoặc bất kỳ vòng nào |

Ba vị trí có sẵn (Lập trình viên, Digital Marketing, Nhân viên kinh doanh) là **ví dụ**. Cuối file `positions.js` có mẫu để sao chép khi thêm vị trí mới.

Mỗi câu hỏi có dạng:

```js
{ q: "Câu hỏi", why: "Người phỏng vấn muốn biết gì", hint: "Gợi ý trả lời", time: 120 }
```

Chỉ `q` là bắt buộc. `time` là số giây nên trả lời (mặc định 120).

## Đưa lên mạng

**Vercel hoặc Netlify (miễn phí, dùng được với repo riêng tư):**

1. Đăng nhập [vercel.com](https://vercel.com) hoặc [netlify.com](https://netlify.com) bằng GitHub.
2. Chọn *Add New Project* / *Import* → chọn repo `mock-interview`.
3. Không cần lệnh build, thư mục xuất bản là thư mục gốc. Bấm *Deploy*.
4. Mỗi lần đẩy code mới lên nhánh `main`, trang tự cập nhật. Có thể gắn tên miền riêng trong phần Domains.

**GitHub Pages:** vào *Settings → Pages*, chọn nhánh `main`, thư mục `/ (root)`. Lưu ý: tài khoản GitHub miễn phí chỉ bật được Pages cho repo công khai.

## Cấu trúc

```
index.html
css/style.css
js/app.js            # giao diện và logic
js/data/rounds.js    # các vòng dùng chung
js/data/positions.js # các vị trí
```

/*
 * DANH SÁCH VỊ TRÍ
 * ------------------------------------------------------------
 * Ba vị trí dưới đây là VÍ DỤ để thấy cấu trúc. Bạn có thể sửa,
 * xoá hoặc thêm vị trí mới bằng cách sao chép mẫu ở cuối file.
 *
 * Mỗi vị trí:
 *   id        mã viết liền, không dấu (dùng trên đường dẫn)
 *   name      tên vị trí
 *   level     cấp bậc (tuỳ chọn), ví dụ "Fresher – Senior"
 *   summary   mô tả ngắn
 *   lang      (tuỳ chọn) ngôn ngữ phỏng vấn, ví dụ "de-DE", "en-US", "vi-VN".
 *             Dùng cho giọng đọc câu hỏi và chuyển lời nói thành chữ.
 *   rounds    (tuỳ chọn) thứ tự các vòng, mặc định dùng DEFAULT_ROUND_ORDER
 *   custom    (tuỳ chọn) bổ sung cho từng vòng:
 *               { <idVòng>: { description, duration, who, evaluates, tips, questions, replace } }
 *               - questions được THÊM vào câu hỏi chung của vòng đó
 *               - đặt replace: true để chỉ dùng câu hỏi của vị trí này
 *               - có thể dùng id vòng mới (không có trong rounds.js),
 *                 khi đó phải ghi thêm name
 */
window.POSITIONS = [
  {
    id: "lap-trinh-vien",
    name: "Lập trình viên phần mềm",
    level: "Fresher – Senior",
    summary: "Phát triển web, mobile hoặc backend. Thường có bài code và vòng kỹ thuật chuyên sâu.",
    custom: {
      test: {
        description: "Bài code online 60–90 phút (thuật toán, cấu trúc dữ liệu) hoặc bài tập về nhà 2–5 ngày (xây một tính năng nhỏ).",
        questions: [
          { q: "Viết hàm kiểm tra một chuỗi có phải palindrome không, bỏ qua dấu cách và chữ hoa/thường. Giải thích độ phức tạp.", mode: "write", hint: "Dùng hai con trỏ từ hai đầu: O(n) thời gian, O(1) bộ nhớ.", time: 300 },
          { q: "Tìm hai số trong mảng có tổng bằng target. Trình bày cách làm O(n).", mode: "write", hint: "Duyệt một lần, dùng hash map lưu số đã gặp và vị trí của nó.", time: 300 },
          { q: "Thiết kế REST API cho ứng dụng quản lý công việc: liệt kê endpoint, method và mã lỗi.", mode: "write", hint: "GET/POST /tasks, GET/PATCH/DELETE /tasks/{id}; 200, 201, 400, 404, 409; phân trang, xác thực.", time: 300 },
          { q: "Với bài tập về nhà, bạn tổ chức code và viết test như thế nào?", hint: "Cấu trúc thư mục rõ ràng, README cách chạy, unit test cho logic chính, ghi chú các giả định và đánh đổi." },
        ],
      },
      tech: {
        questions: [
          { q: "Process và thread khác nhau thế nào?", hint: "Bộ nhớ riêng hay dùng chung, chi phí tạo và chuyển đổi, ví dụ thực tế." },
          { q: "PUT và PATCH khác nhau thế nào? Thế nào là idempotent?" },
          { q: "Index trong database hoạt động thế nào? Khi nào không nên tạo index?", hint: "B-tree, đọc nhanh hơn nhưng ghi chậm hơn, cột ít giá trị khác nhau, bảng nhỏ." },
          { q: "Khi nào chọn SQL, khi nào chọn NoSQL?" },
          { q: "Bạn debug một lỗi chỉ xảy ra trên production như thế nào?", hint: "Log, metrics, tái hiện lỗi, thu hẹp phạm vi, rollback nếu cần, viết test để lỗi không lặp lại." },
          { q: "Giải thích các nguyên tắc SOLID kèm ví dụ." },
          { q: "Thiết kế hệ thống rút gọn link (URL shortener).", hint: "Sinh mã ngắn, lưu trữ, cache cho lượt đọc nhiều, chống trùng, mở rộng.", time: 300 },
          { q: "Khi nào nên dùng cache? Cache có những vấn đề gì?", hint: "Dữ liệu cũ, làm mới cache, quá nhiều request cùng lúc khi cache hết hạn." },
          { q: "Git merge và rebase khác nhau thế nào?" },
          { q: "Bạn phòng tránh SQL injection và XSS như thế nào?" },
        ],
      },
    },
  },

  {
    id: "marketing",
    name: "Digital Marketing",
    level: "Junior – Manager",
    summary: "Lên kế hoạch và chạy chiến dịch trên các kênh số. Thường có case lên kế hoạch và thuyết trình.",
    custom: {
      test: {
        description: "Case lên kế hoạch chiến dịch trong 2–3 ngày, sau đó thuyết trình 15 phút.",
        questions: [
          { q: "Lên kế hoạch ra mắt một sản phẩm trà sữa mới với ngân sách 100 triệu đồng trong 1 tháng.", hint: "Mục tiêu → khách hàng mục tiêu → thông điệp → kênh và phân bổ ngân sách → lịch triển khai → chỉ số đo lường.", time: 300 },
          { q: "Chiến dịch quảng cáo Facebook có CPA tăng gấp đôi so với tuần trước. Bạn xử lý thế nào?", hint: "Kiểm tra tần suất hiển thị, mẫu quảng cáo đã cũ, tệp đối tượng, trang đích, mùa vụ, đối thủ." },
          { q: "Viết 3 tiêu đề quảng cáo cho một khóa học tiếng Anh online.", mode: "write" },
        ],
      },
      tech: {
        questions: [
          { q: "Phễu marketing là gì? Bạn áp dụng nó như thế nào?" },
          { q: "Giải thích các chỉ số CTR, CPC, CPA, ROAS, CAC, LTV." },
          { q: "Bạn xác định chân dung khách hàng mục tiêu như thế nào?" },
          { q: "Kể về chiến dịch thành công nhất bạn từng làm, kèm con số kết quả.", time: 180 },
          { q: "Bạn phân bổ ngân sách giữa các kênh như thế nào?" },
          { q: "Làm sao đo hiệu quả của hoạt động xây dựng thương hiệu?" },
          { q: "Thương hiệu gặp khủng hoảng trên mạng xã hội. Bạn xử lý thế nào?" },
        ],
      },
    },
  },

  {
    id: "kinh-doanh",
    name: "Nhân viên kinh doanh",
    level: "Mọi cấp bậc",
    summary: "Tìm kiếm khách hàng, tư vấn và chốt đơn. Thường có vòng đóng vai bán hàng.",
    custom: {
      test: {
        name: "Đóng vai bán hàng",
        description: "Người phỏng vấn đóng vai khách hàng, bạn tư vấn và chốt đơn ngay tại chỗ.",
        questions: [
          { q: "Hãy bán cho tôi cây bút này.", hint: "Hỏi nhu cầu trước khi giới thiệu, nói lợi ích thay vì tính năng, chủ động đề nghị chốt.", time: 180 },
          { q: "Khách nói: “Giá bên bạn đắt hơn đối thủ.” Bạn trả lời thế nào?", hint: "Đồng cảm, hỏi khách so sánh với gói nào, làm rõ giá trị khác biệt, chia nhỏ chi phí." },
          { q: "Gọi điện lần đầu cho một khách hàng doanh nghiệp: mở lời trong 30 giây.", time: 30 },
          { q: "Khách nói: “Để anh suy nghĩ thêm.” Bạn làm gì tiếp theo?" },
        ],
      },
      tech: {
        name: "Phỏng vấn nghiệp vụ bán hàng",
        questions: [
          { q: "Quy trình bán hàng của bạn gồm những bước nào?" },
          { q: "Bạn tìm kiếm khách hàng mới bằng cách nào?" },
          { q: "Kể về hợp đồng lớn nhất bạn từng chốt được.", time: 180 },
          { q: "Khi không đạt chỉ tiêu tháng, bạn làm gì?" },
          { q: "Bạn quản lý danh sách khách hàng và cơ hội bán hàng như thế nào?" },
          { q: "Làm sao để không nản khi bị từ chối liên tục?" },
        ],
      },
    },
  },

  /* ---------- MẪU ĐỂ THÊM VỊ TRÍ MỚI (bỏ dấu /* và *\/ để dùng) ----------
  {
    id: "ma-vi-tri",
    name: "Tên vị trí",
    level: "Cấp bậc",
    summary: "Mô tả ngắn về công việc và quy trình tuyển dụng.",
    rounds: ["cv", "hr", "test", "tech", "beh", "final", "offer"],
    custom: {
      test: {
        description: "Mô tả bài test của vị trí này.",
        questions: [
          { q: "Câu hỏi", why: "Họ muốn biết gì", hint: "Gợi ý trả lời", time: 120 },
        ],
      },
      tech: {
        questions: [
          { q: "Câu hỏi chuyên môn" },
        ],
      },
    },
  },
  ------------------------------------------------------------------------ */
];

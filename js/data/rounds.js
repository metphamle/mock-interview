/*
 * CÁC VÒNG TUYỂN DỤNG DÙNG CHUNG
 * ------------------------------------------------------------
 * Mỗi vòng có:
 *   id          mã vòng (dùng trong positions.js)
 *   name        tên vòng
 *   who         ai thường phỏng vấn
 *   duration    thời lượng thường gặp
 *   description mô tả ngắn
 *   evaluates   họ đánh giá điều gì
 *   tips        mẹo chuẩn bị
 *   questions   danh sách câu hỏi: { q, why, hint, time }
 *                 q    câu hỏi
 *                 why  người phỏng vấn muốn biết điều gì (tuỳ chọn)
 *                 hint gợi ý cách trả lời (tuỳ chọn)
 *                 time số giây nên trả lời (tuỳ chọn, mặc định 120)
 *                 mode "write" nếu là bài viết; mặc định là luyện nói
 *   mode        (tuỳ chọn) đặt "write" để cả vòng là bài viết
 *
 * Vị trí cụ thể (positions.js) có thể thêm câu hỏi hoặc ghi đè
 * thông tin của từng vòng.
 */
window.ROUNDS = {
  cv: {
    name: "Sàng lọc hồ sơ (CV)",
    who: "Chuyên viên tuyển dụng, hệ thống lọc CV (ATS)",
    duration: "3–10 ngày sau khi nộp",
    description:
      "Nhà tuyển dụng đọc CV trong khoảng 30 giây để quyết định có gọi phỏng vấn hay không. Vòng này không hỏi trực tiếp, nhưng mọi câu trong CV đều có thể bị hỏi lại ở các vòng sau.",
    evaluates: [
      "Kinh nghiệm và kỹ năng khớp với mô tả công việc (JD)",
      "Thành tích cụ thể, có số liệu",
      "CV rõ ràng, không lỗi chính tả, dài 1–2 trang",
    ],
    tips: [
      "Chỉnh CV theo từng JD, dùng đúng từ khoá trong JD.",
      "Viết thành tích theo công thức: động từ + việc đã làm + kết quả đo được.",
      "Đặt tên file dạng HoTen_ViTri.pdf và gửi bản PDF.",
      "Chuẩn bị sẵn câu chuyện cho từng dòng trong CV.",
    ],
    questions: [
      {
        q: "Hãy giới thiệu về bản thân trong khoảng 1 phút.",
        why: "Khả năng tóm tắt và mức độ phù hợp với vị trí.",
        hint: "Hiện tại (đang làm gì) → Quá khứ (kinh nghiệm liên quan nhất, 1–2 thành tích) → Tương lai (vì sao muốn vị trí này).",
        time: 60,
      },
      {
        q: "Thành tích nào trong CV bạn tự hào nhất? Kể chi tiết.",
        why: "Thành tích có thật không và bạn đóng góp phần nào.",
        hint: "Nêu bối cảnh, việc chính bạn làm, con số kết quả, và điều bạn học được.",
      },
      {
        q: "CV của bạn có khoảng thời gian không đi làm. Bạn đã làm gì trong thời gian đó?",
        why: "Có điều gì đáng lo ngại không, và bạn có trung thực không.",
        hint: "Nói thẳng lý do, nhấn vào việc bạn đã học hoặc chuẩn bị gì, rồi chuyển sang lý do bạn sẵn sàng cho công việc này.",
      },
      {
        q: "Vì sao bạn chuyển việc nhiều lần trong thời gian ngắn?",
        why: "Bạn có gắn bó lâu dài được không.",
        hint: "Giải thích ngắn gọn, không chê công ty cũ, cho thấy mỗi lần chuyển đều có định hướng và bạn đang tìm nơi gắn bó.",
      },
      {
        q: "Viết 3 gạch đầu dòng thành tích cho công việc gần nhất của bạn.",
        why: "Tự luyện cách viết CV.",
        hint: "Ví dụ: “Giảm 30% thời gian làm báo cáo tuần bằng cách tự động hoá file Excel.”",
        mode: "write",
        time: 180,
      },
    ],
  },

  hr: {
    name: "Phỏng vấn sàng lọc với HR",
    who: "Chuyên viên tuyển dụng",
    duration: "15–30 phút, thường qua điện thoại hoặc online",
    description:
      "Cuộc gọi ngắn để kiểm tra thông tin cơ bản, động lực, mức lương mong muốn và thời gian có thể bắt đầu.",
    evaluates: [
      "Thái độ và khả năng giao tiếp",
      "Động lực ứng tuyển, hiểu biết về công ty",
      "Mức lương mong muốn có nằm trong ngân sách",
      "Thời gian có thể nhận việc",
    ],
    tips: [
      "Tìm hiểu công ty: sản phẩm, khách hàng, tin tức gần đây.",
      "Chuẩn bị khoảng lương mong muốn dựa trên mặt bằng thị trường.",
      "Ngồi ở nơi yên tĩnh, có sẵn CV và JD trước mặt.",
      "Cuối cuộc gọi, hỏi về các vòng tiếp theo và thời gian phản hồi.",
    ],
    questions: [
      {
        q: "Vì sao bạn ứng tuyển vị trí này?",
        why: "Bạn có động lực thật hay chỉ nộp đại trà.",
        hint: "Nói về điểm của công việc khớp với kỹ năng và định hướng của bạn, kèm một điều cụ thể về công ty.",
      },
      {
        q: "Vì sao bạn muốn rời công ty hiện tại?",
        why: "Có vấn đề gì sẽ lặp lại ở đây không.",
        hint: "Tập trung vào điều bạn muốn hướng tới (cơ hội học, trách nhiệm lớn hơn), không chê công ty cũ.",
      },
      {
        q: "Bạn biết gì về công ty chúng tôi?",
        why: "Bạn đã chuẩn bị kỹ chưa.",
        hint: "Sản phẩm/dịch vụ chính, khách hàng, một tin tức hoặc thành tựu gần đây, và vì sao điều đó thu hút bạn.",
      },
      {
        q: "Mức lương mong muốn của bạn là bao nhiêu?",
        why: "Kỳ vọng có nằm trong ngân sách không.",
        hint: "Đưa một khoảng dựa trên mặt bằng thị trường, nói rõ gross hay net, và cho thấy bạn sẵn sàng trao đổi khi hiểu rõ phúc lợi.",
        time: 60,
      },
      {
        q: "Khi nào bạn có thể bắt đầu đi làm?",
        why: "Thời gian bàn giao và nghỉ việc.",
        hint: "Nêu thời gian báo nghỉ theo hợp đồng hiện tại, cho thấy bạn có trách nhiệm bàn giao.",
        time: 45,
      },
      {
        q: "Điểm mạnh lớn nhất của bạn là gì?",
        why: "Bạn có tự nhận thức và điểm mạnh có liên quan đến công việc không.",
        hint: "Chọn 1–2 điểm mạnh liên quan đến JD, mỗi điểm kèm một ví dụ ngắn có kết quả.",
      },
      {
        q: "Điểm yếu của bạn là gì?",
        why: "Sự trung thực và khả năng tự cải thiện.",
        hint: "Chọn điểm yếu thật nhưng không phải kỹ năng cốt lõi của vị trí, nói rõ bạn đang khắc phục thế nào và tiến bộ ra sao.",
      },
      {
        q: "Bạn thấy mình ở đâu sau 3–5 năm nữa?",
        why: "Định hướng của bạn có khớp với lộ trình ở công ty không.",
        hint: "Nói về kỹ năng và mức trách nhiệm bạn muốn đạt, gắn với con đường phát triển trong lĩnh vực này.",
      },
      {
        q: "Bạn đang ứng tuyển ở những nơi nào khác?",
        why: "Mức độ cạnh tranh và độ nghiêm túc của bạn.",
        hint: "Có thể nói đang trao đổi với vài nơi cùng lĩnh vực mà không cần nêu tên, và nhấn mạnh vì sao vị trí này là ưu tiên.",
        time: 60,
      },
      {
        q: "Bạn có sẵn sàng làm thêm giờ hoặc đi công tác không?",
        why: "Mức độ linh hoạt.",
        hint: "Trả lời trung thực, cho thấy bạn linh hoạt khi công việc cần và hỏi lại tần suất thường gặp.",
        time: 60,
      },
      {
        q: "Hãy kể về công việc hiện tại của bạn.",
        why: "Phạm vi trách nhiệm và mức độ liên quan.",
        hint: "Vai trò, quy mô nhóm, 2–3 trách nhiệm chính, một thành tích nổi bật.",
      },
      {
        q: "Môi trường làm việc lý tưởng của bạn như thế nào?",
        why: "Bạn có hợp với văn hoá công ty không.",
        hint: "Mô tả điều thật sự quan trọng với bạn và liên hệ với những gì bạn biết về công ty.",
      },
    ],
  },

  test: {
    name: "Bài kiểm tra / bài tập",
    who: "Trưởng nhóm chuyên môn",
    duration: "45 phút – vài ngày, tuỳ vị trí",
    description:
      "Bài test năng lực hoặc bài tập tình huống để kiểm tra bạn làm được việc thật. Nội dung cụ thể phụ thuộc vào từng vị trí.",
    evaluates: [
      "Kiến thức chuyên môn",
      "Cách tiếp cận và tư duy giải quyết vấn đề",
      "Chất lượng và cách trình bày kết quả",
    ],
    tips: [
      "Hỏi rõ yêu cầu, thời hạn và tiêu chí chấm trước khi làm.",
      "Ghi lại giả định của bạn khi đề bài chưa rõ.",
      "Nộp đúng hạn, trình bày gọn, có phần tóm tắt.",
    ],
    questions: [],
  },

  tech: {
    name: "Phỏng vấn chuyên môn",
    who: "Trưởng nhóm, chuyên gia trong lĩnh vực",
    duration: "45–90 phút",
    description:
      "Đào sâu kiến thức chuyên môn, kinh nghiệm thực tế và cách bạn giải quyết vấn đề trong công việc.",
    evaluates: [
      "Kiến thức nền tảng vững",
      "Kinh nghiệm thực tế, ví dụ cụ thể",
      "Cách suy nghĩ khi gặp vấn đề mới",
    ],
    tips: [
      "Nói to suy nghĩ của mình khi giải quyết vấn đề.",
      "Không biết thì nói thật, rồi trình bày cách bạn sẽ tìm ra câu trả lời.",
      "Gắn câu trả lời với dự án bạn đã làm.",
    ],
    questions: [
      {
        q: "Hãy kể về dự án khó nhất bạn từng làm trong lĩnh vực này.",
        why: "Độ sâu kinh nghiệm và vai trò thật của bạn.",
        hint: "Bối cảnh, khó khăn chính, bạn đã làm gì (nói “tôi”, không chỉ “chúng tôi”), kết quả có số liệu.",
        time: 180,
      },
      {
        q: "Bạn cập nhật kiến thức chuyên môn bằng cách nào?",
        why: "Khả năng tự học.",
        hint: "Kể nguồn cụ thể và một điều mới gần đây bạn đã học rồi áp dụng.",
      },
    ],
  },

  beh: {
    name: "Phỏng vấn hành vi (STAR)",
    who: "Quản lý trực tiếp, trưởng nhóm",
    duration: "30–60 phút",
    description:
      "Hỏi về các tình huống bạn đã thực sự trải qua để đoán cách bạn sẽ làm việc trong tương lai. Trả lời theo cấu trúc STAR.",
    evaluates: [
      "Cách xử lý mâu thuẫn, áp lực, thất bại",
      "Tinh thần trách nhiệm và chủ động",
      "Làm việc nhóm và giao tiếp",
    ],
    tips: [
      "STAR: Tình huống (Situation) → Nhiệm vụ (Task) → Hành động (Action) → Kết quả (Result).",
      "Chuẩn bị trước 6–8 câu chuyện thật, mỗi câu dùng được cho nhiều câu hỏi.",
      "Dành phần lớn thời gian cho Hành động và Kết quả.",
      "Kết thúc bằng bài học bạn rút ra.",
    ],
    questions: [
      { q: "Kể về lần bạn gặp mâu thuẫn với đồng nghiệp và cách bạn giải quyết.", why: "Khả năng xử lý xung đột một cách chuyên nghiệp." },
      { q: "Kể về một thất bại và bạn đã học được gì.", why: "Sự trung thực và khả năng rút kinh nghiệm." },
      { q: "Kể về lần bạn phải làm việc dưới áp lực deadline rất gắt.", why: "Cách bạn sắp xếp ưu tiên khi bị áp lực." },
      { q: "Kể về lần bạn không đồng ý với quyết định của cấp trên.", why: "Bạn có dám góp ý và góp ý có khéo không." },
      { q: "Kể về lần bạn chủ động làm việc vượt ngoài trách nhiệm của mình.", why: "Tinh thần chủ động." },
      { q: "Kể về lần bạn phải học một thứ mới rất nhanh.", why: "Tốc độ học và cách học." },
      { q: "Kể về lần bạn mắc lỗi trong công việc và cách bạn khắc phục.", why: "Tinh thần trách nhiệm." },
      { q: "Kể về lần bạn thuyết phục người khác làm theo ý tưởng của mình.", why: "Khả năng ảnh hưởng." },
      { q: "Kể về lần bạn phải xử lý nhiều việc gấp cùng lúc.", why: "Cách sắp xếp ưu tiên." },
      { q: "Kể về lần bạn nhận phản hồi tiêu cực.", why: "Bạn tiếp nhận góp ý thế nào." },
      { q: "Kể về lần bạn dẫn dắt một nhóm hoặc một dự án.", why: "Tố chất lãnh đạo." },
      { q: "Kể về lần bạn làm việc với khách hàng hoặc đối tác khó tính.", why: "Sự kiên nhẫn và kỹ năng giao tiếp." },
    ],
  },

  final: {
    name: "Phỏng vấn vòng cuối",
    who: "Trưởng phòng, giám đốc",
    duration: "30–60 phút",
    description:
      "Người ra quyết định cuối cùng đánh giá mức độ phù hợp với văn hoá, tầm nhìn và cam kết lâu dài.",
    evaluates: [
      "Phù hợp với văn hoá và giá trị của công ty",
      "Tầm nhìn và cam kết lâu dài",
      "Cách bạn đặt câu hỏi và suy nghĩ ở mức tổng thể",
    ],
    tips: [
      "Tìm hiểu người phỏng vấn (vai trò, phát biểu gần đây) nếu có thể.",
      "Chuẩn bị 3–5 câu hỏi sâu để hỏi lại.",
      "Tóm tắt lại vì sao bạn phù hợp ở cuối buổi.",
    ],
    questions: [
      {
        q: "Vì sao chúng tôi nên chọn bạn thay vì các ứng viên khác?",
        why: "Bạn có hiểu giá trị riêng của mình không.",
        hint: "3 lý do ngắn gọn: kỹ năng khớp nhu cầu, kết quả đã chứng minh, động lực với công ty này.",
      },
      {
        q: "Bạn sẽ làm gì trong 30, 60 và 90 ngày đầu tiên?",
        why: "Bạn có kế hoạch và hiểu công việc không.",
        hint: "30 ngày: học và làm quen. 60 ngày: đóng góp những việc đầu tiên. 90 ngày: tự chủ, có kết quả đo được.",
        time: 180,
      },
      { q: "Giá trị nào quan trọng nhất với bạn trong công việc?", why: "Độ phù hợp văn hoá." },
      {
        q: "Bạn có câu hỏi nào cho chúng tôi không?",
        why: "Mức độ quan tâm và tư duy của bạn.",
        hint: "Hỏi về kỳ vọng trong 3 tháng đầu, thử thách lớn nhất của nhóm, cách đánh giá hiệu quả, lộ trình phát triển. Tránh hỏi về lương ở vòng này nếu chưa được nhắc tới.",
      },
      { q: "Điều gì có thể khiến bạn rời công ty sau khi được nhận?", why: "Rủi ro nghỉ việc." },
      { q: "Hãy mô tả người quản lý lý tưởng của bạn.", why: "Bạn có hợp với cách quản lý ở đây không." },
      { q: "Bạn đánh giá thế nào về ngành của chúng tôi hiện nay?", why: "Hiểu biết về thị trường." },
      { q: "Nếu bạn không đạt chỉ tiêu trong quý đầu tiên, bạn sẽ làm gì?", why: "Cách phản ứng khi chưa thành công." },
    ],
  },

  offer: {
    name: "Đàm phán lương & nhận offer",
    who: "HR, quản lý tuyển dụng",
    duration: "1–2 cuộc trao đổi",
    description:
      "Thống nhất mức lương, phúc lợi và ngày bắt đầu. Đây là lúc bạn có nhiều quyền đàm phán nhất.",
    evaluates: ["Kỳ vọng hợp lý so với thị trường", "Sự chuyên nghiệp khi đàm phán"],
    tips: [
      "Hỏi rõ lương gross hay net, thưởng, bảo hiểm, lương thử việc, số ngày phép.",
      "Không nhận lời ngay. Xin 1–3 ngày để cân nhắc.",
      "Đàm phán dựa trên giá trị bạn mang lại và mặt bằng thị trường, không dựa vào nhu cầu cá nhân.",
      "Yêu cầu offer bằng văn bản (email hoặc thư mời).",
    ],
    questions: [
      { q: "Mức lương hiện tại của bạn là bao nhiêu?", hint: "Có thể nói thật, hoặc chuyển sang mức bạn mong muốn cho vị trí mới dựa trên trách nhiệm và thị trường.", time: 60 },
      { q: "Mức offer này thấp hơn kỳ vọng của bạn. Bạn nghĩ sao?", hint: "Cảm ơn, nêu mức mong muốn kèm lý do cụ thể, hỏi xem có linh hoạt ở lương hay phúc lợi khác không." },
      { q: "Nếu chúng tôi không thể tăng lương, bạn có cân nhắc phúc lợi khác không?", hint: "Nghĩ trước về thưởng ký hợp đồng, xét tăng lương sớm sau 6 tháng, ngày phép, làm từ xa, ngân sách đào tạo." },
      { q: "Bạn có đang nhận offer nào khác không?", hint: "Trả lời trung thực, không dùng offer khác để gây áp lực quá mức." , time: 60 },
      { q: "Luyện tập: Hãy đề nghị tăng mức offer thêm 10–15% một cách lịch sự.", hint: "Cảm ơn → khẳng định mong muốn gia nhập → nêu con số → lý do (kinh nghiệm, kết quả, thị trường) → hỏi khả năng điều chỉnh." },
    ],
  },
};

/* Thứ tự vòng mặc định nếu vị trí không khai báo riêng */
window.DEFAULT_ROUND_ORDER = ["cv", "hr", "test", "tech", "beh", "final", "offer"];

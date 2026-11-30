/*
 * CÂU HỎI CÁ NHÂN DỰA TRÊN CV
 * ------------------------------------------------------------
 * Vòng này được thêm vào MỌI vị trí, ngay sau vòng "Sàng lọc hồ sơ".
 * Chứa thông tin cá nhân: giữ repo ở chế độ riêng tư, hoặc xoá file
 * này (và dòng <script> tương ứng trong index.html) trước khi công khai.
 *
 * q   câu hỏi bằng tiếng Đức (như phỏng vấn thật)
 * vi  bản dịch tiếng Việt
 */
window.PERSONAL_ROUND = {
  id: "ve-ban",
  after: "cv",
  name: "Câu hỏi về CV của bạn",
  who: "Mọi vòng: HR, quản lý trực tiếp, vòng cuối",
  duration: "Xuất hiện xuyên suốt quá trình",
  description:
    "Những câu người phỏng vấn ở Đức rất có thể sẽ hỏi khi đọc CV của bạn: ngành luật nhưng làm kinh doanh, vừa học vừa làm từ xa ở Hà Nội, vai trò quản lý cửa hàng. Câu hỏi bằng tiếng Đức, kèm bản dịch và gợi ý.",
  evaluates: [
    "Câu chuyện nghề nghiệp có mạch lạc không",
    "Thành tích trong CV có thật và có số liệu không",
    "Trình độ tiếng Đức khi nói tự nhiên",
  ],
  tips: [
    "CV chưa có con số (quy mô team, vượt chỉ tiêu bao nhiêu %). Hãy chuẩn bị sẵn các con số này, vì chắc chắn sẽ bị hỏi.",
    "Chuẩn bị một câu nối ngắn giải thích vì sao học Luật rồi làm kinh doanh và quản lý.",
    "Luyện trả lời thành tiếng bằng tiếng Đức, rồi ghi lại ý chính vào ô trả lời.",
  ],
  questions: [
    {
      q: "Erzählen Sie uns bitte etwas über sich.",
      vi: "Hãy giới thiệu về bản thân.",
      why: "Bạn có kể được một câu chuyện nghề nghiệp mạch lạc trong khoảng 1–2 phút không.",
      hint: "Học vấn: LL.B. tại Leibniz Universität Hannover (IT-Recht, geistiges Eigentum) → Kinh nghiệm: gần 3 năm Vertriebsleiterin ở Phoenix (remote), vượt chỉ tiêu 4 quý liên tiếp → Hiện tại: Filialleiterin ở Comebuy, quản lý đội ngũ → Vì sao bạn muốn vị trí này.",
      time: 120,
    },
    {
      q: "Sie haben Jura studiert, arbeiten aber im Vertrieb und als Filialleiterin. Warum?",
      vi: "Bạn học Luật nhưng lại làm kinh doanh và quản lý cửa hàng. Vì sao?",
      why: "Bạn có định hướng rõ ràng hay chỉ làm tạm.",
      hint: "Biến điểm này thành lợi thế: tư duy pháp lý và phân tích kết hợp kinh nghiệm thực tế về kinh doanh và quản lý người. Nói rõ bạn đang hướng tới đâu và vị trí này nằm ở đâu trên con đường đó.",
    },
    {
      q: "Haben Sie das Erste Staatsexamen? Was ist der Unterschied zu Ihrem LL.B.?",
      vi: "Bạn có bằng Staatsexamen thứ nhất không? Bằng LL.B. của bạn khác gì?",
      why: "Ở Đức, nhà tuyển dụng thường so sánh LL.B. với Staatsexamen.",
      hint: "Trả lời thẳng: LL.B. là bằng cử nhân luật thiên về luật kinh tế và doanh nghiệp, không dẫn tới nghề luật sư hay thẩm phán. Nhấn vào những gì bằng này giúp bạn làm tốt ở vị trí đang ứng tuyển (hợp đồng, bảo vệ dữ liệu, sở hữu trí tuệ…).",
    },
    {
      q: "Von 2021 bis 2023 haben Sie remote als Vertriebsleiterin in Hanoi gearbeitet und gleichzeitig studiert. Wie haben Sie das organisiert?",
      vi: "Từ 2021 đến 2023 bạn làm trưởng phòng kinh doanh từ xa cho công ty ở Hà Nội trong khi vẫn đi học. Bạn sắp xếp thế nào?",
      why: "Khả năng tự quản lý thời gian, và việc học có bị ảnh hưởng không.",
      hint: "Nêu cụ thể: lệch múi giờ 5–6 tiếng, lịch làm việc cố định, công cụ bạn dùng, cách bạn báo cáo kết quả. Có thể nhắc rằng bạn vẫn hoàn thành năm Erasmus và tốt nghiệp đúng tiến độ.",
      time: 150,
    },
    {
      q: "Sie haben die Vertriebsziele in vier aufeinanderfolgenden Quartalen übertroffen. Wie genau haben Sie das erreicht?",
      vi: "Bạn đã vượt chỉ tiêu kinh doanh 4 quý liên tiếp. Cụ thể bạn đã làm thế nào?",
      why: "Thành tích có thật không và bạn đóng góp phần nào.",
      hint: "Trả lời theo STAR và có con số: chỉ tiêu là bao nhiêu, vượt bao nhiêu %, bạn đã phân tích dữ liệu gì và thay đổi chiến lược ra sao.",
      time: 150,
    },
    {
      q: "Welche KPIs haben Sie analysiert und welche Entscheidungen haben Sie daraus abgeleitet?",
      vi: "Bạn đã phân tích những KPI nào và đưa ra quyết định gì từ đó?",
      why: "Bạn có thật sự làm việc với dữ liệu không.",
      hint: "Kể 2–3 KPI cụ thể (doanh thu theo khu vực, tỷ lệ chốt đơn, giá trị đơn trung bình…) và một quyết định cụ thể bạn đã đưa ra nhờ chúng.",
    },
    {
      q: "Wie groß ist Ihr Team bei Comebuy und wie planen Sie die Schichten?",
      vi: "Đội ngũ của bạn ở Comebuy có bao nhiêu người và bạn xếp ca thế nào?",
      why: "Quy mô trách nhiệm quản lý thật của bạn.",
      hint: "Nêu con số cụ thể (CV chỉ ghi “mehrköpfiges Team”). Mô tả cách bạn xếp ca, xử lý khi có người nghỉ đột xuất, và công cụ bạn dùng.",
    },
    {
      q: "Wie gehen Sie mit einem Mitarbeiter um, der wiederholt zu spät kommt?",
      vi: "Bạn xử lý thế nào với một nhân viên liên tục đi muộn?",
      why: "Phong cách quản lý và cách xử lý vấn đề con người.",
      hint: "Nếu có ví dụ thật ở Comebuy thì kể theo STAR: nói chuyện riêng, tìm hiểu nguyên nhân, thống nhất kỳ vọng, theo dõi và kết quả.",
    },
    {
      q: "Wie arbeiten Sie neue Mitarbeitende ein?",
      vi: "Bạn đào tạo nhân viên mới như thế nào?",
      hint: "Mô tả quy trình onboarding bạn đang làm: ngày đầu, tuần đầu, tài liệu hoặc checklist, cách kiểm tra người mới đã nắm việc.",
    },
    {
      q: "Was war Ihre größte Herausforderung als Filialleiterin?",
      vi: "Thử thách lớn nhất của bạn khi làm quản lý cửa hàng là gì?",
      hint: "Chọn một thử thách thật, tập trung vào việc bạn đã làm và kết quả, kết thúc bằng bài học.",
    },
    {
      q: "Warum möchten Sie Ihre aktuelle Stelle bei Comebuy verlassen?",
      vi: "Vì sao bạn muốn rời công việc hiện tại ở Comebuy?",
      hint: "Hướng về phía trước: sau khi tốt nghiệp bạn muốn một vị trí toàn thời gian dùng được cả kiến thức chuyên môn lẫn kinh nghiệm quản lý. Không chê công ty hiện tại.",
    },
    {
      q: "Was haben Sie während Ihres Erasmus-Jahres in Szeged gelernt?",
      vi: "Bạn học được gì trong năm Erasmus ở Szeged?",
      hint: "Khả năng thích nghi với môi trường mới, làm việc với người từ nhiều nước, kiến thức về chính trị và luật châu Âu. Có thể nhắc bạn biết thêm một chút tiếng Hungary.",
    },
    {
      q: "Wie schätzen Sie Ihre Deutsch- und Englischkenntnisse ein?",
      vi: "Bạn đánh giá trình độ tiếng Đức và tiếng Anh của mình thế nào?",
      why: "Ở Đức câu này hay được hỏi, đôi khi người phỏng vấn chuyển sang tiếng Anh giữa chừng để kiểm tra.",
      hint: "Nêu cấp độ hoặc chứng chỉ cụ thể nếu có, kèm bằng chứng: học đại học bằng tiếng Đức, làm việc hằng ngày bằng tiếng Đức. Luyện thêm câu này bằng tiếng Anh.",
      time: 90,
    },
    {
      q: "Wie gut beherrschen Sie MS Office, insbesondere Excel?",
      vi: "Bạn sử dụng MS Office, đặc biệt là Excel, tốt đến mức nào?",
      hint: "Nêu cụ thể những gì bạn đã làm: pivot table, SVERWEIS/XVERWEIS, biểu đồ, báo cáo KPI. Tránh chỉ nói “sehr gut”.",
      time: 90,
    },
    {
      q: "Benötigen Sie eine Arbeitserlaubnis? Wie ist Ihr Aufenthaltsstatus?",
      vi: "Bạn có cần giấy phép lao động không? Tình trạng cư trú của bạn thế nào?",
      why: "Nhà tuyển dụng muốn biết họ có phải làm thủ tục gì không.",
      hint: "Trả lời ngắn và tự tin: loại giấy phép hiện tại, thời hạn, và việc chuyển sang giấy phép lao động sau khi có hợp đồng. Kiểm tra lại thông tin với Ausländerbehörde trước khi phỏng vấn.",
      time: 60,
    },
    {
      q: "Wann könnten Sie bei uns anfangen? Welche Kündigungsfrist haben Sie?",
      vi: "Khi nào bạn có thể bắt đầu? Thời hạn báo nghỉ của bạn là bao lâu?",
      hint: "Xem hợp đồng hiện tại để biết Kündigungsfrist chính xác và nêu ngày sớm nhất bạn có thể bắt đầu.",
      time: 45,
    },
    {
      q: "Was sind Ihre Gehaltsvorstellungen?",
      vi: "Mức lương mong muốn của bạn là bao nhiêu?",
      why: "Ở Đức, lương thường được nói theo tổng thu nhập trước thuế cả năm (Bruttojahresgehalt).",
      hint: "Đưa một con số hoặc khoảng hẹp theo Brutto/năm, dựa trên khảo sát lương (Stepstone, Glassdoor, bảng lương theo Tarif nếu có). Nhiều tin tuyển dụng ở Đức yêu cầu ghi sẵn mức này trong hồ sơ.",
      time: 60,
    },
  ],
};

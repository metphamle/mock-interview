/*
 * VỊ TRÍ: Sachbearbeiter:in Leistungsgewährung
 * Jobcenter team.arbeit.hamburg — Auswahltag 07.12.2026
 * ------------------------------------------------------------
 * Câu hỏi bằng tiếng Đức (q), bản dịch tiếng Việt (vi), gợi ý tiếng Việt (hint).
 * Thông tin luật: tình trạng tháng 11/2026, sau cải cách "Neue Grundsicherung"
 * (có hiệu lực chính từ 01.07.2026). Các con số nên kiểm tra lại trên
 * gesetze-im-internet.de và Fachliche Weisungen của Bundesagentur für Arbeit.
 */
window.POSITIONS = window.POSITIONS || [];
window.POSITIONS.unshift({
  id: "jobcenter-leistungsgewaehrung",
  name: "Sachbearbeiter:in Leistungsgewährung",
  level: "Jobcenter team.arbeit.hamburg · EGr. 9b TV-L",
  lang: "de-DE", // ngôn ngữ phỏng vấn: dùng cho giọng đọc câu hỏi và nhận dạng lời nói
  summary:
    "Xét duyệt hồ sơ trợ cấp theo SGB II, ra quyết định, tư vấn khách hàng. Auswahltag ngày 07.12.2026, 08:00–16:30 tại Hammerbrookstraße 75, Hamburg.",
  rounds: ["jd", "ve-ban", "vorstellung", "fall", "rollenspiel", "gruppe", "interview", "klassisch", "sgb", "offer"],
  custom: {
    /* ---------------------------------------------------------- */
    jd: {
      name: "Lưu ý về JD",
      who: "Tự đọc trước ngày tuyển chọn",
      duration: "Đọc 15 phút",
      description:
        "Phân tích tin tuyển dụng: họ yêu cầu gì, bạn đáp ứng thế nào, mỗi nhiệm vụ dùng luật nào, và những giấy tờ cần chuẩn bị. Dùng các từ khoá ở đây khi trả lời phỏng vấn.",
      evaluates: [],
      tips: [
        "Bằng Luật của bạn đáp ứng đúng yêu cầu bắt buộc. Nói rõ điều này khi giới thiệu.",
        "Điểm cần bù: chưa có kinh nghiệm ở cơ quan nhà nước. Hãy chuẩn bị câu trả lời cho điểm này (xem phần Câu hỏi kinh điển).",
        "Giấy xác nhận công việc (Arbeitszeugnis) từ Phoenix được cấp khoảng 11/2023, nên giờ đã gần quá 3 năm. Hãy xin giấy xác nhận tạm thời (Zwischenzeugnis) ở Comebuy.",
      ],
      replace: true,
      notes: [
        {
          title: "Yêu cầu bắt buộc và hồ sơ của bạn",
          items: [
            { t: "Bằng cấp", de: "Hochschulabschluss (Bachelor) in einer rechts-, wirtschafts- oder verwaltungswissenschaftlichen Fachrichtung", vi: "Đạt: LL.B., Leibniz Universität Hannover (07/2025). Mang theo bằng và bảng điểm." },
            { t: "Hướng khác", de: "Ausbildung + 3 Jahre Berufserfahrung / Beamtenlaufbahn", vi: "Không áp dụng với bạn. Bạn sẽ là nhân viên hợp đồng theo TV-L (Tarifbeschäftigte), không phải công chức (Beamtin)." },
          ],
        },
        {
          title: "Điểm cộng (Vorteilhaft) và bằng chứng của bạn",
          items: [
            { t: "Làm việc độc lập", de: "selbstständige Arbeitsweise", vi: "Gần 3 năm làm từ xa cho Phoenix, tự tổ chức công việc trong khi vẫn đi học." },
            { t: "Giao tiếp, cởi mở", de: "Kommunikationsstärke, Aufgeschlossenheit gegenüber anderen Menschen", vi: "Quản lý đội ngũ ở Comebuy, tiếp khách hằng ngày, năm Erasmus ở Hungary, 3 ngôn ngữ." },
            { t: "Trách nhiệm, phục vụ", de: "Verantwortungsbewusstsein, Servicementalität", vi: "Chịu trách nhiệm cả cửa hàng: nhân sự, xếp ca, hành chính. Vượt chỉ tiêu 4 quý liên tiếp ở Phoenix." },
            { t: "Thích văn bản luật", de: "Freude am Umgang mit Gesetzestexten (SGB II)", vi: "Học Luật, và đã tự tìm hiểu cải cách SGB II 2026. Nhắc điều này để chứng minh." },
            { t: "Tin học văn phòng", de: "sicherer Umgang mit PC und MS Office (Word, Excel, Outlook)", vi: "Báo cáo KPI bằng Excel, thuyết trình bằng PowerPoint ở Phoenix." },
            { t: "Tiếng Đức", de: "gute Deutschkenntnisse in Wort und Schrift", vi: "Học đại học bằng tiếng Đức. Ngày tuyển chọn có thể có bài viết, hãy luyện viết nhanh và chính xác." },
          ],
        },
        {
          title: "Nhiệm vụ trong JD và luật cần dùng",
          items: [
            { t: "Xét duyệt hồ sơ", de: "schwierige Leistungsanträge nach dem SGB II bearbeiten, entscheiden, zahlbar machen", vi: "SGB II §§ 7–12 (ai được hưởng, thu nhập, tài sản), §§ 19–28 (các khoản nhu cầu), §§ 37–42a (đơn, thời hạn duyệt, chi trả). SGB X §§ 31 ff. (quyết định hành chính). Phần mềm tính trợ cấp của BA: ALLEGRO." },
            { t: "Tư vấn khách", de: "Kund:innen umfassend beraten und betreuen", vi: "SGB I § 14 (tư vấn), § 15 (thông tin), § 16 (nhận đơn). Giải thích bằng ngôn ngữ đơn giản." },
            { t: "Giải thích pháp lý", de: "Rechtsauskünfte zu Leistungen nach dem SGB II erteilen", vi: "Chỉ trong phạm vi SGB II. Khiếu nại: SGG § 84 (1 tháng), SGB II § 39 (không tạm dừng hiệu lực). Sửa quyết định: SGB X §§ 44, 45, 48, 50." },
            { t: "Cơ quan trợ cấp khác", de: "Zusammenarbeit mit anderen Leistungsträger:innen", vi: "Các khoản ưu tiên (SGB II § 12a, § 5): Familienkasse (Kindergeld, Kinderzuschlag), Wohngeldstelle (WoGG), Agentur für Arbeit (ALG I, SGB III), Rentenversicherung, Unterhaltsvorschusskasse (UVG), BAföG-Amt. Hoàn trả giữa các cơ quan: SGB X §§ 102 ff." },
            { t: "Thành phố", de: "kommunale Träger:innen", vi: "SGB II § 6, § 44b: thành phố chi trả tiền nhà và sưởi (KdU, § 22), Erstausstattung (§ 24 Abs. 3), Bildung und Teilhabe (§ 28)." },
            { t: "Ngân hàng", de: "Banken", vi: "Nghĩa vụ cung cấp thông tin của bên thứ ba (SGB II § 60), tra cứu tài khoản (§ 93 Abs. 8 AO), thanh toán vào tài khoản (§ 42 SGB II). Luôn chú ý bảo mật dữ liệu (SGB I § 35)." },
            { t: "Xử lý vi phạm", de: "Stelle für Ordnungswidrigkeiten", vi: "SGB II § 63 (vi phạm hành chính, ví dụ không báo thu nhập), áp dụng thủ tục của OWiG. Đối chiếu dữ liệu tự động: SGB II § 52." },
            { t: "Chuyên viên Integration", de: "integrative Fachkräfte", vi: "Kooperationsplan (§ 15), quyết định hành chính khi không hợp tác (§ 15a), ưu tiên việc làm (§ 3a), cắt giảm trợ cấp (§§ 31–32), bảo đảm liên lạc được (§ 7b)." },
          ],
        },
        {
          title: "Luật khác nên biết sơ qua",
          items: [
            { t: "Người nước ngoài", de: "AufenthG, FreizügG/EU, § 7 Abs. 1 S. 2 SGB II", vi: "Quyết định ai bị loại trừ (3 tháng đầu, chỉ cư trú để tìm việc)." },
            { t: "Bảo vệ dữ liệu", de: "DSGVO, §§ 67 ff. SGB X, § 35 SGB I", vi: "Không cung cấp thông tin khi chưa xác minh người hỏi." },
            { t: "Cấp dưỡng", de: "§§ 1601 ff. BGB, § 33 SGB II", vi: "Quyền đòi cấp dưỡng của khách có thể chuyển sang Jobcenter." },
            { t: "Lương công chức", de: "TV-L", vi: "§ 2 Abs. 4 (thử việc 6 tháng), § 3 Abs. 3 (không nhận quà), § 16 (xếp bậc lương)." },
          ],
        },
        {
          title: "Từ khoá nên dùng khi nói",
          items: [
            { t: "Giá trị", de: "Menschenwürde, Existenzminimum, Fördern und Fordern, Gemeinwohl", vi: "Trùng với phần giới thiệu “Wir über uns” trong JD." },
            { t: "Cách làm việc", de: "rechtssicher, bürgernah, serviceorientiert, in einfacher Sprache erklären", vi: "Dùng khi nói về cách bạn sẽ làm việc." },
            { t: "Thuật ngữ", de: "Bedarfsgemeinschaft, Hilfebedürftigkeit, Grundsicherungsgeld, Kooperationsplan, Vermittlungsvorrang", vi: "Dùng đúng thuật ngữ mới từ 2026 để cho thấy bạn đã cập nhật." },
          ],
        },
        {
          title: "Điều kiện làm việc",
          items: [
            { t: "Lương", de: "EGr. 9b TV-L (Beamte: A9 HmbBesG)", vi: "Bảng lương trên tdl-online.de. Có thể đề nghị tính kinh nghiệm để xếp bậc cao hơn." },
            { t: "Hợp đồng", de: "unbefristet, Vollzeit oder Teilzeit, Start nach Absprache", vi: "Không thời hạn, bắt đầu theo thoả thuận." },
            { t: "Phúc lợi", de: "Telearbeit, 30 Tage Urlaub, Altersversorgung, vermögenswirksame Leistungen, Zuschuss Deutschlandticket", vi: "Làm từ xa, 30 ngày phép, hưu trí bổ sung, hỗ trợ vé Deutschlandticket." },
          ],
        },
        {
          title: "Ngày tuyển chọn và giấy tờ",
          items: [
            { t: "Thời gian", de: "07.12.2026, 08:00–16:30, Hammerbrookstraße 75, 20097 Hamburg", vi: "Cả ngày. Mang đồ ăn và nước uống. Đi S-Bahn, không có chỗ đậu xe miễn phí." },
            { t: "Hình thức", de: "praktische Aufgaben, kurze Gespräche, kleine Gruppenformate", vi: "Bài tập thực hành, các cuộc nói chuyện ngắn, hoạt động nhóm nhỏ. Có kết quả ngay sau ngày tuyển chọn." },
            { t: "Giấy tờ", de: "tabellarischer Lebenslauf, Nachweise der Qualifikation, aktuelles Zeugnis (nicht älter als drei Jahre)", vi: "CV, bằng LL.B. và bảng điểm, Arbeitszeugnis gần đây (nên xin Zwischenzeugnis ở Comebuy)." },
          ],
        },
      ],
      questions: [],
    },

    /* ---------------------------------------------------------- */
    vorstellung: {
      name: "Auswahltag: Mở đầu & làm quen",
      who: "Nhóm tuyển chọn và các ứng viên khác",
      duration: "Buổi sáng, 08:00",
      description:
        "Thư mời ghi rõ ngày tuyển chọn gồm bài tập thực hành, các cuộc nói chuyện ngắn và hoạt động nhóm nhỏ. Thư dùng “Du”, nên không khí khá thân thiện, nhưng mọi lúc đều có thể đang được quan sát, kể cả giờ nghỉ.",
      evaluates: [
        "Cách bạn tự giới thiệu ngắn gọn bằng tiếng Đức",
        "Thái độ cởi mở với người khác",
        "Đúng giờ, chuẩn bị chu đáo",
      ],
      tips: [
        "Có mặt lúc 07:40. Đi S-Bahn, vì thư mời báo khu Hammerbrook đang có nhiều công trường và không có chỗ đậu xe miễn phí.",
        "Mang theo: giấy tờ tùy thân, bản in CV và bằng cấp, bút, sổ ghi chép, đồ ăn và nước uống cho cả ngày.",
        "Khi người tổ chức dùng “Du”, bạn cũng dùng “Du” với họ. Với khách hàng trong bài đóng vai thì luôn dùng “Sie”.",
        "Chuẩn bị sẵn một đoạn giới thiệu 60 giây và một bản 2 phút.",
      ],
      replace: true,
      questions: [
        {
          q: "Stell Dich bitte kurz vor. Du hast eine Minute.",
          vi: "Hãy giới thiệu ngắn về bạn trong 1 phút.",
          hint: "Tên → học Luật ở Hannover (LL.B., 2025) → kinh nghiệm kinh doanh và quản lý cửa hàng → vì sao bạn muốn làm ở Jobcenter: kết hợp kiến thức pháp lý với làm việc cùng con người.",
          time: 60,
        },
        {
          q: "Warum bist Du heute hier? Was erwartest Du von diesem Tag?",
          vi: "Vì sao hôm nay bạn ở đây? Bạn mong đợi gì từ ngày hôm nay?",
          hint: "Nói về mong muốn hiểu thêm công việc thật và đội ngũ, cho thấy bạn đã đọc kỹ thông tin về Jobcenter.",
          time: 60,
        },
        {
          q: "Partnerinterview: Stell Deine Nachbarin oder Deinen Nachbarn in zwei Minuten der Gruppe vor.",
          vi: "Phỏng vấn cặp: Giới thiệu người ngồi cạnh bạn với cả nhóm trong 2 phút.",
          why: "Khả năng lắng nghe, ghi nhớ và trình bày thông tin của người khác.",
          hint: "Khi phỏng vấn bạn cặp, hỏi 4–5 câu mở và ghi chú. Khi trình bày: tên, nền tảng, một điểm thú vị, vì sao họ ứng tuyển. Gọi đúng tên và nói tích cực.",
          time: 120,
        },
        {
          q: "Was verbindest Du mit dem Begriff „Grundsicherung“?",
          vi: "Bạn liên tưởng điều gì với khái niệm “Grundsicherung”?",
          hint: "Bảo đảm mức sống tối thiểu phù hợp phẩm giá con người (Art. 1 GG, Sozialstaatsprinzip), và hỗ trợ đưa người tìm việc trở lại thị trường lao động. Câu này đúng với nhiệm vụ trong tin tuyển dụng.",
          time: 60,
        },
      ],
    },

    /* ---------------------------------------------------------- */
    fall: {
      name: "Bài tập thực hành: xử lý hồ sơ SGB II",
      mode: "write", // phần này làm bài viết
      who: "Chuyên viên và trưởng nhóm Leistungsgewährung",
      duration: "Thường 30–60 phút, làm cá nhân",
      description:
        "Bạn thường nhận một hồ sơ tình huống (Fallbearbeitung) hoặc một hộp thư công việc (Postkorb): đọc dữ kiện, xác định ai thuộc Bedarfsgemeinschaft, tính nhu cầu, trừ thu nhập, nêu căn cứ pháp lý và bước tiếp theo. Họ chấm cách làm có cấu trúc, không đòi bạn thuộc mọi con số.",
      evaluates: [
        "Đọc kỹ dữ kiện và nhận ra thông tin còn thiếu",
        "Làm việc có hệ thống: kiểm tra từng bước theo luật",
        "Nêu đúng điều luật (Paragraph) khi có thể",
        "Biết ưu tiên việc gấp",
      ],
      tips: [
        "Thứ tự kiểm tra: 1. Ai là người được hưởng (§ 7 SGB II), có bị loại trừ không → 2. Bedarfsgemeinschaft → 3. Nhu cầu (Regelbedarf + Mehrbedarf + KdU) → 4. Thu nhập và các khoản miễn trừ → 5. Tài sản → 6. Kết quả và bước tiếp theo.",
        "Ghi rõ các giả định khi đề không đủ dữ kiện, và ghi những giấy tờ còn cần yêu cầu (§ 60 SGB I).",
        "Với Postkorb: đọc lướt hết mọi việc trước, đánh dấu việc gấp (mất điện, sắp bị đuổi nhà, hết tiền), rồi mới xử lý.",
        "Mang máy tính bỏ túi nếu được phép.",
      ],
      replace: true,
      questions: [
        {
          q: "Fall 1: Herr A., 34 Jahre, alleinstehend, erwerbsfähig, wohnt in Hamburg. Warmmiete 520 € (angemessen). Er arbeitet in Teilzeit: 600 € brutto, 480 € netto. Berechne seinen Anspruch.",
          vi: "Tình huống 1: Anh A., 34 tuổi, độc thân, có khả năng lao động. Tiền nhà gồm sưởi 520 € (hợp lý). Làm bán thời gian 600 € gross, 480 € net. Tính số tiền anh được nhận.",
          hint: "Nhu cầu: 563 € (Regelbedarfsstufe 1) + 520 € = 1.083 €. Miễn trừ theo § 11b Abs. 2, 3 (cách tính trước cải cách, cần kiểm tra lại): 100 € cơ bản + 20 % của phần 100–520 € (84 €) + 30 % của phần 520–600 € (24 €) = 208 €. Thu nhập được tính: 480 − 208 = 272 €. Được nhận: 1.083 − 272 = 811 €.",
          time: 600,
        },
        {
          q: "Fall 2: Ehepaar B., beide 40, mit Tochter (8) und Sohn (15). Warmmiete 950 € (angemessen). Kein Einkommen außer Kindergeld. Wer gehört zur Bedarfsgemeinschaft und wie hoch ist der Gesamtbedarf?",
          vi: "Tình huống 2: Vợ chồng B., 40 tuổi, con gái 8 tuổi và con trai 15 tuổi. Tiền nhà 950 €. Không có thu nhập ngoài Kindergeld. Ai thuộc Bedarfsgemeinschaft và tổng nhu cầu là bao nhiêu?",
          hint: "Cả 4 người là một BG (§ 7 Abs. 3 Nr. 1, 3a, 4). Regelbedarf: 2 × 506 € (Stufe 2) + 390 € (Stufe 5, 6–13 tuổi) + 471 € (Stufe 4, 14–17 tuổi) = 1.873 € + KdU 950 € = 2.823 €. Kindergeld được tính là thu nhập của từng đứa trẻ (§ 11 Abs. 1 S. 5). Nhắc thêm: kiểm tra các khoản ưu tiên như Kinderzuschlag và Wohngeld (§ 12a), và Bildung und Teilhabe (§ 28).",
          time: 600,
        },
        {
          q: "Fall 3: Frau C., 23 Jahre, wohnt bei ihren Eltern und stellt allein einen Antrag. Die Eltern verdienen gut. Wie gehst Du vor?",
          vi: "Tình huống 3: Chị C., 23 tuổi, sống cùng bố mẹ và tự nộp đơn. Bố mẹ có thu nhập tốt. Bạn xử lý thế nào?",
          hint: "Con chưa kết hôn dưới 25 tuổi sống chung nhà bố mẹ thuộc BG của bố mẹ (§ 7 Abs. 3 Nr. 4), nên thu nhập của bố mẹ được tính (§ 9 Abs. 2). Regelbedarfsstufe 3 (451 €). Cần yêu cầu giấy tờ thu nhập của bố mẹ. Lưu ý: người dưới 25 muốn chuyển ra ở riêng cần Jobcenter đồng ý trước (§ 22 Abs. 5).",
        },
        {
          q: "Fall 4: Herr D., 26, studiert Vollzeit an der Universität Hamburg und hat dem Grunde nach Anspruch auf BAföG. Er beantragt Leistungen nach dem SGB II.",
          vi: "Tình huống 4: Anh D., 26 tuổi, sinh viên toàn thời gian, về nguyên tắc được hưởng BAföG. Anh nộp đơn xin trợ cấp SGB II.",
          hint: "Loại trừ theo § 7 Abs. 5 SGB II (đào tạo được hỗ trợ bằng BAföG). Ngoại lệ: một số nhu cầu tăng thêm (Mehrbedarf) theo § 27, ví dụ khi mang thai hoặc nuôi con một mình. Hướng dẫn anh hỏi BAföG hoặc Wohngeld.",
        },
        {
          q: "Fall 5: Frau E. hat trotz Aufforderung keine Kontoauszüge der letzten drei Monate eingereicht. Was kannst Du tun?",
          vi: "Tình huống 5: Chị E. không nộp sao kê ngân hàng 3 tháng gần nhất dù đã được yêu cầu. Bạn có thể làm gì?",
          hint: "Nghĩa vụ hợp tác: § 60 SGB I. Trước khi từ chối hoặc ngừng trợ cấp (§ 66 SGB I), phải gửi văn bản nhắc rõ hậu quả và cho thời hạn hợp lý (§ 66 Abs. 3). Nếu sau đó chị nộp giấy tờ, có thể chi trả bù (§ 67 SGB I). Cân nhắc gọi điện hỏi lý do trước.",
        },
        {
          q: "Fall 6: Durch den automatisierten Datenabgleich stellt sich heraus, dass Herr F. seit vier Monaten einen Minijob hat, den er nicht gemeldet hat. Wie gehst Du vor?",
          vi: "Tình huống 6: Đối chiếu dữ liệu tự động cho thấy anh F. có Minijob 4 tháng nay mà không báo. Bạn làm gì?",
          hint: "Căn cứ: Datenabgleich § 52 SGB II. Trước khi ra quyết định bất lợi phải cho anh F. trình bày ý kiến (Anhörung, § 24 SGB X). Huỷ quyết định cho các tháng đó (§ 48 Abs. 1 S. 2 Nr. 2/3 SGB X, cùng § 40 SGB II, § 330 SGB III), đòi hoàn trả (§ 50 SGB X). Chuyển hồ sơ cho bộ phận xử lý vi phạm hành chính (§ 63 SGB II) hoặc nghi gian lận theo hướng dẫn nội bộ.",
        },
        {
          q: "Fall 7: Herr G. legt eine Räumungsklage wegen Mietschulden von 2.100 € vor. Was kann das Jobcenter tun?",
          vi: "Tình huống 7: Anh G. mang đến đơn kiện đòi trả nhà vì nợ tiền thuê 2.100 €. Jobcenter có thể làm gì?",
          hint: "Nợ tiền thuê có thể được trả dưới dạng khoản vay nếu cần để giữ nhà và tránh vô gia cư (§ 22 Abs. 8 SGB II). Phải xử lý gấp. Phối hợp với cơ quan phòng chống vô gia cư của quận (Fachstelle für Wohnungsnotfälle ở Hamburg).",
        },
        {
          q: "Fall 8: Frau H. hat sich von ihrem Partner getrennt und zieht mit ihrem Kind in eine leere Wohnung. Welche Leistungen kommen in Betracht?",
          vi: "Tình huống 8: Chị H. chia tay bạn đời, cùng con chuyển đến căn hộ trống. Có thể được những khoản hỗ trợ nào?",
          hint: "Erstausstattung cho căn hộ (§ 24 Abs. 3 Nr. 1), Mehrbedarf cho người nuôi con một mình (§ 21 Abs. 3), KdU mới (§ 22, kiểm tra sự đồng ý trước khi chuyển nhà theo § 22 Abs. 4), BG mới, các khoản ưu tiên như Unterhaltsvorschuss (UVG) và Kinderzuschlag.",
        },
        {
          q: "Fall 9: Eine EU-Bürgerin ist vor zwei Monaten nach Hamburg gezogen, sucht Arbeit und hat bisher nicht gearbeitet. Hat sie Anspruch?",
          vi: "Tình huống 9: Một công dân EU chuyển đến Hamburg 2 tháng trước, đang tìm việc, chưa đi làm. Cô ấy có được hưởng không?",
          hint: "Loại trừ trong 3 tháng đầu và khi quyền cư trú chỉ dựa trên việc tìm việc (§ 7 Abs. 1 S. 2 Nr. 1, 2). Kiểm tra trường hợp đặc biệt: có quyền cư trú khác, đã từng làm việc ở Đức, thành viên gia đình. Đây là phần khó, nên nói rõ bạn sẽ kiểm tra theo Fachliche Weisungen.",
        },
        {
          q: "Fall 10: Herr I. erbt während des Leistungsbezugs 9.000 €. Wie wird das berücksichtigt?",
          vi: "Tình huống 10: Anh I. được thừa kế 9.000 € trong lúc đang nhận trợ cấp. Khoản này được tính thế nào?",
          hint: "Tiền nhận được trong thời gian hưởng trợ cấp là thu nhập, không phải tài sản (nguyên tắc dòng tiền vào, theo phán quyết của BSG). Khoản thu một lần được tính từ tháng sau; vì 9.000 € sẽ làm mất hết trợ cấp trong một tháng, nó được chia đều cho 6 tháng (§ 11 Abs. 3). Anh có nghĩa vụ báo thay đổi (§ 60 SGB I). Có thể dẫn tới huỷ một phần quyết định (§ 48 SGB X).",
        },
        {
          q: "Fall 11: Frau J. ist ab der 13. Schwangerschaftswoche. Was ändert sich an ihrem Anspruch?",
          vi: "Tình huống 11: Chị J. mang thai từ tuần thứ 13. Quyền lợi của chị thay đổi gì?",
          hint: "Mehrbedarf khi mang thai từ tuần thứ 13: 17 % Regelbedarf (§ 21 Abs. 2). Hỗ trợ một lần cho quần áo bầu và đồ sơ sinh (§ 24 Abs. 3 Nr. 2). Sau khi sinh: BG thêm người, Kindergeld, Elterngeld (một phần được miễn), Mehrbedarf nuôi con một mình nếu có.",
        },
        {
          q: "Postkorb: Du kommst montags ins Büro und findest: (1) Stromsperre bei Kundin K. morgen, (2) Widerspruch gegen einen Bescheid, (3) Veränderungsmitteilung: neuer Job ab nächstem Monat, (4) Anfrage einer Bank zu einem Kunden, (5) Weiterbewilligungsantrag, Frist läuft Ende des Monats ab, (6) Kollegin bittet um Hilfe bei einem Fall. Priorisiere und begründe.",
          vi: "Hộp thư công việc: Thứ Hai bạn có 6 việc: (1) khách K. bị cắt điện ngày mai, (2) đơn khiếu nại một quyết định, (3) thông báo có việc làm mới từ tháng sau, (4) ngân hàng hỏi thông tin về một khách, (5) đơn gia hạn trợ cấp, hạn cuối tháng, (6) đồng nghiệp nhờ giúp một hồ sơ. Sắp xếp ưu tiên và giải thích.",
          hint: "1 trước tiên (tình huống khẩn, có thể vay theo § 24 Abs. 1 hoặc § 22 Abs. 8). Sau đó 3 và 5 (ảnh hưởng tiền chi trả tháng sau). Đơn khiếu nại (2) chuyển bộ phận Widerspruch theo quy trình, chú ý thời hạn. Câu hỏi của ngân hàng (4): không cung cấp thông tin nếu không có căn cứ pháp lý, vì bảo mật dữ liệu xã hội (§ 35 SGB I). Giúp đồng nghiệp (6) khi xong việc gấp, hẹn giờ cụ thể.",
          time: 600,
        },
      ],
    },

    /* ---------------------------------------------------------- */
    rollenspiel: {
      name: "Đóng vai: tư vấn khách hàng",
      who: "Một người đóng vai khách, một người quan sát",
      duration: "10–20 phút mỗi tình huống",
      description:
        "Bạn đóng vai Sachbearbeiterin, người tổ chức đóng vai khách hàng (Kund:in). Mục tiêu là giải thích quyết định một cách dễ hiểu, giữ bình tĩnh, tôn trọng và bám đúng luật.",
      evaluates: [
        "Giao tiếp dễ hiểu, không dùng thuật ngữ khó",
        "Đồng cảm nhưng vẫn giữ đúng quy định",
        "Xử lý căng thẳng, xoa dịu xung đột",
        "Tư vấn đầy đủ: bước tiếp theo, giấy tờ, thời hạn",
      ],
      tips: [
        "Cấu trúc: chào và giới thiệu → hỏi và lắng nghe → tóm tắt lại vấn đề → giải thích → thống nhất bước tiếp theo → kiểm tra khách đã hiểu chưa.",
        "Dùng câu ngắn, ngôn ngữ đơn giản. Ví dụ: “Ich erkläre Ihnen kurz, wie wir das berechnet haben.”",
        "Không hứa điều bạn không chắc. Nói: “Das prüfe ich für Sie und melde mich bis …”",
        "Khách nóng giận: không cãi, không coi là chuyện cá nhân, gọi tên khách, công nhận cảm xúc, đưa về hướng giải quyết.",
        "Tư vấn pháp lý trong phạm vi SGB II là nhiệm vụ của bạn (§ 14, § 15 SGB I), nhưng không tư vấn ngoài lĩnh vực đó.",
      ],
      replace: true,
      questions: [
        {
          q: "Rollenspiel: Ein Kunde kommt wütend an den Schalter: „Mein Geld ist nicht auf dem Konto! Ich kann meine Miete nicht zahlen!“",
          vi: "Đóng vai: Khách hàng đến quầy rất giận dữ: “Tiền của tôi không có trong tài khoản! Tôi không trả được tiền nhà!”",
          hint: "Công nhận cảm xúc → hỏi tên, xem hồ sơ → tìm nguyên nhân (thiếu giấy tờ, thay đổi tài khoản, hết thời hạn hưởng) → nếu khẩn cấp: tạm ứng theo § 42 Abs. 2 SGB II hoặc trả ngay nếu đủ điều kiện → nói rõ bước tiếp theo và khi nào có tiền.",
          time: 300,
        },
        {
          q: "Rollenspiel: Erkläre einer Kundin, warum ihr Antrag wegen zu hohen Vermögens abgelehnt wurde.",
          vi: "Đóng vai: Giải thích cho khách vì sao đơn của chị bị từ chối do tài sản quá cao.",
          hint: "Giải thích đơn giản: Grundsicherung chỉ dành cho người không tự trang trải được. Nêu mức miễn trừ tài sản theo tuổi (từ 01.07.2026, ví dụ 10.000 € từ 31 tuổi). Hướng dẫn: khi tài sản giảm dưới mức này có thể nộp đơn lại. Nhắc quyền khiếu nại trong 1 tháng.",
          time: 300,
        },
        {
          q: "Rollenspiel: Ein Kunde versteht seinen Bescheid nicht und hat nur geringe Deutschkenntnisse.",
          vi: "Đóng vai: Khách không hiểu quyết định trợ cấp và nói tiếng Đức rất ít.",
          hint: "Nói chậm, câu ngắn, ngôn ngữ đơn giản (einfache Sprache), chỉ trực tiếp vào từng dòng trong quyết định, kiểm tra lại bằng câu hỏi. Hỏi xem có cần phiên dịch không (Jobcenter có dịch vụ phiên dịch). Viết ra giấy các bước tiếp theo.",
          time: 300,
        },
        {
          q: "Rollenspiel: Ein Kunde sagt: „Ich habe die Unterlagen schon dreimal geschickt! Ihr verliert immer alles!“",
          vi: "Đóng vai: Khách nói: “Tôi đã gửi giấy tờ ba lần rồi! Các người lúc nào cũng làm mất!”",
          hint: "Không đổ lỗi, không phòng thủ. Xin lỗi vì sự bất tiện, kiểm tra hồ sơ điện tử (eAkte) ngay. Đề nghị scan giấy tờ tại chỗ và đưa giấy xác nhận đã nhận. Giới thiệu cách nộp online (jobcenter.digital).",
          time: 300,
        },
        {
          q: "Rollenspiel: Erkläre einem Kunden, dass seine Leistungen wegen eines versäumten Termins gemindert werden.",
          vi: "Đóng vai: Giải thích cho khách rằng trợ cấp của anh bị giảm vì bỏ lỡ cuộc hẹn.",
          hint: "Từ 01.07.2026: lần bỏ lỡ đầu tiên không bị trừ tiền nhưng có quyết định ghi nhận. Các lần tiếp theo có thể bị giảm 30 % trong 1 tháng (§ 32). Hỏi xem anh có lý do chính đáng (wichtiger Grund) không, ví dụ giấy ốm. Giải thích cách tránh lần sau. Giữ thái độ trung lập, không đe dọa.",
          time: 300,
        },
        {
          q: "Rollenspiel: Ein Kunde wird laut und droht: „Wenn ich heute kein Geld bekomme, passiert hier was!“",
          vi: "Đóng vai: Khách lớn tiếng và đe dọa: “Hôm nay không có tiền thì sẽ có chuyện ở đây!”",
          hint: "An toàn trước tiên: giữ khoảng cách, giọng bình tĩnh, nói rõ ranh giới (“So kann ich nicht mit Ihnen sprechen.”). Nếu tiếp tục leo thang: gọi đồng nghiệp hoặc bảo vệ theo quy trình an toàn nội bộ. Khi khách bình tĩnh lại, quay về vấn đề thật và các lựa chọn hỗ trợ khẩn cấp.",
          time: 300,
        },
        {
          q: "Rollenspiel: Eine Anruferin sagt, sie sei die Ehefrau eines Kunden, und möchte wissen, wie viel Geld er bekommt.",
          vi: "Đóng vai: Một người gọi điện nói là vợ của khách hàng và muốn biết anh nhận bao nhiêu tiền.",
          hint: "Bảo mật dữ liệu xã hội (§ 35 SGB I, § 67 ff. SGB X). Không cung cấp thông tin qua điện thoại khi chưa xác minh danh tính và không có giấy ủy quyền. Nếu cùng BG: người đại diện BG theo § 38 SGB II, nhưng vẫn phải xác minh. Lịch sự đề nghị chị đến trực tiếp hoặc gửi ủy quyền.",
          time: 240,
        },
        {
          q: "Rollenspiel: Eine Kundin fragt Dich, ob sie gegen ihren Vermieter klagen soll, weil die Heizung defekt ist.",
          vi: "Đóng vai: Khách hỏi bạn có nên kiện chủ nhà vì hệ thống sưởi bị hỏng không.",
          hint: "Đây là tư vấn luật thuê nhà, ngoài phạm vi SGB II. Không tư vấn pháp lý chung. Giới thiệu nơi phù hợp: Mieterverein, Öffentliche Rechtsauskunft (ÖRA) ở Hamburg. Phần liên quan đến Jobcenter: chi phí sưởi, KdU.",
          time: 180,
        },
        {
          q: "Rollenspiel: Ein Kunde möchte eine größere Wohnung anmieten und fragt, ob das Jobcenter die höhere Miete zahlt.",
          vi: "Đóng vai: Khách muốn thuê căn hộ lớn hơn và hỏi Jobcenter có trả tiền thuê cao hơn không.",
          hint: "Giải thích: nên xin xác nhận (Zusicherung) trước khi ký hợp đồng (§ 22 Abs. 4). Jobcenter chỉ trả phần tiền nhà hợp lý (angemessen) theo mức của Hamburg. Hỏi lý do chuyển nhà (cần thiết hay không). Hướng dẫn giấy tờ cần nộp: Mietangebot, Wohnungsgröße.",
          time: 240,
        },
      ],
    },

    /* ---------------------------------------------------------- */
    gruppe: {
      name: "Hoạt động nhóm",
      who: "Các ứng viên khác, người quan sát",
      duration: "20–45 phút",
      description:
        "Thảo luận nhóm hoặc giải quyết một nhiệm vụ chung. Người quan sát không chấm ai nói nhiều nhất, mà chấm cách bạn hợp tác, lập luận và giúp nhóm đi đến kết quả.",
      evaluates: [
        "Hợp tác, lắng nghe, để người khác nói",
        "Lập luận khách quan, có căn cứ",
        "Đưa nhóm về mục tiêu và thời gian",
        "Kết quả được thống nhất",
      ],
      tips: [
        "Nói sớm một lần trong 2 phút đầu, ví dụ đề xuất cách làm: “Sollen wir kurz die Zeit einteilen und dann sammeln?”",
        "Nhận vai trò có ích: người tóm tắt, người giữ thời gian, người ghi chép.",
        "Gọi tên người khác, mời người ít nói: “Was meinst Du dazu, Anna?”",
        "Với chủ đề chính trị (trừng phạt, Bürgergeld…): giữ thái độ trung lập, nói như người áp dụng luật, không nêu quan điểm đảng phái.",
        "Cuối cùng tóm tắt kết quả của nhóm.",
      ],
      replace: true,
      questions: [
        {
          q: "Gruppendiskussion: Wie kann das Jobcenter die Bearbeitungszeit von Anträgen verkürzen?",
          vi: "Thảo luận nhóm: Làm sao Jobcenter rút ngắn thời gian xử lý hồ sơ?",
          hint: "Ý tưởng: nộp đơn online đầy đủ (jobcenter.digital), checklist giấy tờ rõ ràng ngay từ đầu, eAkte, hướng dẫn bằng nhiều ngôn ngữ, phân loại hồ sơ đơn giản và phức tạp, đào tạo nội bộ.",
          time: 180,
        },
        {
          q: "Gruppendiskussion: Chancen und Risiken der Digitalisierung im Jobcenter.",
          vi: "Thảo luận nhóm: Cơ hội và rủi ro của số hóa trong Jobcenter.",
          hint: "Cơ hội: nhanh hơn, ít giấy tờ, truy cập 24/7. Rủi ro: người lớn tuổi hoặc yếu tiếng Đức bị bỏ lại, bảo mật dữ liệu, lỗi hệ thống. Kết luận cân bằng: số hóa kèm hỗ trợ trực tiếp.",
          time: 180,
        },
        {
          q: "Gruppendiskussion: Sind Leistungsminderungen (Sanktionen) ein sinnvolles Instrument?",
          vi: "Thảo luận nhóm: Cắt giảm trợ cấp (trừng phạt) có phải công cụ hợp lý không?",
          why: "Bạn có giữ được thái độ chuyên nghiệp, trung lập với một chủ đề gây tranh cãi không.",
          hint: "Không đứng về phe chính trị. Nêu cả hai mặt: nguyên tắc “Fördern und Fordern”, giới hạn từ phán quyết của Tòa Hiến pháp năm 2019, cần xem xét lý do chính đáng và trường hợp khó khăn. Nhấn mạnh vai trò của bạn là áp dụng luật đúng và công bằng.",
          time: 180,
        },
        {
          q: "Gruppenaufgabe: Ihr seid ein Team mit 600 offenen Anträgen und zwei Kolleg:innen sind krank. Erstellt gemeinsam einen Plan für die nächsten zwei Wochen.",
          vi: "Nhiệm vụ nhóm: Nhóm bạn có 600 hồ sơ tồn, hai đồng nghiệp bị ốm. Cùng lập kế hoạch cho 2 tuần tới.",
          hint: "Ưu tiên theo mức độ khẩn (khách không có tiền, thời hạn), phân loại hồ sơ, chia việc theo thế mạnh, xin hỗ trợ từ nhóm khác, thông báo cho khách thời gian chờ, theo dõi tiến độ hằng ngày.",
          time: 300,
        },
        {
          q: "Gruppenaufgabe: Entwickelt gemeinsam ein Merkblatt in einfacher Sprache: „Welche Unterlagen brauche ich für den Erstantrag?“",
          vi: "Nhiệm vụ nhóm: Cùng soạn tờ hướng dẫn bằng ngôn ngữ đơn giản: “Tôi cần giấy tờ gì để nộp đơn lần đầu?”",
          hint: "Giấy tờ tùy thân, giấy cư trú, hợp đồng thuê nhà và chi phí sưởi, sao kê ngân hàng 3 tháng, giấy tờ thu nhập, giấy tờ tài sản, giấy tờ về con (giấy khai sinh, Kindergeld), số bảo hiểm y tế. Câu ngắn, có biểu tượng, chia mục rõ ràng.",
          time: 300,
        },
      ],
    },

    /* ---------------------------------------------------------- */
    interview: {
      name: "Phỏng vấn cá nhân",
      who: "Trưởng nhóm, HR, có thể có đại diện Hội đồng nhân viên (Personalrat) và cán bộ bình đẳng giới",
      duration: "20–45 phút",
      description:
        "Phỏng vấn có cấu trúc của khu vực công: mọi ứng viên nhận cùng bộ câu hỏi, gồm động lực, hiểu biết về Jobcenter, câu hỏi tình huống và câu hỏi hành vi. Câu trả lời được chấm theo thang điểm.",
      evaluates: [
        "Động lực làm việc ở khu vực công và Jobcenter",
        "Hiểu đúng nhiệm vụ của Leistungsgewährung",
        "Ý thức trách nhiệm, tinh thần phục vụ, làm việc độc lập",
        "Hứng thú với văn bản luật (SGB II)",
      ],
      tips: [
        "Bám vào các yêu cầu trong tin tuyển dụng: làm việc độc lập, giao tiếp tốt, cởi mở, trách nhiệm, tinh thần phục vụ, thích làm việc với văn bản luật, MS Office.",
        "Mỗi yêu cầu chuẩn bị một ví dụ thật từ Comebuy hoặc Phoenix.",
        "Điểm mạnh lớn nhất của bạn: bằng Luật (đáp ứng điều kiện “Hochschulabschluss in rechtswissenschaftlicher Fachrichtung”) cộng kinh nghiệm làm việc với con người.",
        "Chuẩn bị 3 câu hỏi để hỏi lại, ví dụ về thời gian đào tạo ban đầu (Einarbeitung) và cách phân công hồ sơ.",
      ],
      replace: true,
      questions: [
        {
          q: "Warum möchten Sie im Jobcenter arbeiten?",
          vi: "Vì sao bạn muốn làm việc ở Jobcenter?",
          hint: "Công việc có ý nghĩa xã hội (bảo đảm cuộc sống xứng đáng với phẩm giá con người, như trong tin tuyển dụng), dùng được kiến thức luật hằng ngày, kết hợp với kinh nghiệm làm việc với con người. Kể thêm bạn là người nhập cư nên hiểu khó khăn khi làm việc với cơ quan nhà nước, nếu bạn thấy thoải mái chia sẻ.",
        },
        {
          q: "Warum der öffentliche Dienst und nicht die Privatwirtschaft?",
          vi: "Vì sao chọn khu vực công thay vì doanh nghiệp tư nhân?",
          hint: "Làm việc vì lợi ích chung, ổn định lâu dài, áp dụng luật công bằng cho mọi người. Không nên chỉ nói về sự an toàn công việc.",
        },
        {
          q: "Was wissen Sie über Jobcenter team.arbeit.hamburg?",
          vi: "Bạn biết gì về Jobcenter team.arbeit.hamburg?",
          hint: "Là cơ quan chung (gemeinsame Einrichtung, § 44b SGB II) của Bundesagentur für Arbeit và Thành phố Hamburg. BA chi trả phần trợ cấp cơ bản, thành phố chi trả tiền nhà và sưởi (§ 6). Nhiệm vụ: đưa người tìm việc vào thị trường lao động và bảo đảm mức sống tối thiểu. Có nhiều địa điểm khắp các quận Hamburg.",
        },
        {
          q: "Was sind die Aufgaben einer Sachbearbeiterin in der Leistungsgewährung?",
          vi: "Nhiệm vụ của Sachbearbeiterin trong Leistungsgewährung là gì?",
          hint: "Theo tin tuyển dụng: xử lý các đơn trợ cấp phức tạp theo SGB II, ra quyết định và chi trả, tư vấn khách hàng, giải thích pháp lý về trợ cấp, phối hợp với bên thứ ba (các cơ quan khác, ngân hàng, bộ phận xử lý vi phạm, chuyên viên Integration).",
        },
        {
          q: "Was ist der Unterschied zwischen Leistungsgewährung und Arbeitsvermittlung im Jobcenter?",
          vi: "Leistungsgewährung khác Arbeitsvermittlung trong Jobcenter thế nào?",
          hint: "Leistungsgewährung: tiền trợ cấp để sinh sống (có được hưởng không, bao nhiêu). Arbeitsvermittlung / Integrationsfachkräfte: đưa vào việc làm, Kooperationsplan, khóa học. Hai bên phối hợp chặt, ví dụ khi có Leistungsminderung.",
        },
        {
          q: "Sie haben Jura studiert. Wie hilft Ihnen das in dieser Position?",
          vi: "Bạn học Luật. Điều đó giúp gì cho vị trí này?",
          hint: "Biết đọc và áp dụng luật (Subsumtion), hiểu luật hành chính và thủ tục ra quyết định hành chính (Verwaltungsakt, Anhörung, Widerspruch), quen làm việc chính xác. Kể một môn học liên quan.",
        },
        {
          q: "Wie gehen Sie mit einer hohen Arbeitsbelastung und vielen offenen Vorgängen um?",
          vi: "Bạn xử lý khối lượng việc lớn và nhiều hồ sơ tồn thế nào?",
          hint: "Ví dụ thật từ Comebuy (xếp ca khi thiếu người) hoặc Phoenix (deadline quý). Cách ưu tiên, dùng danh sách việc, báo sớm cho quản lý khi quá tải.",
        },
        {
          q: "Wie bleiben Sie neutral, wenn das Schicksal einer Kundin Sie persönlich berührt?",
          vi: "Làm sao bạn giữ trung lập khi hoàn cảnh của khách khiến bạn xúc động?",
          hint: "Đồng cảm trong cách nói chuyện, nhưng quyết định dựa trên luật. Tư vấn đầy đủ mọi khả năng hỗ trợ hợp pháp (§ 14 SGB I). Biết giữ ranh giới để tránh kiệt sức.",
        },
        {
          q: "Sie stellen fest, dass Ihnen bei einem Bescheid ein Fehler unterlaufen ist und eine Überzahlung entstanden ist. Was tun Sie?",
          vi: "Bạn phát hiện mình đã làm sai một quyết định khiến khách được trả thừa tiền. Bạn làm gì?",
          hint: "Minh bạch: báo cho trưởng nhóm, sửa theo đúng quy trình (huỷ quyết định theo § 45 SGB X, lưu ý bảo vệ lòng tin của khách nếu khách không có lỗi). Rút kinh nghiệm để không lặp lại.",
        },
        {
          q: "Eine Kollegin gibt am Telefon Daten an Unbefugte weiter. Wie reagieren Sie?",
          vi: "Một đồng nghiệp cung cấp dữ liệu cho người không có thẩm quyền qua điện thoại. Bạn phản ứng thế nào?",
          hint: "Nói chuyện riêng với đồng nghiệp trước, nhắc § 35 SGB I. Nếu là lỗi nghiêm trọng hoặc lặp lại: báo trưởng nhóm hoặc cán bộ bảo vệ dữ liệu. Bảo mật dữ liệu là nghĩa vụ, không phải lựa chọn.",
        },
        {
          q: "Ein Kunde möchte Ihnen als Dankeschön ein Geschenk machen. Wie reagieren Sie?",
          vi: "Một khách muốn tặng quà để cảm ơn bạn. Bạn phản ứng thế nào?",
          hint: "Lịch sự từ chối. Nhân viên khu vực công không được nhận quà liên quan đến công việc khi chưa có sự đồng ý (§ 3 Abs. 3 TV-L, quy định chống tham nhũng). Cảm ơn khách bằng lời.",
          time: 60,
        },
        {
          q: "Ein Bekannter von Ihnen stellt einen Antrag und landet in Ihrem Zuständigkeitsbereich. Was tun Sie?",
          vi: "Một người quen của bạn nộp đơn và hồ sơ rơi vào phần bạn phụ trách. Bạn làm gì?",
          hint: "Có thể bị coi là thiên vị (Besorgnis der Befangenheit, § 17 SGB X). Báo cho trưởng nhóm để chuyển hồ sơ cho người khác.",
          time: 60,
        },
        {
          q: "Was ist der Unterschied zwischen einer gebundenen Entscheidung und einer Ermessensentscheidung? Nennen Sie ein Beispiel aus dem SGB II.",
          vi: "Quyết định ràng buộc khác quyết định theo thẩm quyền tự quyết thế nào? Cho ví dụ trong SGB II.",
          hint: "Ràng buộc: đủ điều kiện thì bắt buộc phải cấp, ví dụ Regelbedarf (§ 20). Tự quyết (Ermessen): cơ quan được cân nhắc, phải cân nhắc đúng, ví dụ khoản vay theo § 22 Abs. 8 (“kann”), hoặc § 66 SGB I. Ghi lại lý do cân nhắc (§ 35 SGB X).",
        },
        {
          q: "Wie halten Sie sich bei häufigen Gesetzesänderungen auf dem Laufenden?",
          vi: "Bạn cập nhật thế nào khi luật thay đổi thường xuyên?",
          hint: "Ví dụ cụ thể: bạn đã tìm hiểu cải cách Grundsicherung có hiệu lực từ 01.07.2026. Nguồn: Fachliche Weisungen của BA, gesetze-im-internet.de, đào tạo nội bộ, hỏi đồng nghiệp có kinh nghiệm.",
        },
        {
          q: "Was verstehen Sie unter Servicementalität im Jobcenter?",
          vi: "Theo bạn, tinh thần phục vụ trong Jobcenter là gì?",
          hint: "Khách là người cần hỗ trợ, không phải người xin xỏ. Dễ liên lạc, giải thích dễ hiểu, xử lý nhanh, tôn trọng, nhưng vẫn đúng luật. Ví dụ từ kinh nghiệm quản lý cửa hàng.",
        },
        {
          q: "Erzählen Sie von einer Situation, in der Sie selbstständig eine schwierige Entscheidung treffen mussten.",
          vi: "Kể về lần bạn phải tự đưa ra một quyết định khó.",
          hint: "STAR. Ví dụ: xếp lại ca khi nhiều người nghỉ đột xuất ở Comebuy, hoặc thay đổi chiến lược bán hàng ở Phoenix dựa trên dữ liệu.",
          time: 150,
        },
        {
          q: "Erzählen Sie von einem Konflikt mit einem Kunden oder Mitarbeiter und wie Sie ihn gelöst haben.",
          vi: "Kể về một mâu thuẫn với khách hàng hoặc nhân viên và cách bạn giải quyết.",
          hint: "STAR, nhấn vào cách bạn giữ bình tĩnh, lắng nghe và tìm giải pháp.",
          time: 150,
        },
        {
          q: "Möchten Sie in Vollzeit oder Teilzeit arbeiten? Kommt Telearbeit für Sie in Frage?",
          vi: "Bạn muốn làm toàn thời gian hay bán thời gian? Bạn có muốn làm từ xa không?",
          hint: "Nói rõ mong muốn. Thể hiện bạn hiểu rằng thời gian đào tạo ban đầu thường cần có mặt tại văn phòng.",
          time: 45,
        },
        {
          q: "Haben Sie Fragen an uns?",
          vi: "Bạn có câu hỏi nào cho chúng tôi không?",
          hint: "Ví dụ: Wie ist die Einarbeitung aufgebaut und wie lange dauert sie? Wie viele Fälle betreut eine Sachbearbeiterin ungefähr? An welchem Standort wäre ich eingesetzt? Wie arbeiten Leistung und Integration zusammen?",
          time: 90,
        },
      ],
    },

    /* ---------------------------------------------------------- */
    sgb: {
      name: "Kiến thức luật SGB cần nắm",
      who: "Có thể hỏi ở mọi phần, nhất là bài tập thực hành và phỏng vấn",
      duration: "Tự ôn",
      description:
        "Tóm tắt các điều luật quan trọng nhất cho Leistungsgewährung. Họ không đòi bạn thuộc lòng, nhưng biết tìm đúng điều luật và hiểu logic sẽ là lợi thế lớn. Tình trạng tháng 11/2026; con số nên kiểm tra lại trước ngày thi.",
      evaluates: ["Hiểu cấu trúc SGB II", "Biết các thủ tục hành chính cơ bản (SGB I, SGB X)", "Biết các thay đổi mới từ 01.07.2026"],
      tips: [
        "Ôn trên gesetze-im-internet.de: SGB II, SGB I, SGB X. Đọc thêm Fachliche Weisungen của BA về §§ 7, 11, 12, 22.",
        "Dùng thuật ngữ mới: “Grundsicherungsgeld” thay cho “Bürgergeld” (cơ quan vẫn được dùng tên cũ đến 31.12.2026).",
        "Học thuộc vài con số: Regelbedarf Stufe 1 = 563 €, Widerspruchsfrist 1 Monat, Bewilligungszeitraum 12 Monate.",
      ],
      replace: true,
      notes: [
        {
          title: "Cải cách 2026: Neue Grundsicherung",
          items: [
            { t: "Hiệu lực", de: "Gesetz zur Umgestaltung der Grundsicherung (13. SGB-II-ÄndG), im Wesentlichen seit 01.07.2026", vi: "Luật được Bundestag thông qua 05.03.2026, phần chính có hiệu lực từ 01.07.2026." },
            { t: "Tên mới", de: "Grundsicherungsgeld (§ 19 SGB II) statt Bürgergeld", vi: "Khoản tiền trợ cấp đổi tên. Quyết định cũ vẫn có hiệu lực, không cần nộp đơn mới chỉ vì đổi tên." },
            { t: "Tài sản", de: "Karenzzeit für Vermögen entfällt; altersabhängige Freibeträge", vi: "Bỏ giai đoạn ân hạn về tài sản. Mức miễn trừ theo tuổi: đến 30 tuổi 5.000 €, từ 31 tuổi 10.000 €, từ 41 tuổi 12.500 €, từ 51 tuổi 20.000 € mỗi người." },
            { t: "Tiền nhà", de: "Karenzzeit für KdU (1 Jahr) bleibt, Deckel 150 % der Angemessenheitsgrenze", vi: "Năm đầu vẫn trả tiền nhà thực tế, nhưng tối đa 150 % mức hợp lý ở địa phương (có ngoại lệ, ví dụ gia đình có con)." },
            { t: "Bỏ hẹn", de: "Meldeversäumnis (§ 32): 1. Mal keine Minderung, danach 30 % für 1 Monat; nach 3 Versäumnissen Wegfall möglich", vi: "Lần đầu không trừ tiền. Các lần sau trừ 30 % trong 1 tháng. Ba lần liên tiếp: có thể mất Regelbedarf, và mất toàn bộ nếu không đến gặp trực tiếp (§ 7b)." },
            { t: "Vi phạm nghĩa vụ", de: "Pflichtverletzung (§§ 31–31b): 30 % für 3 Monate; Arbeitsverweigerung: Regelbedarf entfällt bis 2 Monate", vi: "Tiền nhà đã công nhận không bị trừ. Phải xem xét lý do chính đáng và trường hợp khó khăn đặc biệt." },
            { t: "Ưu tiên việc làm", de: "Vermittlungsvorrang (§ 3a SGB II), Kooperationsplan (§ 15), Verwaltungsakt (§ 15a)", vi: "Ưu tiên đưa vào việc làm. Kế hoạch hợp tác lập chung; nếu khách không hợp tác, Jobcenter có thể ra quyết định hành chính." },
            { t: "Chuyển tiếp", de: "§ 65a SGB II", vi: "Hành vi trước 01.07.2026 xử lý theo luật cũ. Kỳ trợ cấp bắt đầu trước 01.07.2026 vẫn tính tài sản theo luật cũ đến hết kỳ." },
          ],
        },
        {
          title: "SGB II: Ai được hưởng?",
          items: [
            { t: "§ 7 Abs. 1", de: "Leistungsberechtigte", vi: "Từ 15 tuổi đến tuổi nghỉ hưu, có khả năng lao động, cần trợ giúp, cư trú thường xuyên ở Đức." },
            { t: "§ 7 Abs. 1 S. 2", de: "Leistungsausschlüsse für Ausländer", vi: "Loại trừ: người nước ngoài trong 3 tháng đầu, người chỉ có quyền cư trú để tìm việc." },
            { t: "§ 7 Abs. 3, 3a", de: "Bedarfsgemeinschaft, Verantwortungs- und Einstehensgemeinschaft", vi: "BG gồm người hưởng, vợ/chồng/bạn đời, con chưa kết hôn dưới 25 tuổi sống chung. Coi là bạn đời khi: sống chung trên 1 năm, có con chung, cùng chăm con, hoặc dùng chung thu nhập." },
            { t: "§ 7 Abs. 4, 5", de: "Ausschluss: Altersrente, stationäre Einrichtung, BAföG-förderfähige Ausbildung", vi: "Người nhận lương hưu tuổi già, ở cơ sở nội trú trên 6 tháng, sinh viên/học viên được hỗ trợ BAföG bị loại trừ (ngoại lệ § 27)." },
            { t: "§ 8", de: "Erwerbsfähigkeit", vi: "Có thể làm ít nhất 3 giờ mỗi ngày. Nếu không: thuộc SGB XII." },
            { t: "§ 9", de: "Hilfebedürftigkeit; Abs. 5: Haushaltsgemeinschaft", vi: "Không tự trang trải được bằng thu nhập, tài sản. Họ hàng sống chung được giả định có hỗ trợ." },
            { t: "§ 10", de: "Zumutbarkeit", vi: "Gần như mọi công việc đều được coi là phù hợp, trừ các ngoại lệ (sức khỏe, chăm con nhỏ…)." },
          ],
        },
        {
          title: "SGB II: Nhu cầu (Bedarf)",
          items: [
            { t: "§ 20", de: "Regelbedarf 2026 (Nullrunde)", vi: "Stufe 1 (độc thân) 563 € · Stufe 2 (mỗi người trong cặp) 506 € · Stufe 3 (18–24 tuổi sống với bố mẹ) 451 € · Stufe 4 (14–17) 471 € · Stufe 5 (6–13) 390 € · Stufe 6 (0–5) 357 €." },
            { t: "§ 21", de: "Mehrbedarfe", vi: "Mang thai từ tuần 13: 17 %. Nuôi con một mình: 36 % hoặc 12 % mỗi con. Người khuyết tật, ăn kiêng tốn kém, nước nóng đun riêng." },
            { t: "§ 22", de: "Bedarfe für Unterkunft und Heizung (KdU)", vi: "Tiền nhà và sưởi thực tế nếu hợp lý. Abs. 4: xin xác nhận trước khi chuyển nhà. Abs. 5: dưới 25 tuổi cần đồng ý. Abs. 8: vay trả nợ tiền nhà." },
            { t: "§ 24", de: "Abweichende Erbringung", vi: "Abs. 1: vay khi có nhu cầu không thể trì hoãn. Abs. 3: Erstausstattung căn hộ, đồ bầu và sơ sinh, dụng cụ y tế chỉnh hình." },
            { t: "§ 28", de: "Bildung und Teilhabe", vi: "Cho trẻ em: chuyến đi của trường, đồ dùng học tập, ăn trưa, học phụ đạo, hoạt động văn hóa thể thao." },
          ],
        },
        {
          title: "SGB II: Thu nhập và tài sản",
          items: [
            { t: "§ 11", de: "Einkommen, Zuflussprinzip; Abs. 3: einmalige Einnahmen auf 6 Monate verteilt", vi: "Tiền vào trong kỳ trợ cấp là thu nhập. Khoản một lần chia cho 6 tháng. Kindergeld là thu nhập của trẻ." },
            { t: "§ 11a", de: "Nicht zu berücksichtigendes Einkommen", vi: "Ví dụ: Grundsicherungsgeld, tiền bồi thường theo BGB § 253, một phần Elterngeld." },
            { t: "§ 11b", de: "Absetzbeträge und Freibeträge bei Erwerbstätigkeit", vi: "Theo luật trước cải cách (kiểm tra lại): 100 € cơ bản, 20 % phần 100–520 €, 30 % phần 520–1.000 €, 10 % phần 1.000–1.200 € (1.500 € nếu có con)." },
            { t: "§ 12", de: "Vermögen", vi: "Xem mức miễn trừ theo tuổi ở phần cải cách. Được giữ: đồ dùng trong nhà, một xe hợp lý mỗi người có khả năng lao động, nhà ở hợp lý của mình, một số khoản hưu trí." },
            { t: "§ 12a", de: "Vorrangige Leistungen", vi: "Phải xin trước các khoản ưu tiên: ALG I, Kindergeld, Kinderzuschlag, Wohngeld, Unterhaltsvorschuss, lương hưu." },
          ],
        },
        {
          title: "SGB II: Thủ tục",
          items: [
            { t: "§ 6, § 44b", de: "Träger, gemeinsame Einrichtung", vi: "BA chi trả Regelbedarf. Thành phố chi trả KdU và một số khoản khác. Jobcenter là cơ quan chung của cả hai." },
            { t: "§ 37", de: "Antragserfordernis", vi: "Phải nộp đơn. Đơn có hiệu lực từ ngày 1 của tháng nộp đơn." },
            { t: "§ 38", de: "Vertretung der Bedarfsgemeinschaft", vi: "Người hưởng có khả năng lao động được giả định đại diện cho cả BG." },
            { t: "§ 39", de: "Sofortige Vollziehbarkeit", vi: "Khiếu nại quyết định huỷ, giảm trợ cấp không làm tạm dừng hiệu lực." },
            { t: "§ 40", de: "Anwendung des SGB X; Abs. 1: Überprüfung nur 1 Jahr rückwirkend", vi: "Áp dụng SGB X với một số điểm riêng." },
            { t: "§ 41, § 41a", de: "Bewilligungszeitraum 12 Monate; vorläufige Entscheidung", vi: "Thường duyệt 12 tháng. Duyệt tạm thời khi thu nhập chưa rõ (ví dụ tự kinh doanh), quyết toán sau." },
            { t: "§ 42, § 42a", de: "Auszahlung monatlich im Voraus; Darlehen", vi: "Trả trước đầu tháng. Abs. 2: tạm ứng. Khoản vay được trừ dần 5 % Regelbedarf mỗi tháng." },
            { t: "§ 52, § 60, § 63", de: "Datenabgleich, Auskunftspflicht Dritter, Bußgeldvorschriften", vi: "Đối chiếu dữ liệu tự động định kỳ. Bên thứ ba (chủ lao động, ngân hàng) có nghĩa vụ cung cấp thông tin. Vi phạm hành chính khi không báo thay đổi." },
          ],
        },
        {
          title: "SGB I: Quy định chung",
          items: [
            { t: "§ 14, § 15", de: "Beratung, Auskunft", vi: "Khách có quyền được tư vấn về quyền lợi và nghĩa vụ." },
            { t: "§ 16", de: "Antragstellung", vi: "Đơn nộp nhầm cơ quan phải được chuyển ngay đến cơ quan đúng, tính ngày nộp ban đầu." },
            { t: "§ 35", de: "Sozialgeheimnis", vi: "Bảo mật dữ liệu xã hội." },
            { t: "§§ 60–67", de: "Mitwirkungspflichten, Versagung, Nachholung", vi: "§ 60 khai báo và nộp giấy tờ, báo thay đổi. § 66 từ chối hoặc ngừng khi không hợp tác, phải nhắc bằng văn bản và cho thời hạn trước. § 67 bù lại khi đã hợp tác." },
          ],
        },
        {
          title: "SGB X: Thủ tục hành chính",
          items: [
            { t: "§ 20", de: "Untersuchungsgrundsatz", vi: "Cơ quan tự điều tra làm rõ sự việc." },
            { t: "§ 24", de: "Anhörung", vi: "Trước khi ra quyết định bất lợi phải cho người liên quan trình bày ý kiến." },
            { t: "§ 31, § 33, § 35", de: "Verwaltungsakt, Bestimmtheit, Begründung", vi: "Quyết định hành chính phải rõ ràng và có lý do." },
            { t: "§ 37", de: "Bekanntgabe", vi: "Thư gửi qua bưu điện được coi là đã nhận vào ngày thứ 4 sau khi gửi (từ 2025)." },
            { t: "§ 44", de: "Rücknahme eines rechtswidrigen nicht begünstigenden VA (Überprüfungsantrag)", vi: "Sửa quyết định sai gây bất lợi cho khách." },
            { t: "§ 45", de: "Rücknahme eines rechtswidrigen begünstigenden VA", vi: "Huỷ quyết định sai có lợi cho khách, chú ý bảo vệ lòng tin nếu khách không có lỗi." },
            { t: "§ 48", de: "Aufhebung wegen wesentlicher Änderung der Verhältnisse", vi: "Khi hoàn cảnh thay đổi (có việc, thu nhập mới, chuyển nhà)." },
            { t: "§ 50", de: "Erstattung", vi: "Đòi lại khoản đã trả sau khi huỷ quyết định." },
            { t: "§ 16, § 17", de: "Ausgeschlossene Personen, Befangenheit", vi: "Không xử lý hồ sơ của người thân hoặc khi có thể bị coi là thiên vị." },
          ],
        },
        {
          title: "SGG và các luật liên quan",
          items: [
            { t: "§ 84 SGG", de: "Widerspruchsfrist: 1 Monat nach Bekanntgabe", vi: "1 năm nếu thiếu hoặc sai hướng dẫn khiếu nại (§ 66 SGG)." },
            { t: "§ 86b SGG", de: "Eilverfahren (einstweiliger Rechtsschutz)", vi: "Khách có thể xin tòa án xử lý gấp." },
            { t: "SGB XII", de: "Sozialhilfe, Grundsicherung im Alter und bei Erwerbsminderung", vi: "Cho người không có khả năng lao động hoặc đã đến tuổi nghỉ hưu." },
            { t: "SGB III", de: "Arbeitslosengeld I", vi: "Ưu tiên trước SGB II. Nếu ALG I thấp, có thể nhận thêm SGB II (Aufstocker)." },
            { t: "Art. 1, 20 GG", de: "Menschenwürde, Sozialstaatsprinzip", vi: "Nền tảng của mức sống tối thiểu (BVerfG 2010, 2019)." },
          ],
        },
      ],
      questions: [
        { q: "Wer gehört zu einer Bedarfsgemeinschaft?", vi: "Ai thuộc một Bedarfsgemeinschaft?", hint: "§ 7 Abs. 3 SGB II: người có khả năng lao động, vợ/chồng/bạn đời, con chưa kết hôn dưới 25 tuổi sống chung, bố mẹ của con chưa kết hôn dưới 25 tuổi có khả năng lao động.", time: 90 },
        { q: "Was ist der Unterschied zwischen Bedarfsgemeinschaft und Haushaltsgemeinschaft?", vi: "Bedarfsgemeinschaft khác Haushaltsgemeinschaft thế nào?", hint: "BG: thu nhập được tính lẫn cho nhau theo luật (§ 7, § 9 Abs. 2). Haushaltsgemeinschaft: họ hàng hoặc người thân sống chung, chỉ giả định có hỗ trợ (§ 9 Abs. 5), có thể phản bác.", time: 90 },
        { q: "Wann ist eine Person erwerbsfähig?", vi: "Khi nào một người được coi là có khả năng lao động?", hint: "§ 8: có thể làm ít nhất 3 giờ mỗi ngày trên thị trường lao động thông thường trong thời gian dự kiến được.", time: 60 },
        { q: "Was ändert sich durch die neue Grundsicherung seit dem 1. Juli 2026?", vi: "Cải cách Grundsicherung từ 01.07.2026 thay đổi những gì?", hint: "Tên Grundsicherungsgeld; bỏ Karenzzeit tài sản, mức miễn trừ theo tuổi; trần 150 % tiền nhà trong năm đầu; chế tài khi bỏ hẹn và vi phạm nghĩa vụ nghiêm hơn; ưu tiên việc làm.", time: 150 },
        { q: "Wie hoch ist der Regelbedarf für eine alleinstehende Person?", vi: "Regelbedarf cho người độc thân là bao nhiêu?", hint: "563 € (Regelbedarfsstufe 1, năm 2026 giữ nguyên).", time: 30 },
        { q: "Was passiert, wenn eine Kundin ihre Mitwirkungspflichten nicht erfüllt?", vi: "Điều gì xảy ra khi khách không thực hiện nghĩa vụ hợp tác?", hint: "§ 60, § 66 SGB I: nhắc bằng văn bản kèm hậu quả và thời hạn, sau đó có thể từ chối hoặc ngừng trợ cấp. § 67: trả bù nếu sau đó hợp tác.", time: 90 },
        { q: "Was ist eine Anhörung und wann ist sie erforderlich?", vi: "Anhörung là gì và khi nào cần?", hint: "§ 24 SGB X: trước quyết định bất lợi, khách được trình bày ý kiến. Ngoại lệ ở § 24 Abs. 2.", time: 60 },
        { q: "Was ist der Unterschied zwischen § 45 und § 48 SGB X?", vi: "§ 45 và § 48 SGB X khác nhau thế nào?", hint: "§ 45: quyết định sai ngay từ đầu, có lợi cho khách (xem xét bảo vệ lòng tin). § 48: quyết định ban đầu đúng nhưng sau đó hoàn cảnh thay đổi.", time: 90 },
        { q: "Wie lange hat eine Kundin Zeit, Widerspruch einzulegen? Hat der Widerspruch aufschiebende Wirkung?", vi: "Khách có bao lâu để khiếu nại? Khiếu nại có làm tạm dừng quyết định không?", hint: "1 tháng (§ 84 SGG), 1 năm nếu thiếu hướng dẫn khiếu nại. Theo § 39 SGB II, khiếu nại quyết định huỷ hoặc giảm trợ cấp không làm tạm dừng hiệu lực.", time: 60 },
        { q: "Welche Leistungen sind gegenüber dem SGB II vorrangig?", vi: "Những khoản nào được ưu tiên trước SGB II?", hint: "§ 12a, § 5: ALG I, lương hưu, Kindergeld, Kinderzuschlag, Wohngeld, Unterhaltsvorschuss, BAföG.", time: 60 },
        { q: "Ab wann wirkt ein Antrag auf Leistungen nach dem SGB II?", vi: "Đơn xin trợ cấp SGB II có hiệu lực từ khi nào?", hint: "§ 37 Abs. 2: từ ngày 1 của tháng nộp đơn.", time: 30 },
        { q: "Wie wird eine einmalige Einnahme, z. B. eine Steuererstattung, berücksichtigt?", vi: "Khoản thu một lần, ví dụ tiền hoàn thuế, được tính thế nào?", hint: "§ 11 Abs. 3: tính vào tháng sau khi nhận; nếu làm mất hết trợ cấp tháng đó thì chia cho 6 tháng.", time: 60 },
        { q: "Was ist der Unterschied zwischen SGB II und SGB XII?", vi: "SGB II khác SGB XII thế nào?", hint: "SGB II: người có khả năng lao động và gia đình. SGB XII: người không có khả năng lao động hoặc đã đến tuổi hưu.", time: 60 },
      ],
    },

    /* ---------------------------------------------------------- */
    offer: {
      name: "Lương và điều kiện (TV-L)",
      who: "HR",
      duration: "Sau Auswahltag",
      description:
        "Ở khu vực công, lương theo bảng lương tập thể TV-L. Bạn không đàm phán mức lương như doanh nghiệp tư nhân, nhưng có thể đề nghị tính kinh nghiệm phù hợp để xếp bậc (Stufe) cao hơn.",
      evaluates: ["Hiểu cách tính lương khu vực công", "Kỳ vọng thực tế"],
      tips: [
        "Lương: Entgeltgruppe 9b TV-L. Bậc 1 dành cho người chưa có kinh nghiệm liên quan. Xem bảng lương trên tdl-online.de.",
        "Có thể đề nghị tính kinh nghiệm trước đây là “förderliche Zeiten” để xếp bậc cao hơn (§ 16 Abs. 2 TV-L). Chuẩn bị giấy xác nhận công việc (Arbeitszeugnis).",
        "Thời gian thử việc thường 6 tháng (§ 2 Abs. 4 TV-L). Hợp đồng không thời hạn (unbefristet).",
        "Phúc lợi đã ghi: 30 ngày phép, làm từ xa, hưu trí bổ sung (VBL), hỗ trợ Deutschlandticket.",
      ],
      replace: true,
      questions: [
        { q: "Wann könnten Sie bei uns anfangen?", vi: "Khi nào bạn có thể bắt đầu?", hint: "Kiểm tra thời hạn báo nghỉ ở Comebuy (Kündigungsfrist) và nêu ngày cụ thể.", time: 45 },
        { q: "Ihnen ist bekannt, dass die Stelle nach EGr. 9b TV-L vergütet wird. Haben Sie Fragen dazu?", vi: "Bạn biết vị trí này được trả lương theo nhóm 9b TV-L. Bạn có câu hỏi gì không?", hint: "Hỏi về xếp bậc: “Können meine Berufserfahrungen als Vertriebs- und Filialleiterin als förderliche Zeiten bei der Stufenzuordnung berücksichtigt werden?”", time: 60 },
        { q: "Welche Nachweise können Sie uns noch nachreichen?", vi: "Bạn có thể nộp bổ sung giấy tờ gì?", hint: "Bằng LL.B. và bảng điểm, Arbeitszeugnis (không quá 3 năm, theo yêu cầu của tin tuyển dụng), giấy tờ cư trú và giấy phép lao động nếu cần.", time: 60 },
      ],
    },
  },
});

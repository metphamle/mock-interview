/*
 * CÂU HỎI KINH ĐIỂN BẰNG TIẾNG ĐỨC
 * ------------------------------------------------------------
 * Vòng dùng chung cho các vị trí phỏng vấn bằng tiếng Đức (thêm "klassisch"
 * vào rounds của vị trí). Câu trả lời mẫu (sample) viết theo văn nói và dựa
 * trên CV của bạn. Phần trong [ ] là chỗ thay bằng thông tin thật của bạn.
 */
window.ROUNDS = window.ROUNDS || {};
window.ROUNDS.klassisch = {
  name: "Câu hỏi kinh điển",
  who: "Có thể xuất hiện ở mọi cuộc nói chuyện trong ngày tuyển chọn",
  duration: "1–2 phút mỗi câu",
  description:
    "Những câu gần như buổi phỏng vấn nào ở Đức cũng hỏi: điểm mạnh, điểm yếu, động lực, 5 năm tới, xử lý áp lực và phê bình. Câu trả lời mẫu dựa trên kinh nghiệm thật trong CV của bạn.",
  evaluates: [
    "Bạn hiểu rõ bản thân và trung thực",
    "Mỗi ý có ví dụ cụ thể",
    "Câu trả lời gắn với vị trí đang ứng tuyển",
  ],
  tips: [
    "Đừng học thuộc từng chữ. Nhớ ý chính và ví dụ, rồi nói bằng lời của bạn.",
    "Mỗi câu trả lời nên dài 45–90 giây.",
    "Phần trong [ ] là chỗ bạn thay bằng thông tin thật. Đừng nói ví dụ không có thật.",
  ],
  questions: [
    {
      q: "Was sind Ihre Stärken?",
      vi: "Điểm mạnh của bạn là gì?",
      why: "Điểm mạnh có liên quan đến công việc không, và có ví dụ chứng minh không.",
      hint: "Chọn 2–3 điểm mạnh khớp với JD: làm việc chính xác, giao tiếp tốt, làm việc độc lập. Mỗi điểm một ví dụ.",
      sample:
        "Ich würde drei Stärken nennen. Erstens arbeite ich sehr strukturiert und genau. Das habe ich im Jurastudium gelernt, wo jedes Detail im Sachverhalt zählt. Zweitens kann ich gut mit Menschen umgehen, auch wenn sie verärgert sind. Als Filialleiterin habe ich jeden Tag mit Kundinnen, Kunden und meinem Team zu tun, und ich bleibe auch in stressigen Situationen ruhig. Und drittens arbeite ich gern selbstständig. Bei Phoenix habe ich fast drei Jahre remote gearbeitet und meine Aufgaben komplett selbst organisiert.",
    },
    {
      q: "Was sind Ihre Schwächen?",
      vi: "Điểm yếu của bạn là gì?",
      why: "Bạn có trung thực và biết tự cải thiện không.",
      hint: "Một điểm yếu thật, không phải kỹ năng cốt lõi của vị trí, kèm việc bạn đang làm để khắc phục. Tránh câu sáo như “Ich bin zu perfektionistisch”.",
      sample:
        "Eine Schwäche von mir ist, dass ich manchmal zu viel selbst erledigen möchte, statt Aufgaben abzugeben. Als ich die Filialleitung übernommen habe, habe ich oft selbst Schichten übernommen, statt das Team stärker einzubinden. Inzwischen verteile ich Aufgaben bewusster und vertraue meinem Team mehr, und das funktioniert viel besser. Außerdem ist Deutsch nicht meine Muttersprache. Bei sehr komplexen Schreiben nehme ich mir deshalb etwas mehr Zeit und lese alles noch einmal Korrektur, damit es fehlerfrei ist.",
    },
    {
      q: "Beschreiben Sie sich in drei Worten.",
      vi: "Hãy mô tả bản thân bằng ba từ.",
      hint: "Ba tính từ, mỗi từ một câu giải thích ngắn.",
      time: 60,
      sample:
        "Zuverlässig, strukturiert und empathisch. Zuverlässig, weil mein Team bei Comebuy weiß, dass es sich auf mich verlassen kann. Strukturiert, weil ich auch bei viel Arbeit den Überblick behalte. Und empathisch, weil ich gut zuhören kann und verstehe, wenn jemand in einer schwierigen Lage ist.",
    },
    {
      q: "Warum sollten wir gerade Sie einstellen?",
      vi: "Vì sao chúng tôi nên chọn bạn?",
      hint: "Ba lý do: bằng cấp đúng yêu cầu, kinh nghiệm làm việc với con người, động lực.",
      sample:
        "Weil ich drei Dinge mitbringe, die für diese Stelle wichtig sind. Erstens einen rechtswissenschaftlichen Abschluss, mit dem ich Gesetze sicher anwenden kann. Zweitens Erfahrung im Umgang mit Menschen, aus dem Vertrieb und aus der Filialleitung, also auch mit schwierigen Gesprächen. Und drittens kann ich selbstständig und strukturiert arbeiten. Dazu kommt meine Motivation: Ich möchte eine Arbeit machen, die für Menschen wirklich einen Unterschied macht.",
    },
    {
      q: "Wo sehen Sie sich in fünf Jahren?",
      vi: "Bạn thấy mình ở đâu sau 5 năm nữa?",
      hint: "Cho thấy bạn muốn gắn bó và phát triển trong Jobcenter.",
      sample:
        "In fünf Jahren sehe ich mich als erfahrene Sachbearbeiterin, die auch schwierige Fälle sicher bearbeitet und vielleicht neue Kolleginnen und Kollegen einarbeitet. Ich könnte mir auch vorstellen, mich zu spezialisieren, zum Beispiel auf Widersprüche oder bestimmte Rechtsfragen. Auf jeden Fall möchte ich mich langfristig im Jobcenter weiterentwickeln.",
    },
    {
      q: "Was motiviert Sie?",
      vi: "Điều gì tạo động lực cho bạn?",
      sample:
        "Mich motiviert es, wenn ich am Ende des Tages sehe, dass meine Arbeit etwas bewirkt hat. Bei Comebuy ist das zum Beispiel, wenn eine neue Mitarbeiterin nach der Einarbeitung selbstständig arbeiten kann. Im Jobcenter wäre das, wenn eine Familie pünktlich ihr Geld bekommt und ihre Miete zahlen kann. Und mich motiviert es, Neues zu lernen. Im SGB II gibt es ja ständig etwas Neues.",
    },
    {
      q: "Wie gehen Sie mit Stress und Zeitdruck um?",
      vi: "Bạn xử lý căng thẳng và áp lực thời gian thế nào?",
      sample:
        "Ich bleibe in stressigen Situationen meistens ruhig. Mir hilft es, mir kurz einen Überblick zu verschaffen: Was ist dringend, was kann warten? Dann arbeite ich Schritt für Schritt ab. In der Filiale ist es zum Beispiel am Wochenende oft sehr voll, und trotzdem muss alles korrekt laufen. Privat gleiche ich Stress mit [Sport, Spaziergängen …] aus.",
    },
    {
      q: "Arbeiten Sie lieber im Team oder allein?",
      vi: "Bạn thích làm việc nhóm hay một mình?",
      time: 60,
      sample:
        "Ehrlich gesagt beides. Ich arbeite gern selbstständig an meinen Fällen und übernehme dafür auch die Verantwortung. Gleichzeitig ist mir der Austausch im Team wichtig, gerade bei schwierigen Rechtsfragen. Vier Augen sehen mehr als zwei.",
    },
    {
      q: "Wie gehen Sie mit Kritik um?",
      vi: "Bạn tiếp nhận lời phê bình thế nào?",
      hint: "Kể một lần nhận góp ý thật và bạn đã thay đổi gì.",
      sample:
        "Ich sehe Kritik als Chance, besser zu werden. Wenn ich Kritik bekomme, höre ich zuerst zu und frage nach, damit ich genau verstehe, was gemeint ist. Zum Beispiel hat mir [meine Vorgesetzte bei Comebuy] einmal gesagt, dass [die Schichtpläne zu kurzfristig kamen]. Seitdem [plane ich zwei Wochen im Voraus], und das hat für das ganze Team viel verbessert.",
    },
    {
      q: "Was war Ihr größter beruflicher Erfolg?",
      vi: "Thành công lớn nhất trong công việc của bạn là gì?",
      sample:
        "Mein größter beruflicher Erfolg war bei Phoenix. Wir haben die Vertriebsziele vier Quartale hintereinander übertroffen, und daran hatte ich einen großen Anteil, weil ich die Verkaufsdaten analysiert und unsere Strategie angepasst habe. Persönlich bin ich auch stolz darauf, dass ich parallel dazu mein Jurastudium in Deutschland abgeschlossen habe, in einer Sprache, die nicht meine Muttersprache ist.",
    },
    {
      q: "Erzählen Sie von einem Misserfolg. Was haben Sie daraus gelernt?",
      vi: "Kể về một thất bại. Bạn học được gì?",
      hint: "Chọn một ví dụ thật. Câu mẫu dưới đây chỉ là khung.",
      sample:
        "[Ein echtes Beispiel wählen.] Bei Phoenix habe ich zum Beispiel am Anfang eine Verkaufsaktion geplant, die kaum Ergebnisse gebracht hat, weil ich die Zielgruppe nicht genau genug analysiert hatte. Daraus habe ich gelernt, Entscheidungen vorher mit Zahlen zu prüfen. Danach habe ich für jede Aktion zuerst die Daten ausgewertet, und genau das hat später zu unseren guten Quartalsergebnissen beigetragen.",
    },
    {
      q: "Wie würden Ihre Kolleginnen und Kollegen Sie beschreiben?",
      vi: "Đồng nghiệp sẽ mô tả bạn thế nào?",
      time: 60,
      sample:
        "Ich glaube, sie würden sagen: zuverlässig, ruhig und hilfsbereit. Bei Comebuy wissen alle, dass sie mich anrufen können, wenn es ein Problem gibt. Und ich glaube, sie würden auch sagen, dass ich klar kommuniziere, was ich erwarte.",
    },
    {
      q: "Was machen Sie in Ihrer Freizeit?",
      vi: "Bạn làm gì trong thời gian rảnh?",
      hint: "Nói thật, ngắn gọn. Câu hỏi này để làm quen, không có đáp án đúng sai.",
      time: 60,
      sample:
        "[An deine echten Hobbys anpassen.] In meiner Freizeit [lese ich gern, koche vietnamesisch und gehe joggen]. Das hilft mir, nach der Arbeit abzuschalten.",
    },
    {
      q: "Warum haben Sie sich bei uns beworben und nicht bei einer Kanzlei?",
      vi: "Vì sao bạn ứng tuyển ở đây mà không phải văn phòng luật?",
      sample:
        "Mit meinem LL.B. wäre die Arbeit in einer Kanzlei nur eingeschränkt möglich. Aber ehrlich gesagt reizt mich die Verwaltung auch mehr. Hier wende ich das Recht direkt an und treffe selbst Entscheidungen, die für Menschen sofort spürbar sind. Und ich habe direkten Kontakt mit den Menschen, das ist mir wichtig.",
    },
    {
      q: "Sie haben noch nicht in einer Behörde gearbeitet. Warum trauen Sie sich die Stelle zu?",
      vi: "Bạn chưa từng làm việc ở cơ quan nhà nước. Vì sao bạn tin mình làm được?",
      why: "Điểm yếu lớn nhất trong hồ sơ so với JD. Họ muốn xem bạn trả lời có tự tin không.",
      sample:
        "Es stimmt, ich habe noch nicht in einer Behörde gearbeitet. Aber ich bringe die rechtlichen Grundlagen aus dem Studium mit, auch im Verwaltungsrecht. Und ich habe gezeigt, dass ich mich schnell in neue Aufgaben einarbeite, zum Beispiel als ich die Filialleitung bei Comebuy übernommen habe. Dafür gibt es ja auch die Einarbeitung. Meine Erfahrung mit Kundinnen, Kunden und Teams ist außerdem ein Vorteil, den viele Berufseinsteiger nicht haben.",
    },
    {
      q: "Was erwarten Sie von Ihrer Führungskraft?",
      vi: "Bạn mong đợi gì ở người quản lý của mình?",
      time: 60,
      sample:
        "Ich wünsche mir eine Führungskraft, die klar sagt, was sie erwartet, regelmäßig Feedback gibt und ansprechbar ist, wenn es schwierige Fälle gibt. Gleichzeitig schätze ich es, wenn man mir Vertrauen schenkt und mich selbstständig arbeiten lässt.",
    },
    {
      q: "Wie setzen Sie Prioritäten, wenn viele Aufgaben gleichzeitig anstehen?",
      vi: "Bạn sắp xếp ưu tiên thế nào khi nhiều việc cùng lúc?",
      sample:
        "Ich unterscheide zwischen dringend und wichtig. Ganz oben steht alles, was Menschen existenziell betrifft oder eine Frist hat, zum Beispiel wenn jemand gar kein Geld mehr hat. Danach kommt alles, was die nächste Zahlung beeinflusst. Routineaufgaben plane ich in feste Zeitblöcke ein. Und ich arbeite mit einer Aufgabenliste, die ich jeden Morgen kurz aktualisiere.",
    },
    {
      q: "Wie gehen Sie mit eigenen Fehlern um?",
      vi: "Bạn xử lý lỗi của chính mình thế nào?",
      time: 60,
      sample:
        "Ich stehe zu meinen Fehlern. Wenn mir etwas passiert, sage ich es sofort und kümmere mich um eine Lösung. Danach überlege ich, warum es passiert ist und wie ich es in Zukunft vermeide. Gerade in der Leistungsgewährung ist das wichtig, weil Fehler direkt Menschen betreffen.",
    },
    {
      q: "Was machen Sie, wenn Sie bei einem Fall nicht weiterwissen?",
      vi: "Bạn làm gì khi gặp hồ sơ mà bạn không biết xử lý?",
      time: 60,
      sample:
        "Dann sage ich ehrlich, dass ich es noch nicht weiß, und finde es heraus: im Gesetz, in den Fachlichen Weisungen oder indem ich eine erfahrene Kollegin frage. Ich würde nie einfach etwas raten, gerade wenn es um Leistungen für Menschen geht.",
    },
    {
      q: "Haben Sie sich auch woanders beworben?",
      vi: "Bạn có ứng tuyển ở nơi khác không?",
      hint: "Trả lời thật. Nếu có, không cần nêu tên, và nói vì sao nơi này là ưu tiên.",
      time: 45,
      sample:
        "[Anpassen.] Ja, ich habe mich auch auf ein paar andere Stellen beworben, vor allem in der Verwaltung. Aber das Jobcenter ist für mich die erste Wahl, weil diese Stelle genau zu meinem Studium und zu meiner Erfahrung passt.",
    },
  ],
};

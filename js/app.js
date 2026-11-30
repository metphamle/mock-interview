/* Phòng Phỏng Vấn — ứng dụng tĩnh, không cần server.
 * Dữ liệu: js/data/rounds.js (vòng chung) và js/data/positions.js (vị trí).
 * Tiến độ lưu trong localStorage của trình duyệt.
 */
(function () {
  "use strict";

  const ROUNDS = window.ROUNDS || {};
  const POSITIONS = window.POSITIONS || [];
  const DEFAULT_ORDER = window.DEFAULT_ROUND_ORDER || Object.keys(ROUNDS);
  const DEFAULT_TIME = 120;
  const STORE_KEY = "phongphongvan.progress.v1";

  const app = document.getElementById("app");
  const practiceEl = document.getElementById("practice");

  /* ---------- Tiện ích ---------- */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const fmtDate = (t) => new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

  /* ---------- Lưu tiến độ ---------- */
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (e) { progress = {}; }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* bộ nhớ bị chặn: bỏ qua */ }
  }
  const qKey = (posId, roundId, q) => `${posId}|${roundId}|${q}`;
  const getRec = (posId, roundId, q) => progress[qKey(posId, roundId, q)];

  /* ---------- Ghép dữ liệu vị trí + vòng ---------- */
  function getPosition(id) { return POSITIONS.find((p) => p.id === id); }

  const SAMPLES = window.SAMPLES || {};
  const PERSONAL = window.PERSONAL_ROUND;
  if (PERSONAL && PERSONAL.id && !ROUNDS[PERSONAL.id]) ROUNDS[PERSONAL.id] = PERSONAL;

  function roundsFor(pos) {
    let order = (pos.rounds || DEFAULT_ORDER).slice();
    if (PERSONAL && PERSONAL.id && !order.includes(PERSONAL.id)) {
      const at = order.indexOf(PERSONAL.after);
      order.splice(at >= 0 ? at + 1 : 0, 0, PERSONAL.id);
    }
    return order.map((rid) => {
      const base = ROUNDS[rid] || {};
      const extra = (pos.custom || {})[rid] || {};
      const baseQs = extra.replace ? [] : base.questions || [];
      const rmode = extra.mode || base.mode;
      return {
        id: rid,
        name: extra.name || base.name || rid,
        who: extra.who || base.who,
        duration: extra.duration || base.duration,
        description: extra.description || base.description,
        evaluates: extra.evaluates || base.evaluates || [],
        tips: (base.tips || []).concat(extra.tips || []),
        questions: baseQs.concat(extra.questions || []).map((x) => {
          const y = rmode && !x.mode ? { ...x, mode: rmode } : { ...x };
          if (!y.sample && SAMPLES[y.q]) y.sample = SAMPLES[y.q];
          return y;
        }),
        notes: extra.notes || base.notes || [],
      };
    });
  }

  function statsFor(pos, round) {
    let done = 0, sum = 0;
    for (const item of round.questions) {
      const r = getRec(pos.id, round.id, item.q);
      if (r) { done++; sum += r.rating || 0; }
    }
    return { total: round.questions.length, done, avg: done ? sum / done : 0 };
  }
  function posStats(pos) {
    let total = 0, done = 0;
    for (const r of roundsFor(pos)) { const s = statsFor(pos, r); total += s.total; done += s.done; }
    return { total, done };
  }

  function ratingPill(rec) {
    if (!rec) return h("span", { class: "pill pill-none" }, "Chưa luyện");
    const good = rec.rating >= 4;
    return h("span", { class: `pill ${good ? "pill-good" : "pill-low"}` }, `${rec.rating}/5`);
  }

  /* ---------- Trang chủ ---------- */
  function renderHome() {
    const grid = h("div", { class: "pos-grid" });
    const search = h("input", {
      class: "search", id: "search-pos", type: "search", placeholder: "Tìm vị trí…", "aria-label": "Tìm vị trí",
      oninput: () => fill(search.value),
    });
    function fill(term) {
      grid.replaceChildren();
      const t = norm(term || "");
      const list = POSITIONS.filter((p) => !t || norm(p.name + " " + (p.summary || "")).includes(t));
      if (!list.length) {
        grid.append(h("div", { class: "empty" }, h("h3", {}, "Không tìm thấy vị trí"), h("p", { class: "muted" }, "Thử từ khoá khác, hoặc thêm vị trí mới trong file js/data/positions.js.")));
        return;
      }
      for (const p of list) {
        const s = posStats(p);
        const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
        grid.append(
          h("a", { class: "pos-card", href: `#vt--${p.id}` },
            h("h3", {}, p.name),
            p.summary ? h("p", { class: "muted" }, p.summary) : null,
            h("div", { class: "meta" }, h("span", {}, p.level || ""), h("span", {}, `${s.done}/${s.total} câu đã luyện`)),
            h("div", { class: "meter", "aria-hidden": "true" }, h("span", { style: `width:${pct}%` }))
          )
        );
      }
    }
    fill("");

    app.replaceChildren(
      h("section", { class: "hero" },
        h("span", { class: "eyebrow" }, "Luyện phỏng vấn"),
        h("h1", {}, "Chọn vị trí bạn muốn luyện"),
        h("p", { class: "lede" }, "Mỗi vị trí có đủ các vòng tuyển dụng từ sàng lọc CV đến đàm phán lương. Xem câu hỏi thường gặp, luyện trả lời có hẹn giờ và tự chấm điểm.")
      ),
      POSITIONS.length > 6 ? search : null,
      POSITIONS.length ? grid : h("div", { class: "empty" }, h("h3", {}, "Chưa có vị trí nào"), h("p", { class: "muted" }, "Thêm vị trí trong file js/data/positions.js."))
    );
  }

  /* ---------- Trang vị trí ---------- */
  let qFilter = "all";

  function renderPosition(posId, roundId) {
    const pos = getPosition(posId);
    if (!pos) return renderNotFound();
    const rounds = roundsFor(pos);
    const current = rounds.find((r) => r.id === roundId) || rounds[0];

    const pipeline = h("ol", { class: "pipeline", "aria-label": "Các vòng tuyển dụng" },
      rounds.map((r, i) => {
        const s = statsFor(pos, r);
        return h("li", {},
          h("button", {
            class: `step${s.total && s.done === s.total ? " done" : ""}`,
            "aria-current": r.id === current.id ? "step" : null,
            onclick: () => { location.hash = `#vt--${pos.id}--${r.id}`; },
          },
            h("span", { class: "dot-line" }, h("span", { class: "dot" }, i + 1), h("span", { class: "line" })),
            h("span", { class: "label" }, r.name),
            h("span", { class: "count" }, s.total ? `${s.done}/${s.total} câu` : r.notes.length ? `${r.notes.length} nhóm ghi chú` : "Chưa có câu hỏi")
          )
        );
      })
    );

    const mockQs = buildMockInterview(pos, rounds);

    app.replaceChildren(
      h("section", { class: "pos-head" },
        h("a", { class: "crumb", href: "#vi-tri" }, "← Tất cả vị trí"),
        h("h1", {}, pos.name),
        pos.summary ? h("p", { class: "lede" }, pos.summary) : null,
        h("div", { class: "row" },
          h("button", { class: "btn btn-primary", disabled: !mockQs.length, onclick: () => startPractice(pos, mockQs, "Phỏng vấn thử trọn quy trình") }, "Phỏng vấn thử trọn quy trình"),
          h("span", { class: "muted" }, `${mockQs.length} câu, lấy ngẫu nhiên từ các vòng`)
        )
      ),
      pipeline,
      renderRound(pos, current, rounds.indexOf(current))
    );
  }

  function renderRound(pos, round, index) {
    const s = statsFor(pos, round);
    const listEl = h("ul", { class: "qlist" });

    function fillList() {
      listEl.replaceChildren();
      const items = round.questions.filter((item) => {
        const rec = getRec(pos.id, round.id, item.q);
        if (qFilter === "todo") return !rec;
        if (qFilter === "weak") return rec && rec.rating < 4;
        return true;
      });
      if (!items.length) {
        listEl.append(h("li", { class: "empty" }, h("p", { class: "muted" }, round.questions.length ? "Không có câu nào khớp bộ lọc." : "Vòng này chưa có câu hỏi. Thêm câu hỏi trong js/data/positions.js (phần custom của vị trí).")));
        return;
      }
      for (const item of items) {
        const rec = getRec(pos.id, round.id, item.q);
        listEl.append(
          h("li", {},
            h("details", { class: "qitem" },
              h("summary", {}, h("span", { class: "qtext" }, item.q, item.vi ? h("span", { class: "qvi" }, item.vi) : null), item.mode === "write" ? h("span", { class: "mode-pill mode-write" }, "Bài viết") : null, ratingPill(rec)),
              h("div", { class: "qbody" },
                item.why ? h("div", {}, h("div", { class: "label" }, "Người phỏng vấn muốn biết"), h("p", {}, item.why)) : null,
                item.hint ? h("div", {}, h("div", { class: "label" }, "Gợi ý trả lời"), h("p", {}, item.hint)) : null,
                item.sample ? sampleBlock(item, pos) : null,
                rec && rec.answer ? h("div", {}, h("div", { class: "label" }, `Câu trả lời lần trước (${fmtDate(rec.at)})`), h("p", { style: "white-space:pre-wrap" }, rec.answer)) : null,
                h("div", { class: "row" },
                  h("button", { class: "btn btn-sm btn-primary", onclick: () => startPractice(pos, [{ roundId: round.id, roundName: round.name, ...item }], round.name) }, "Luyện câu này")
                )
              )
            )
          )
        );
      }
    }

    const filters = h("div", { class: "filters", role: "group", "aria-label": "Lọc câu hỏi" },
      [["all", "Tất cả"], ["todo", "Chưa luyện"], ["weak", "Cần luyện lại"]].map(([v, label]) =>
        h("button", {
          class: "chip", "aria-pressed": String(qFilter === v),
          onclick: (e) => {
            qFilter = v;
            filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
            e.currentTarget.setAttribute("aria-pressed", "true");
            fillList();
          },
        }, label)
      )
    );
    fillList();

    const roundQs = round.questions.map((item) => ({ roundId: round.id, roundName: round.name, ...item }));

    return h("section", { class: "round" },
      h("div", { class: "round-main" },
        h("div", { style: "display:grid;gap:8px" },
          h("span", { class: "eyebrow" }, `Vòng ${index + 1}`),
          h("h2", {}, round.name),
          round.description ? h("p", { class: "lede" }, round.description) : null
        ),
        !roundQs.length && round.notes.length ? null : h("div", { class: "row" },
          h("button", { class: "btn btn-primary", disabled: !roundQs.length, onclick: () => startPractice(pos, shuffle(roundQs).slice(0, 10), round.name) }, "Luyện vòng này"),
          h("span", { class: "muted" }, s.total ? `Đã luyện ${s.done}/${s.total} câu${s.done ? `, điểm trung bình ${s.avg.toFixed(1)}/5` : ""}` : "")
        ),
        round.notes.length ? renderNotes(round.notes) : null,
        round.questions.length ? h("h3", {}, "Câu hỏi luyện tập") : null,
        round.questions.length ? filters : null,
        round.questions.length || !round.notes.length ? listEl : null
      ),
      h("aside", { class: "round-side" },
        h("dl", { class: "facts" },
          round.who ? [h("dt", {}, "Ai phỏng vấn"), h("dd", {}, round.who)] : null,
          round.duration ? [h("dt", {}, "Thời lượng"), h("dd", {}, round.duration)] : null
        ),
        round.evaluates.length ? h("div", {}, h("h3", {}, "Họ đánh giá"), h("ul", { class: "list" }, round.evaluates.map((t) => h("li", {}, t)))) : null,
        round.tips.length ? h("div", {}, h("h3", {}, "Mẹo chuẩn bị"), h("ul", { class: "list" }, round.tips.map((t) => h("li", {}, t)))) : null
      )
    );
  }

  function sampleBlock(item, pos) {
    const lang = item.lang || pos.lang || (item.vi ? "de-DE" : "vi-VN");
    return h("div", { class: "sample" },
      h("div", { class: "row", style: "justify-content:space-between" },
        h("div", { class: "label" }, "Câu trả lời mẫu (văn nói)"),
        canSpeak ? h("button", { class: "btn btn-sm", onclick: () => speak(item.sample, lang) }, "Nghe câu mẫu") : null
      ),
      h("p", { lang: lang.slice(0, 2) }, item.sample),
      /\[/.test(item.sample) ? h("p", { class: "muted small" }, "Phần trong [ ] là chỗ bạn thay bằng thông tin thật của mình.") : null
    );
  }

  function renderNotes(notes) {
    return h("div", { class: "notes" },
      notes.map((sec) =>
        h("details", { class: "note-sec" },
          h("summary", {}, h("span", {}, sec.title), h("span", { class: "muted" }, `${sec.items.length} mục`)),
          h("dl", { class: "note-list" },
            sec.items.map((it) => [
              h("dt", {}, it.t),
              h("dd", {}, it.de ? h("span", { class: "note-de", lang: "de" }, it.de) : null, it.vi ? h("span", {}, it.vi) : null),
            ])
          )
        )
      )
    );
  }

  /* Lấy ngẫu nhiên câu hỏi từ từng vòng để mô phỏng cả quy trình */
  function buildMockInterview(pos, rounds) {
    const perRound = { cv: 1, hr: 2, test: 1, tech: 3, beh: 2, final: 1, offer: 1, "ve-ban": 2, vorstellung: 1, fall: 1, rollenspiel: 2, gruppe: 1, interview: 3, klassisch: 3, sgb: 2, jd: 0 };
    const out = [];
    for (const r of rounds) {
      const n = perRound[r.id] != null ? perRound[r.id] : 2;
      shuffle(r.questions).slice(0, n).forEach((item) => out.push({ roundId: r.id, roundName: r.name, ...item }));
    }
    return out;
  }

  /* ---------- Luyện tập ---------- */
  const CHECKS_GENERAL = [
    "Trả lời đúng trọng tâm câu hỏi",
    "Có ví dụ cụ thể từ kinh nghiệm thật",
    "Có số liệu hoặc kết quả rõ ràng",
    "Liên hệ được với vị trí đang ứng tuyển",
    "Ngắn gọn, không lan man",
  ];
  const CHECKS_SPOKEN = [
    "Nói trôi chảy, ít ngập ngừng",
    "Giọng rõ ràng, tốc độ vừa phải",
  ];
  const CHECKS_STAR = [
    "Nêu rõ tình huống (S) và nhiệm vụ (T)",
    "Phần lớn thời gian nói về hành động của chính tôi (A)",
    "Có kết quả cụ thể, đo được (R)",
    "Rút ra được bài học",
    "Không đổ lỗi cho người khác",
  ];

  let session = null;
  let timerId = null;

  function startPractice(pos, items, title) {
    if (!items.length) return;
    items = items.map((x) => (pos.lang && !x.lang ? { ...x, lang: pos.lang } : x));
    session = { pos, items, title, i: 0, results: [] };
    practiceEl.hidden = false;
    document.body.style.overflow = "hidden";
    renderQuestion();
  }

  function closePractice() {
    clearInterval(timerId);
    cleanup();
    session = null;
    practiceEl.hidden = true;
    practiceEl.replaceChildren();
    document.body.style.overflow = "";
    route();
  }

  /* ---------- Giọng nói: đọc câu hỏi, ghi âm, chuyển lời nói thành chữ ---------- */
  const SETTINGS_KEY = "phongphongvan.settings.v1";
  let settings = { autoRead: true, listenOnly: false };
  try { Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}")); } catch (e) { /* bỏ qua */ }
  function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* bỏ qua */ } }

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canSpeak = "speechSynthesis" in window;
  const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const langOf = (item) => item.lang || (item.vi ? "de-DE" : "vi-VN");
  let cleanupFns = [];
  function cleanup() { cleanupFns.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); cleanupFns = []; }

  function speak(text, lang) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = lang.startsWith("de") ? 0.92 : 1;
    const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.replace("_", "-").startsWith(lang.slice(0, 2)));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  /* Khối luyện nói: ghi âm + bản ghi chữ */
  function speakingPanel(item, answer, onTranscript) {
    const lang = langOf(item);
    let recorder = null, stream = null, recog = null, chunks = [], recording = false, recSeconds = 0, recTimer = null, audioUrl = null;
    let finalText = "";

    const status = h("span", { class: "rec-status muted", "aria-live": "polite" }, "");
    const audio = h("audio", { controls: true, hidden: true, preload: "auto" });
    const btn = h("button", { class: "btn btn-primary btn-rec", onclick: () => (recording ? stop() : start()) }, h("span", { class: "rec-dot", "aria-hidden": "true" }), "Bắt đầu nói");
    let hasTake = false;
    const notes = [];
    if (!canRecord) notes.push("Trình duyệt này không cho ghi âm. Bạn vẫn có thể nói to và tự ghi ý chính vào ô bên dưới.");
    if (!Recognition) notes.push("Trình duyệt này không chuyển lời nói thành chữ. Dùng Chrome hoặc Edge để thấy bản ghi chữ. Bạn vẫn ghi âm và nghe lại được.");

    function setBtn(label, on) {
      btn.replaceChildren(h("span", { class: "rec-dot", "aria-hidden": "true" }), label);
      btn.classList.toggle("is-recording", on);
    }

    async function start() {
      if (canSpeak) speechSynthesis.cancel();
      if (hasTake) { answer.value = ""; onTranscript(); }
      finalText = answer.value ? answer.value.trim() + " " : "";
      if (canRecord) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (e) {
          status.textContent = "Không mở được micro. Hãy cho phép trình duyệt dùng micro rồi thử lại.";
          return;
        }
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = () => {
          if (audioUrl) URL.revokeObjectURL(audioUrl);
          audioUrl = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
          audio.src = audioUrl;
          audio.hidden = false;
        };
        recorder.start();
      }
      if (Recognition) {
        recog = new Recognition();
        recog.lang = lang;
        recog.continuous = true;
        recog.interimResults = true;
        recog.onresult = (ev) => {
          let interim = "";
          for (let k = ev.resultIndex; k < ev.results.length; k++) {
            const r = ev.results[k];
            if (r.isFinal) finalText += r[0].transcript.trim() + " ";
            else interim += r[0].transcript;
          }
          answer.value = (finalText + interim).trim();
          onTranscript();
        };
        recog.onend = () => { if (recording && recog) { try { recog.start(); } catch (e) { /* bỏ qua */ } } };
        recog.onerror = (ev) => { if (ev.error === "not-allowed") status.textContent = "Trình duyệt chặn chuyển lời nói thành chữ."; };
        try { recog.start(); } catch (e) { /* bỏ qua */ }
      }
      recording = true;
      recSeconds = 0;
      setBtn("Dừng", true);
      status.textContent = "Đang ghi 00:00";
      recTimer = setInterval(() => { recSeconds++; status.textContent = `Đang ghi ${fmtTime(recSeconds)}`; }, 1000);
    }

    function stop() {
      recording = false;
      clearInterval(recTimer);
      if (recog) { const r = recog; recog = null; try { r.stop(); } catch (e) { /* bỏ qua */ } }
      if (recorder && recorder.state !== "inactive") recorder.stop();
      if (stream) stream.getTracks().forEach((t) => t.stop());
      stream = null;
      setBtn("Nói lại từ đầu", false);
      status.textContent = recSeconds ? `Đã ghi ${fmtTime(recSeconds)}. Nghe lại bên dưới.` : "";
      hasTake = true;
    }

    cleanupFns.push(() => { if (recording) stop(); if (audioUrl) URL.revokeObjectURL(audioUrl); });

    return h("div", { class: "speak-panel" },
      h("div", { class: "row" }, btn, status),
      audio,
      notes.length ? h("div", { class: "muted small" }, notes.map((n) => h("p", {}, n))) : null
    );
  }

  function renderQuestion() {
    clearInterval(timerId);
    cleanup();
    const { pos, items, i } = session;
    const item = items[i];
    const limit = item.time || DEFAULT_TIME;
    const prev = getRec(pos.id, item.roundId, item.q);
    const isWrite = item.mode === "write";
    const lang = langOf(item);
    let elapsed = 0;
    let running = true;
    let rating = 0;

    const timerEl = h("span", { class: "timer", "aria-live": "off" }, "00:00");
    const pauseBtn = h("button", { class: "btn btn-sm", onclick: () => { running = !running; pauseBtn.textContent = running ? "Tạm dừng" : "Tiếp tục"; } }, "Tạm dừng");
    timerId = setInterval(() => {
      if (!running) return;
      elapsed++;
      timerEl.textContent = fmtTime(elapsed);
      timerEl.classList.toggle("over", elapsed > limit);
    }, 1000);

    const hintBox = h("div", { class: "hintbox", hidden: true },
      item.why ? h("p", {}, h("strong", {}, "Họ muốn biết: "), item.why) : null,
      item.hint ? h("p", {}, h("strong", {}, "Gợi ý: "), item.hint) : null
    );
    const hasHint = item.why || item.hint;
    const sampleBox = item.sample ? h("div", { hidden: true }, sampleBlock(item, pos)) : null;

    const wc = h("span", { class: "wordcount" }, "0 từ");
    const countWords = () => { const n = answer.value.trim() ? answer.value.trim().split(/\s+/).length : 0; wc.textContent = `${n} từ`; };
    const answer = h("textarea", {
      id: "answer",
      lang: lang.slice(0, 2),
      placeholder: isWrite ? "Viết bài làm của bạn ở đây…" : "Lời bạn nói sẽ hiện ở đây. Bạn có thể sửa hoặc ghi thêm ý chính.",
      oninput: countWords,
    });

    /* Câu hỏi: hiện chữ hoặc chỉ nghe */
    const qText = h("div", { class: "qtext-block", hidden: !isWrite && settings.listenOnly },
      h("h2", { lang: lang.slice(0, 2) }, item.q),
      item.vi ? h("p", { class: "qvi-lg" }, item.vi) : null
    );
    const revealBtn = h("button", { class: "btn btn-sm", hidden: isWrite || !settings.listenOnly, onclick: () => { qText.hidden = false; revealBtn.hidden = true; } }, "Hiện chữ câu hỏi");
    const listenBtn = canSpeak ? h("button", { class: "btn btn-sm", onclick: () => speak(item.q, lang) }, "Nghe câu hỏi") : null;

    const isStar = item.roundId === "beh";
    let checklist = isStar ? CHECKS_STAR : CHECKS_GENERAL;
    if (!isWrite) checklist = checklist.concat(CHECKS_SPOKEN);
    const checks = h("div", { class: "checks" },
      checklist.map((c, k) => h("label", {}, h("input", { type: "checkbox", id: `chk-${k}` }), h("span", {}, c)))
    );
    const nextBtn = h("button", { class: "btn btn-primary", disabled: true, onclick: saveAndNext }, i + 1 < items.length ? "Lưu và sang câu tiếp" : "Lưu và xem tổng kết");
    const stars = h("div", { class: "stars", role: "group", "aria-label": "Tự chấm điểm" },
      [1, 2, 3, 4, 5].map((n) => h("button", {
        "aria-pressed": "false",
        onclick: (e) => {
          rating = n;
          stars.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", "false"));
          e.currentTarget.setAttribute("aria-pressed", "true");
          nextBtn.disabled = false;
        },
      }, n))
    );

    function saveAndNext() {
      cleanup();
      const checked = [...checks.querySelectorAll("input")].filter((x) => x.checked).length;
      const rec = { rating, checked, of: checklist.length, seconds: elapsed, answer: answer.value.trim(), mode: isWrite ? "write" : "speak", at: Date.now() };
      progress[qKey(pos.id, item.roundId, item.q)] = rec;
      saveProgress();
      session.results.push({ item, rec });
      session.i++;
      if (session.i < items.length) renderQuestion();
      else renderSummary();
    }

    function skip() {
      cleanup();
      session.results.push({ item, rec: null });
      session.i++;
      if (session.i < items.length) renderQuestion();
      else renderSummary();
    }

    const settingsRow = !isWrite
      ? h("div", { class: "row settings-row" },
          canSpeak ? h("label", { class: "toggle" },
            h("input", { type: "checkbox", id: "set-autoread", checked: settings.autoRead, onchange: (e) => { settings.autoRead = e.target.checked; saveSettings(); } }),
            "Tự đọc câu hỏi") : null,
          h("label", { class: "toggle" },
            h("input", { type: "checkbox", id: "set-listen", checked: settings.listenOnly, onchange: (e) => {
              settings.listenOnly = e.target.checked; saveSettings();
              qText.hidden = settings.listenOnly; revealBtn.hidden = !settings.listenOnly;
            } }),
            "Chỉ nghe, ẩn chữ")
        )
      : null;

    practiceEl.replaceChildren(
      h("div", { class: "wrap practice-inner" },
        h("div", { class: "practice-top" },
          h("div", { style: "display:grid;gap:6px" },
            h("span", { class: "eyebrow" }, `${session.title} · Câu ${i + 1}/${items.length}`),
            h("div", { class: "progress-dots", "aria-hidden": "true" }, items.map((_, k) => h("span", { class: k <= i ? "on" : "" })))
          ),
          h("button", { class: "btn btn-ghost", onclick: closePractice }, "Thoát")
        ),
        h("div", { class: "qcard" },
          h("div", { class: "row", style: "justify-content:space-between" },
            h("span", { class: "eyebrow" }, item.roundName),
            h("span", { class: `mode-pill ${isWrite ? "mode-write" : "mode-speak"}` }, isWrite ? "Bài viết" : "Luyện nói")
          ),
          qText,
          (listenBtn || !revealBtn.hidden) ? h("div", { class: "row" }, listenBtn, revealBtn) : null,
          h("div", { class: "timer-row" },
            h("div", { class: "row" }, timerEl, h("span", { class: "muted" }, `nên ${isWrite ? "làm" : "trả lời"} trong ${fmtTime(limit)}`)),
            h("div", { class: "row" },
              pauseBtn,
              hasHint ? h("button", { class: "btn btn-sm", onclick: (e) => { hintBox.hidden = !hintBox.hidden; e.currentTarget.textContent = hintBox.hidden ? "Xem gợi ý" : "Ẩn gợi ý"; } }, "Xem gợi ý") : null,
              sampleBox ? h("button", { class: "btn btn-sm", onclick: (e) => { sampleBox.hidden = !sampleBox.hidden; e.currentTarget.textContent = sampleBox.hidden ? "Xem câu mẫu" : "Ẩn câu mẫu"; } }, "Xem câu mẫu") : null
            )
          ),
          hasHint ? hintBox : null,
          sampleBox,
          prev ? h("p", { class: "muted" }, `Lần trước bạn tự chấm ${prev.rating}/5 (${fmtDate(prev.at)}).`) : null,
          settingsRow
        ),
        isWrite
          ? h("div", { style: "display:grid;gap:6px" }, answer, wc)
          : h("div", { class: "speak-wrap" },
              h("h3", {}, "Trả lời bằng lời nói"),
              speakingPanel(item, answer, countWords),
              h("label", { class: "label-sm", for: "answer" }, "Bản ghi chữ"),
              answer, wc),
        h("div", { class: "selfcheck" },
          h("h3", {}, isStar ? "Tự kiểm tra theo STAR" : "Tự kiểm tra câu trả lời"),
          checks,
          h("h3", {}, "Bạn chấm câu trả lời này mấy điểm?"),
          stars,
          h("div", { class: "row" }, nextBtn, h("button", { class: "btn btn-ghost", onclick: skip }, "Bỏ qua câu này"))
        )
      )
    );
    practiceEl.scrollTop = 0;
    if (isWrite) answer.focus({ preventScroll: true });
    else if (settings.autoRead && canSpeak) setTimeout(() => speak(item.q, lang), 300);
    cleanupFns.push(() => { if (canSpeak) speechSynthesis.cancel(); });
  }

  function renderSummary() {
    clearInterval(timerId);
    cleanup();
    const done = session.results.filter((r) => r.rec);
    const avg = done.length ? done.reduce((a, r) => a + r.rec.rating, 0) / done.length : 0;
    const weak = done.filter((r) => r.rec.rating < 4).map((r) => ({ ...r.item }));
    const pos = session.pos;

    practiceEl.replaceChildren(
      h("div", { class: "wrap practice-inner" },
        h("div", { class: "practice-top" },
          h("span", { class: "eyebrow" }, `${session.title} · Tổng kết`),
          h("button", { class: "btn btn-ghost", onclick: closePractice }, "Đóng")
        ),
        h("div", { class: "qcard" },
          h("div", { class: "row", style: "gap:18px" },
            h("span", { class: "bigscore" }, done.length ? avg.toFixed(1) : "–"),
            h("div", {},
              h("h2", {}, "Điểm tự chấm trung bình"),
              h("p", { class: "muted" }, `Đã trả lời ${done.length}/${session.results.length} câu.`)
            )
          ),
          weak.length
            ? h("p", {}, `${weak.length} câu dưới 4 điểm. Luyện lại ngay để nhớ lâu hơn.`)
            : done.length ? h("p", {}, "Tốt lắm, không có câu nào dưới 4 điểm.") : null,
          h("div", { class: "row" },
            weak.length ? h("button", { class: "btn btn-primary", onclick: () => startPractice(pos, weak, "Luyện lại câu yếu") }, "Luyện lại câu yếu") : null,
            h("button", { class: "btn", onclick: closePractice }, "Về trang vị trí")
          )
        ),
        h("ul", { class: "summary-list" },
          session.results.map(({ item, rec }) =>
            h("li", {},
              h("div", { class: "t" }, h("div", { class: "eyebrow" }, item.roundName), h("div", {}, item.q),
                rec ? h("div", { class: "muted", style: "font-size:0.85rem" }, `${fmtTime(rec.seconds)} · đạt ${rec.checked}/${rec.of} tiêu chí`) : null),
              rec ? ratingPill(rec) : h("span", { class: "pill pill-none" }, "Bỏ qua")
            )
          )
        )
      )
    );
    practiceEl.scrollTop = 0;
  }

  /* ---------- Trang tiến độ ---------- */
  function renderProgress() {
    const rows = [];
    for (const [key, rec] of Object.entries(progress)) {
      const [posId, roundId, ...rest] = key.split("|");
      const pos = getPosition(posId);
      if (!pos) continue;
      const round = roundsFor(pos).find((r) => r.id === roundId);
      rows.push({ pos, round, roundId, q: rest.join("|"), rec });
    }
    rows.sort((a, b) => b.rec.at - a.rec.at);

    const confirmBox = h("div", { class: "row", hidden: true },
      h("span", {}, "Xoá toàn bộ tiến độ? Không thể hoàn tác."),
      h("button", { class: "btn btn-sm", style: "color:var(--danger)", onclick: () => { progress = {}; saveProgress(); renderProgress(); } }, "Xoá"),
      h("button", { class: "btn btn-sm btn-ghost", onclick: () => { confirmBox.hidden = true; } }, "Huỷ")
    );

    app.replaceChildren(
      h("section", { class: "hero" },
        h("span", { class: "eyebrow" }, "Tiến độ"),
        h("h1", {}, "Các câu bạn đã luyện"),
        h("p", { class: "lede" }, rows.length ? `${rows.length} câu, mới nhất ở trên.` : "Bạn chưa luyện câu nào. Chọn một vị trí để bắt đầu.")
      ),
      rows.length
        ? h("div", { class: "table-wrap" },
            h("table", {},
              h("thead", {}, h("tr", {}, ["Câu hỏi", "Vị trí", "Vòng", "Điểm", "Ngày"].map((t) => h("th", {}, t)))),
              h("tbody", {}, rows.map((r) =>
                h("tr", {},
                  h("td", {}, h("a", { href: `#vt--${r.pos.id}--${r.roundId}` }, r.q)),
                  h("td", {}, r.pos.name),
                  h("td", {}, r.round ? r.round.name : r.roundId),
                  h("td", { class: "num" }, ratingPill(r.rec)),
                  h("td", { class: "num" }, fmtDate(r.rec.at))
                )
              ))
            )
          )
        : h("div", {}, h("a", { class: "btn btn-primary", href: "#vi-tri" }, "Chọn vị trí")),
      rows.length ? h("div", { style: "display:grid;gap:10px" }, h("div", {}, h("button", { class: "btn btn-sm", onclick: () => { confirmBox.hidden = false; } }, "Xoá tiến độ")), confirmBox) : null
    );
  }

  function renderNotFound() {
    app.replaceChildren(h("div", { class: "empty" }, h("h3", {}, "Không tìm thấy trang"), h("a", { href: "#vi-tri" }, "Về danh sách vị trí")));
  }

  /* ---------- Điều hướng ---------- */
  function route() {
    if (session) return;
    const parts = location.hash.replace(/^#/, "").split("--").filter(Boolean);
    document.querySelectorAll(".topnav a").forEach((a) => a.removeAttribute("aria-current"));
    if (parts[0] === "vt") { qFilter = "all"; renderPosition(parts[1], parts[2]); }
    else if (parts[0] === "tien-do") { document.querySelector('.topnav a[href="#tien-do"]').setAttribute("aria-current", "page"); renderProgress(); }
    else { document.querySelector('.topnav a[href="#vi-tri"]').setAttribute("aria-current", "page"); renderHome(); }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();

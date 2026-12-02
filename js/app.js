/* Simulado JLPT N5 — app estático (sem build). */
(function () {
  "use strict";

  const BANK = (window.N5BANK || []).filter(Boolean);
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $("#app");
  const LS = {
    seen: "n5sim.seen",
    history: "n5sim.history",
    current: "n5sim.current",
    prefs: "n5sim.prefs",
  };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

  /* ------------------------------------------------------------------ */
  /* Formatos da prova                                                    */
  /* ------------------------------------------------------------------ */
  const INSTR = {
    kanji_reading: "＿＿＿の ことばは ひらがなで どう かきますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
    orthography: "＿＿＿の ことばは どう かきますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
    context: "（　　）に なにが はいりますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
    paraphrase: "＿＿＿の ぶんと だいたい おなじ いみの ぶんが あります。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
    grammar: "（　　）に 何を 入れますか。１・２・３・４から いちばん いい ものを 一つ えらんで ください。",
    ordering: "<span class=\"star\">★</span>に 入る ものは どれですか。１・２・３・４から いちばん いい ものを 一つ えらんで ください。",
    text_grammar: (a, b) => `<span class="tg-num">${a}</span> から <span class="tg-num">${b}</span> に 何を 入れますか。ぶんしょうの いみを かんがえて、１・２・３・４から いちばん いい ものを 一つ えらんで ください。`,
    reading_short: (n) => `つぎの （１）${n > 1 ? `から （${"１２３４"[n - 1]}）` : ""}の ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、１・２・３・４から いちばん いい ものを 一つ えらんで ください。`,
    reading_mid: "つぎの ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、１・２・３・４から いちばん いい ものを 一つ えらんで ください。",
    info_search: "下の お知らせを 見て、しつもんに こたえて ください。こたえは、１・２・３・４から いちばん いい ものを 一つ えらんで ください。",
  };

  const TYPE_PT = {
    kanji_reading: "Leitura de kanji",
    orthography: "Escrita (kanji/katakana)",
    context: "Vocabulário no contexto",
    paraphrase: "Frases equivalentes",
    grammar: "Forma gramatical",
    ordering: "Ordenar a frase (★)",
    text_grammar: "Gramática no texto",
    reading_short: "Leitura — textos curtos",
    reading_mid: "Leitura — texto médio",
    info_search: "Busca de informação",
  };

  // count = nº de itens do banco; para text_grammar, qs = nº de lacunas usadas
  const FORMATS = {
    atual: {
      name: "Formato atual (desde 2020)",
      desc: "21 + 22 questões — mesmo número de questões da prova oficial de hoje.",
      parts: {
        1: { title: "言語知識（文字・語彙）", pt: "Parte 1 — Vocabulário: hiragana e kanji", minutes: 20,
          sections: [{ type: "kanji_reading", count: 7 }, { type: "orthography", count: 5 }, { type: "context", count: 6 }, { type: "paraphrase", count: 3 }] },
        2: { title: "言語知識（文法）・読解", pt: "Parte 2 — Gramática e leitura", minutes: 40,
          sections: [{ type: "grammar", count: 9 }, { type: "ordering", count: 4 }, { type: "text_grammar", count: 1, qs: 4 }, { type: "reading_short", count: 2 }, { type: "reading_mid", count: 1 }, { type: "info_search", count: 1 }] },
      },
    },
    classico: {
      name: "Formato das provas do Drive (2010–2018)",
      desc: "35 + 32 questões — igual às provas antigas da sua pasta.",
      parts: {
        1: { title: "言語知識（文字・語彙）", pt: "Parte 1 — Vocabulário: hiragana e kanji", minutes: 20,
          sections: [{ type: "kanji_reading", count: 12 }, { type: "orthography", count: 8 }, { type: "context", count: 10 }, { type: "paraphrase", count: 5 }] },
        2: { title: "言語知識（文法）・読解", pt: "Parte 2 — Gramática e leitura", minutes: 40,
          sections: [{ type: "grammar", count: 16 }, { type: "ordering", count: 5 }, { type: "text_grammar", count: 1, qs: 5 }, { type: "reading_short", count: 3 }, { type: "reading_mid", count: 1 }, { type: "info_search", count: 1 }] },
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                           */
  /* ------------------------------------------------------------------ */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const NUM = ["１", "２", "３", "４"];

  /** Converte as marcações do banco em HTML. */
  function jp(s, opt = {}) {
    if (s == null) return "";
    let t = String(s);
    const hasHtml = /<[a-z][^>]*>/i.test(t);
    if (!hasHtml) t = esc(t).replace(/&quot;/g, '"');
    if (opt.tgMap) t = t.replace(/\{\{(\d+)\}\}/g, (m, n) => opt.tgMap(Number(n)));
    t = t.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>");
    t = t.replace(/\[\[(.+?)\]\]/g, '<span class="target">$1</span>');
    t = t.replace(/（[\u3000 ]*）/g, '<span class="blank">（　　　）</span>');
    if (!hasHtml) t = t.replace(/\n/g, "<br>");
    return t;
  }
  const plain = (s) => String(s || "").replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1");

  function fmtTime(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  /* ------------------------------------------------------------------ */
  /* Geração do simulado                                                  */
  /* ------------------------------------------------------------------ */
  function pick(type, n, rnd, seen, used) {
    const pool = BANK.filter((it) => it.type === type && !used.has(it.id));
    const fresh = shuffle(pool.filter((it) => !seen.has(it.id)), rnd);
    const old = shuffle(pool.filter((it) => seen.has(it.id)), rnd);
    const chosen = fresh.concat(old).slice(0, n);
    chosen.forEach((it) => used.add(it.id));
    return chosen;
  }

  function buildPart(fmtKey, partNo, seed) {
    const fmt = FORMATS[fmtKey];
    const part = fmt.parts[partNo];
    const rnd = mulberry32(seed + partNo * 7919);
    const seen = new Set(load(LS.seen, []));
    const used = new Set();
    let qn = 0;
    const sections = [];
    part.sections.forEach((sec, si) => {
      const items = pick(sec.type, sec.count, rnd, seen, used);
      const blocks = items.map((it) => {
        const b = { id: it.id, type: it.type, qs: [] };
        if (it.type === "ordering") {
          let order = shuffle([0, 1, 2, 3], rnd);
          if (order.join() === "0,1,2,3") order = [2, 0, 3, 1];
          b.order = order; // índices das peças na ordem exibida
          b.qs.push({ n: ++qn, answer: order.indexOf(it.star) });
        } else if (it.questions) {
          const use = it.type === "text_grammar" ? Math.min(sec.qs || it.questions.length, it.questions.length) : it.questions.length;
          b.use = use;
          for (let i = 0; i < use; i++) b.qs.push({ n: ++qn, sub: i, answer: it.questions[i].answer });
        } else {
          b.qs.push({ n: ++qn, answer: it.answer });
        }
        return b;
      });
      sections.push({ mondai: si + 1, type: sec.type, blocks });
    });
    return { fmt: fmtKey, part: partNo, seed, sections, total: qn };
  }

  const itemById = (id) => BANK.find((it) => it.id === id);

  /* ------------------------------------------------------------------ */
  /* Estado                                                               */
  /* ------------------------------------------------------------------ */
  let state = null; // { exam, answers:{n:idx}, startedAt, deadline, minutes, full, nextPart, finishedAt }
  let timerHandle = null;
  const prefs = Object.assign({ fmt: "atual", mode: "full", min1: 20, min2: 40, furigana: true }, load(LS.prefs, {}));

  const persist = () => save(LS.current, state);

  /* ------------------------------------------------------------------ */
  /* Tela inicial                                                         */
  /* ------------------------------------------------------------------ */
  function bankStats() {
    const c = {};
    BANK.forEach((it) => { c[it.type] = (c[it.type] || 0) + 1; });
    return c;
  }

  function renderHome() {
    stopTimer();
    setExamChrome(false);
    window.scrollTo(0, 0);
    const stats = bankStats();
    const hist = load(LS.history, []).slice(-8).reverse();
    const cur = load(LS.current, null);
    const seenCount = load(LS.seen, []).length;
    const fmtCards = Object.entries(FORMATS).map(([k, f]) => `
      <label class="choice ${prefs.fmt === k ? "on" : ""}">
        <input type="radio" name="fmt" value="${k}" ${prefs.fmt === k ? "checked" : ""}>
        <strong>${f.name}</strong><span>${f.desc}</span>
      </label>`).join("");

    app.innerHTML = `
      <section class="hero">
        <h1>Simulado <span class="jp">日本語能力試験</span> N5</h1>
        <p>Gere um simulado novo a cada vez, no mesmo estilo das provas oficiais. Ao final você recebe o
        gabarito com tradução, quebra da frase, kanji e a explicação de cada alternativa.</p>
      </section>

      ${cur && !cur.finishedAt ? `
      <section class="card resume">
        <div><strong>Você tem um simulado em andamento.</strong>
        <span>${FORMATS[cur.exam.fmt].parts[cur.exam.part].pt} · ${Object.keys(cur.answers).length}/${cur.exam.total} respondidas</span></div>
        <div class="row"><button class="btn btn-primary" id="resumeBtn">Continuar</button>
        <button class="btn" id="discardBtn">Descartar</button></div>
      </section>` : ""}

      <section class="card">
        <h2>1. Formato</h2>
        <div class="choices">${fmtCards}</div>
      </section>

      <section class="card">
        <h2>2. O que você quer fazer?</h2>
        <div class="choices three">
          <label class="choice ${prefs.mode === "full" ? "on" : ""}"><input type="radio" name="mode" value="full" ${prefs.mode === "full" ? "checked" : ""}>
            <strong>Prova completa</strong><span>Parte 1 e depois Parte 2, com gabarito ao fim de cada uma.</span></label>
          <label class="choice ${prefs.mode === "1" ? "on" : ""}"><input type="radio" name="mode" value="1" ${prefs.mode === "1" ? "checked" : ""}>
            <strong>Só Parte 1</strong><span>文字・語彙 — hiragana, kanji e vocabulário.</span></label>
          <label class="choice ${prefs.mode === "2" ? "on" : ""}"><input type="radio" name="mode" value="2" ${prefs.mode === "2" ? "checked" : ""}>
            <strong>Só Parte 2</strong><span>文法・読解 — gramática e leitura.</span></label>
        </div>
        <div class="timers">
          <label>⏱ Parte 1 <input type="number" min="1" max="120" id="min1" value="${prefs.min1}"> min</label>
          <label>⏱ Parte 2 <input type="number" min="1" max="180" id="min2" value="${prefs.min2}"> min</label>
        </div>
        <button class="btn btn-primary btn-big" id="startBtn">Gerar novo simulado</button>
        <p class="muted small">O gerador evita repetir questões que você já viu até esgotar o banco
        (${seenCount} já vistas). <a href="#" id="resetSeen">Zerar</a></p>
      </section>

      ${hist.length ? `
      <section class="card">
        <h2>Últimos resultados</h2>
        <table class="hist"><thead><tr><th>Data</th><th>Prova</th><th>Acertos</th><th>%</th></tr></thead><tbody>
        ${hist.map((h) => `<tr><td>${new Date(h.date).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</td>
          <td>Parte ${h.part} · ${h.fmt === "atual" ? "atual" : "Drive"}</td><td>${h.score}/${h.total}</td>
          <td><span class="pct ${h.score / h.total >= 0.6 ? "ok" : "bad"}">${Math.round((100 * h.score) / h.total)}%</span></td></tr>`).join("")}
        </tbody></table>
      </section>` : ""}

      <section class="card muted small">
        <h2>Banco de questões</h2>
        <div class="stats">${Object.keys(TYPE_PT).map((t) => `<span><b>${stats[t] || 0}</b> ${TYPE_PT[t]}</span>`).join("")}</div>
      </section>`;

    app.querySelectorAll(".choice input").forEach((inp) => inp.addEventListener("change", () => {
      app.querySelectorAll(`input[name="${inp.name}"]`).forEach((o) => o.closest(".choice").classList.toggle("on", o.checked));
    }));
    $("#startBtn").onclick = () => {
      prefs.fmt = app.querySelector('input[name="fmt"]:checked').value;
      prefs.mode = app.querySelector('input[name="mode"]:checked').value;
      prefs.min1 = Math.max(1, Number($("#min1").value) || 20);
      prefs.min2 = Math.max(1, Number($("#min2").value) || 40);
      save(LS.prefs, prefs);
      const seed = (Math.random() * 2 ** 31) | 0;
      startPart(prefs.fmt, prefs.mode === "2" ? 2 : 1, seed, prefs.mode === "full");
    };
    const rs = $("#resetSeen");
    if (rs) rs.onclick = (e) => { e.preventDefault(); save(LS.seen, []); renderHome(); };
    const rb = $("#resumeBtn");
    if (rb) rb.onclick = () => { state = cur; resumeExam(); };
    const db = $("#discardBtn");
    if (db) db.onclick = () => { localStorage.removeItem(LS.current); renderHome(); };
  }

  /* ------------------------------------------------------------------ */
  /* Prova                                                                */
  /* ------------------------------------------------------------------ */
  function startPart(fmtKey, partNo, seed, full) {
    const exam = buildPart(fmtKey, partNo, seed);
    const minutes = partNo === 1 ? prefs.min1 : prefs.min2;
    const now = Date.now();
    state = { exam, answers: {}, startedAt: now, deadline: now + minutes * 60000, minutes, full, finishedAt: null };
    persist();
    resumeExam();
  }

  function resumeExam() {
    if (Date.now() >= state.deadline) return finish(true);
    renderExam();
    startTimer();
  }

  function setExamChrome(on) {
    $("#examStatus").classList.toggle("hidden", !on);
    document.body.classList.toggle("in-exam", on);
  }

  function renderQuestionOptions(q, options, cls = "") {
    const long = options.some((o) => plain(o).length > 9);
    return `<ol class="opts ${long ? "long" : ""} ${cls}">${options.map((o, i) => `
      <li><label><input type="radio" name="q${q.n}" value="${i}" ${state.answers[q.n] === i ? "checked" : ""}>
      <span class="num">${i + 1}</span><span class="txt">${jp(o)}</span></label></li>`).join("")}</ol>`;
  }

  function renderBlock(b, sec) {
    const it = itemById(b.id);
    if (!it) return "";
    if (["kanji_reading", "orthography", "context", "paraphrase", "grammar"].includes(b.type)) {
      const q = b.qs[0];
      return `<div class="q" id="q-${q.n}"><div class="qline"><span class="qn">${q.n}</span><div class="qtext">${jp(it.q)}</div></div>
        ${renderQuestionOptions(q, it.options)}</div>`;
    }
    if (b.type === "ordering") {
      const q = b.qs[0];
      const blanks = [0, 1, 2, 3].map((i) => (i === it.star ? '<span class="ob star">★</span>' : '<span class="ob"></span>')).join("");
      const text = jp(it.q.replace("{{blanks}}", "%%BLANKS%%")).replace("%%BLANKS%%", `<span class="oblanks">${blanks}</span>`);
      return `<div class="q" id="q-${q.n}"><div class="qline"><span class="qn">${q.n}</span><div class="qtext">${text}</div></div>
        ${renderQuestionOptions(q, b.order.map((i) => it.pieces[i]))}</div>`;
    }
    // blocos com texto
    const qnums = b.qs.map((q) => q.n);
    const tgMap = (n) => (n <= b.use ? `<span class="tg-blank">${qnums[n - 1]}</span>` : `<span class="tg-fill">${jp(it.questions[n - 1].options[it.questions[n - 1].answer])}</span>`);
    const passage = `<div class="passage ${b.type}">${it.context ? `<p class="ctx">${jp(it.context)}</p>` : ""}${jp(it.passage, { tgMap })}</div>`;
    const qsHtml = b.qs.map((q) => {
      const sub = it.questions[q.sub];
      if (b.type === "text_grammar") {
        return `<div class="q tgq" id="q-${q.n}"><div class="qline"><span class="qn">${q.n}</span>${renderQuestionOptions(q, sub.options, "inline")}</div></div>`;
      }
      return `<div class="q" id="q-${q.n}"><div class="qline"><span class="qn">${q.n}</span><div class="qtext">${jp(sub.q)}</div></div>${renderQuestionOptions(q, sub.options)}</div>`;
    }).join("");
    const label = b.type === "reading_short" ? `<div class="plabel">（${"１２３４"[sec.blocks.indexOf(b)]}）</div>` : "";
    if (b.type === "info_search") return `<div class="block info">${label}<div class="info-grid"><div>${qsHtml}</div>${passage}</div></div>`;
    return `<div class="block">${label}${it.intro ? `<p class="intro">${jp(it.intro)}</p>` : ""}${passage}${qsHtml}</div>`;
  }

  function sectionInstr(sec) {
    const ins = INSTR[sec.type];
    if (sec.type === "text_grammar") {
      const ns = sec.blocks.flatMap((b) => b.qs.map((q) => q.n));
      return ns.length ? ins(ns[0], ns[ns.length - 1]) : "";
    }
    if (sec.type === "reading_short") return ins(sec.blocks.length);
    return ins;
  }

  function renderExam() {
    const { exam } = state;
    const part = FORMATS[exam.fmt].parts[exam.part];
    setExamChrome(true);
    // Parte 1 nunca mostra furigana (entregaria a resposta), como na prova real.
    document.body.classList.toggle("no-furigana", exam.part === 1 || !prefs.furigana);
    $("#furiganaToggle").checked = prefs.furigana;
    $("#furiganaToggle").closest(".switch").classList.toggle("hidden", exam.part === 1);
    $("#partLabel").textContent = `Parte ${exam.part}`;
    window.scrollTo(0, 0);
    const nav = [];
    exam.sections.forEach((s) => s.blocks.forEach((b) => b.qs.forEach((q) => nav.push(q.n))));
    app.innerHTML = `
      <div class="exam-layout">
        <article class="paper">
          <h1 class="paper-title">${part.title}</h1>
          <p class="paper-sub">${part.pt} · ${exam.total} questões · ${state.minutes} minutos</p>
          ${exam.sections.map((sec) => `
            <section class="mondai">
              <h2 class="mondai-h"><span class="mtag">もんだい${sec.mondai}</span><span class="minstr">${sectionInstr(sec)}</span></h2>
              ${sec.blocks.map((b) => renderBlock(b, sec)).join("")}
            </section>`).join("")}
          <div class="paper-end"><button class="btn btn-primary btn-big" id="submitBottom">Entregar prova</button></div>
        </article>
        <aside class="qnav"><div class="qnav-inner"><h3>Questões</h3>
          <div class="qgrid">${nav.map((n) => `<a href="#q-${n}" data-n="${n}" class="${state.answers[n] != null ? "done" : ""}">${n}</a>`).join("")}</div>
        </div></aside>
      </div>`;

    app.querySelectorAll('input[type="radio"]').forEach((inp) => inp.addEventListener("change", () => {
      const n = Number(inp.name.slice(1));
      state.answers[n] = Number(inp.value);
      persist();
      const a = app.querySelector(`.qgrid a[data-n="${n}"]`);
      if (a) a.classList.add("done");
      updateProgress();
    }));
    app.querySelectorAll(".qgrid a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const el = document.getElementById(`q-${a.dataset.n}`);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
    }));
    $("#submitBottom").onclick = confirmSubmit;
    updateProgress();
  }

  function updateProgress() {
    if (!state) return;
    $("#progressLabel").textContent = `${Object.keys(state.answers).length}/${state.exam.total}`;
  }

  function confirmSubmit() {
    const left = state.exam.total - Object.keys(state.answers).length;
    const msg = left > 0 ? `Ainda faltam ${left} questão(ões) sem resposta. Entregar mesmo assim?` : "Entregar a prova e ver o gabarito?";
    if (confirm(msg)) finish(false);
  }

  function startTimer() {
    stopTimer();
    const el = $("#timer");
    const tick = () => {
      const left = state.deadline - Date.now();
      el.textContent = fmtTime(left);
      el.classList.toggle("warn", left <= 5 * 60000);
      el.classList.toggle("danger", left <= 60000);
      if (left <= 0) { stopTimer(); finish(true); }
    };
    tick();
    timerHandle = setInterval(tick, 250);
  }
  function stopTimer() { if (timerHandle) clearInterval(timerHandle); timerHandle = null; }

  /* ------------------------------------------------------------------ */
  /* Resultado + gabarito                                                 */
  /* ------------------------------------------------------------------ */
  function finish(timeUp) {
    stopTimer();
    state.finishedAt = Math.min(Date.now(), state.deadline);
    state.timeUp = !!timeUp;
    const { exam } = state;
    let score = 0;
    exam.sections.forEach((s) => s.blocks.forEach((b) => b.qs.forEach((q) => { if (state.answers[q.n] === q.answer) score++; })));
    state.score = score;
    const seen = new Set(load(LS.seen, []));
    exam.sections.forEach((s) => s.blocks.forEach((b) => seen.add(b.id)));
    save(LS.seen, [...seen]);
    const hist = load(LS.history, []);
    hist.push({ date: Date.now(), fmt: exam.fmt, part: exam.part, score, total: exam.total });
    save(LS.history, hist.slice(-50));
    localStorage.removeItem(LS.current);
    renderResults();
  }

  function expTable(rows, head) {
    if (!rows || !rows.length) return "";
    return `<table class="xt">${head ? `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>
      ${rows.map((r) => `<tr>${(Array.isArray(r) ? r : [r]).map((c, i) => `<td>${i === 0 ? `<span class="jpcell">${jp(c)}</span>` : jp(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }
  function kanjiTable(k) {
    if (!k || !k.length) return "";
    return `<div class="kanji-list">${k.map((x) => `<div class="kj"><div class="kj-big">${esc(x.k)}</div><div>
      <div><b>Leituras:</b> ${jp(x.read || "")}</div><div><b>Significado:</b> ${jp(x.mean || "")}</div>
      ${x.ex ? `<div><b>Exemplo:</b> ${jp(x.ex)}</div>` : ""}</div></div>`).join("")}</div>`;
  }

  function optionsReview(options, correct, chosen, opts) {
    return `<ol class="ropts">${options.map((o, i) => {
      const cls = i === correct ? "right" : i === chosen ? "wrong" : "";
      const mark = i === correct ? "✔" : i === chosen ? "✘" : "";
      return `<li class="${cls}"><span class="num">${i + 1}</span><div><div class="otxt">${jp(o)} <span class="mark">${mark}</span>${i === chosen ? ' <span class="you">sua resposta</span>' : ""}</div>
        ${opts && opts[i] ? `<div class="oexp">${jp(opts[i])}</div>` : ""}</div></li>`;
    }).join("")}</ol>`;
  }

  function verdict(q) {
    const a = state.answers[q.n];
    if (a == null) return '<span class="badge blank">em branco</span>';
    return a === q.answer ? '<span class="badge ok">acertou</span>' : '<span class="badge bad">errou</span>';
  }

  function reviewBlock(b, sec) {
    const it = itemById(b.id);
    if (!it) return "";
    const e = it.exp || {};
    if (["kanji_reading", "orthography", "context", "paraphrase", "grammar"].includes(b.type)) {
      const q = b.qs[0];
      const wrong = state.answers[q.n] !== q.answer;
      return `<details class="rv ${wrong ? "is-wrong" : "is-right"}" ${wrong ? "open" : ""} id="r-${q.n}">
        <summary><span class="qn">${q.n}</span><span class="qtext">${jp(it.q)}</span>${verdict(q)}</summary>
        <div class="rv-body">
          ${optionsReview(it.options, it.answer, state.answers[q.n], e.opts)}
          ${e.pt ? `<div class="xblock"><h4>Tradução</h4><p>${jp(e.pt)}</p></div>` : ""}
          ${e.parts ? `<div class="xblock"><h4>Quebrando a frase</h4>${expTable(e.parts)}</div>` : ""}
          ${e.kanji && e.kanji.length ? `<div class="xblock"><h4>Kanji</h4>${kanjiTable(e.kanji)}</div>` : ""}
          ${e.why ? `<div class="xblock why"><h4>Por que essa é a resposta</h4><p>${jp(e.why)}</p></div>` : ""}
        </div></details>`;
    }
    if (b.type === "ordering") {
      const q = b.qs[0];
      const wrong = state.answers[q.n] !== q.answer;
      const shown = b.order.map((i) => it.pieces[i]);
      const blanks = [0, 1, 2, 3].map((i) => (i === it.star ? '<span class="ob star">★</span>' : '<span class="ob"></span>')).join("");
      const text = jp(it.q.replace("{{blanks}}", "%%B%%")).replace("%%B%%", `<span class="oblanks">${blanks}</span>`);
      const solved = jp(it.q.replace("{{blanks}}", "%%S%%")).replace("%%S%%", it.pieces.map((p, i) => `<span class="piece ${i === it.star ? "star" : ""}">${jp(p)}</span>`).join(""));
      const opts = shown.map((p) => {
        const pos = it.pieces.indexOf(p) + 1;
        return `vai na ${pos}ª lacuna${it.pieces.indexOf(p) === it.star ? " (a do ★)" : ""}`;
      });
      return `<details class="rv ${wrong ? "is-wrong" : "is-right"}" ${wrong ? "open" : ""} id="r-${q.n}">
        <summary><span class="qn">${q.n}</span><span class="qtext">${text}</span>${verdict(q)}</summary>
        <div class="rv-body">
          ${optionsReview(shown, q.answer, state.answers[q.n], opts)}
          <div class="xblock"><h4>Frase montada</h4><p class="solved">${solved}</p></div>
          ${e.pt ? `<div class="xblock"><h4>Tradução</h4><p>${jp(e.pt)}</p></div>` : ""}
          ${e.parts ? `<div class="xblock"><h4>Quebrando a frase</h4>${expTable(e.parts)}</div>` : ""}
          ${e.kanji && e.kanji.length ? `<div class="xblock"><h4>Kanji</h4>${kanjiTable(e.kanji)}</div>` : ""}
          ${e.why ? `<div class="xblock why"><h4>Por que essa ordem</h4><p>${jp(e.why)}</p></div>` : ""}
        </div></details>`;
    }
    const qnums = b.qs.map((q) => q.n);
    const tgMap = (n) => (n <= b.use ? `<span class="tg-blank">${qnums[n - 1]}</span><span class="tg-ans">${jp(it.questions[n - 1].options[it.questions[n - 1].answer])}</span>` : `<span class="tg-fill">${jp(it.questions[n - 1].options[it.questions[n - 1].answer])}</span>`);
    const anyWrong = b.qs.some((q) => state.answers[q.n] !== q.answer);
    return `<details class="rv passage-rv ${anyWrong ? "is-wrong" : "is-right"}" ${anyWrong ? "open" : ""} id="r-${qnums[0]}">
      <summary><span class="qn">${qnums.join("・")}</span><span class="qtext">${TYPE_PT[b.type]}</span>${b.qs.map(verdict).join("")}</summary>
      <div class="rv-body">
        ${it.intro ? `<p class="intro">${jp(it.intro)}</p>` : ""}
        <div class="passage ${b.type}">${it.context ? `<p class="ctx">${jp(it.context)}</p>` : ""}${jp(it.passage, { tgMap })}</div>
        ${e.pt ? `<div class="xblock"><h4>Tradução do texto</h4><p>${jp(e.pt).replace(/\n/g, "<br>")}</p></div>` : ""}
        ${e.vocab && e.vocab.length ? `<div class="xblock"><h4>Vocabulário</h4>${expTable(e.vocab)}</div>` : ""}
        ${e.kanji && e.kanji.length ? `<div class="xblock"><h4>Kanji</h4>${kanjiTable(e.kanji)}</div>` : ""}
        ${b.qs.map((q) => {
          const sub = it.questions[q.sub];
          const se = sub.exp || {};
          return `<div class="subq"><div class="qline"><span class="qn">${q.n}</span><div class="qtext">${sub.q ? jp(sub.q) : "Lacuna " + q.n}</div>${verdict(q)}</div>
            ${optionsReview(sub.options, sub.answer, state.answers[q.n], se.opts)}
            ${se.pt ? `<div class="xblock"><h4>Tradução</h4><p>${jp(se.pt)}</p></div>` : ""}
            ${se.why ? `<div class="xblock why"><h4>Por que essa é a resposta</h4><p>${jp(se.why)}</p></div>` : ""}</div>`;
        }).join("")}
      </div></details>`;
  }

  function renderResults() {
    setExamChrome(false);
    document.body.classList.remove("no-furigana");
    window.scrollTo(0, 0);
    const { exam } = state;
    const part = FORMATS[exam.fmt].parts[exam.part];
    const pct = Math.round((100 * state.score) / exam.total);
    const used = Math.round((state.finishedAt - state.startedAt) / 1000);
    const bySec = exam.sections.map((s) => {
      let ok = 0, tot = 0;
      s.blocks.forEach((b) => b.qs.forEach((q) => { tot++; if (state.answers[q.n] === q.answer) ok++; }));
      return { s, ok, tot };
    });
    const nextBtn = state.full && exam.part === 1
      ? `<button class="btn btn-primary btn-big" id="nextPart">Começar Parte 2 (${prefs.min2} min) →</button>` : "";
    app.innerHTML = `
      <section class="card result-head">
        <div class="score-ring ${pct >= 60 ? "ok" : "bad"}" style="--p:${pct}"><span>${pct}%</span></div>
        <div class="score-info">
          <h1>${part.pt}</h1>
          <p class="big">${state.score} de ${exam.total} acertos</p>
          <p class="muted">${state.timeUp ? "⏰ O tempo acabou — a prova foi entregue automaticamente." : "Prova entregue."}
            Tempo usado: ${Math.floor(used / 60)} min ${used % 60} s de ${state.minutes} min.</p>
          <p class="muted small">Referência: no JLPT o mínimo por seção é baixo, mas para passar com folga mire em 60% ou mais em cada parte.</p>
          <div class="row">${nextBtn}<button class="btn" id="homeBtn">Novo simulado</button><button class="btn" id="redoBtn">Refazer este mesmo simulado</button></div>
        </div>
      </section>
      <section class="card">
        <h2>Desempenho por もんだい</h2>
        <div class="secbars">${bySec.map(({ s, ok, tot }) => `
          <div class="secbar"><span class="lbl">もんだい${s.mondai} · ${TYPE_PT[s.type]}</span>
          <span class="bar"><i style="width:${tot ? (100 * ok) / tot : 0}%"></i></span><span class="val">${ok}/${tot}</span></div>`).join("")}</div>
      </section>
      <section class="card gabarito">
        <div class="gab-head"><h2>Gabarito explicado</h2>
          <div class="row"><button class="btn small" id="openAll">Abrir todas</button><button class="btn small" id="closeAll">Fechar todas</button></div></div>
        <div class="answer-strip">${exam.sections.flatMap((s) => s.blocks.flatMap((b) => b.qs)).map((q) => {
          const a = state.answers[q.n];
          const cls = a == null ? "blank" : a === q.answer ? "ok" : "bad";
          return `<a href="#r-${q.n}" class="${cls}" title="Resposta certa: ${q.answer + 1}">${q.n}<small>${q.answer + 1}</small></a>`;
        }).join("")}</div>
        ${exam.sections.map((sec) => `
          <h3 class="mondai-h small"><span class="mtag">もんだい${sec.mondai}</span><span class="minstr">${TYPE_PT[sec.type]}</span></h3>
          ${sec.blocks.map((b) => reviewBlock(b, sec)).join("")}`).join("")}
      </section>`;

    $("#homeBtn").onclick = () => { state = null; renderHome(); };
    $("#redoBtn").onclick = () => {
      const { fmt, part: p, seed } = exam;
      const exam2 = buildPartFixed(exam);
      const minutes = p === 1 ? prefs.min1 : prefs.min2;
      const now = Date.now();
      state = { exam: exam2, answers: {}, startedAt: now, deadline: now + minutes * 60000, minutes, full: false, finishedAt: null };
      void fmt; void seed;
      persist(); resumeExam();
    };
    const np = $("#nextPart");
    if (np) np.onclick = () => startPart(exam.fmt, 2, exam.seed, false);
    $("#openAll").onclick = () => app.querySelectorAll("details.rv").forEach((d) => (d.open = true));
    $("#closeAll").onclick = () => app.querySelectorAll("details.rv").forEach((d) => (d.open = false));
    app.querySelectorAll(".answer-strip a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const el = document.querySelector(a.getAttribute("href"));
      if (el) { el.open = true; window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" }); }
    }));
  }

  // Refazer: mesmas questões, mesma ordem
  function buildPartFixed(exam) { return JSON.parse(JSON.stringify(exam)); }

  /* ------------------------------------------------------------------ */
  /* Eventos globais                                                      */
  /* ------------------------------------------------------------------ */
  $("#submitBtn").onclick = confirmSubmit;
  $("#furiganaToggle").addEventListener("change", (e) => {
    prefs.furigana = e.target.checked; save(LS.prefs, prefs);
    document.body.classList.toggle("no-furigana", !prefs.furigana);
  });
  $("#brand").onclick = (e) => {
    e.preventDefault();
    if (state && !state.finishedAt && document.body.classList.contains("in-exam")) {
      if (!confirm("Sair da prova? Ela fica salva e você pode continuar depois (o tempo continua correndo).")) return;
    }
    renderHome();
  };
  window.addEventListener("beforeunload", (e) => {
    if (state && !state.finishedAt && document.body.classList.contains("in-exam")) { e.preventDefault(); e.returnValue = ""; }
  });

  renderHome();
})();

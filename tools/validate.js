#!/usr/bin/env node
// Valida o banco de questões em data/*.js
// Uso: node tools/validate.js            (todos os arquivos)
//      node tools/validate.js data/x.js  (só alguns arquivos)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => path.resolve(f))
  : fs.readdirSync(path.join(root, "data")).filter((f) => f.endsWith(".js")).map((f) => path.join(root, "data", f));

const SIMPLE = ["kanji_reading", "orthography", "context", "paraphrase", "grammar"];
const PASSAGE = ["text_grammar", "reading_short", "reading_mid", "info_search"];
const TYPES = [...SIMPLE, "ordering", ...PASSAGE];

let errors = 0, warnings = 0;
const err = (id, m) => { errors++; console.log(`  ✗ [${id}] ${m}`); };
const warn = (id, m) => { warnings++; console.log(`  ! [${id}] ${m}`); };
const ids = new Map();
const qtexts = new Map();
const counts = {};

function checkMarkup(id, s, field) {
  if (typeof s !== "string") return;
  const opens = (s.match(/\{(?!\{)/g) || []).length - (s.match(/\{\{/g) || []).length * 1;
  // furigana {漢字|かな}
  const ruby = s.replace(/\{\{[^}]*\}\}/g, "");
  const bad = ruby.match(/\{[^{}|]*\}|\{[^{}]*\|[^{}]*\|[^{}]*\}/g);
  if (bad) err(id, `${field}: furigana malformada ${bad.join(" ")}`);
  const lb = (ruby.match(/\{/g) || []).length, rb = (ruby.match(/\}/g) || []).length;
  if (lb !== rb) err(id, `${field}: chaves { } desbalanceadas`);
  const ul = (s.match(/\[\[/g) || []).length, ur = (s.match(/\]\]/g) || []).length;
  if (ul !== ur) err(id, `${field}: [[ ]] desbalanceado`);
  void opens;
}

function checkOptions(id, options, answer, label = "") {
  if (!Array.isArray(options) || options.length !== 4) return err(id, `${label}options precisa ter 4 itens`);
  if (new Set(options).size !== 4) err(id, `${label}options repetidas`);
  if (!Number.isInteger(answer) || answer < 0 || answer > 3) err(id, `${label}answer inválido (${answer})`);
  options.forEach((o, i) => { if (typeof o !== "string" || !o.trim()) err(id, `${label}option ${i} vazia`); checkMarkup(id, o, `${label}option ${i}`); });
}

function checkOptsExp(id, exp, label = "") {
  if (!exp) return err(id, `${label}sem exp`);
  if (!exp.why) err(id, `${label}exp.why ausente`);
  if (!Array.isArray(exp.opts) || exp.opts.length !== 4) err(id, `${label}exp.opts precisa ter 4 itens`);
}

for (const file of files) {
  const rel = path.relative(root, file);
  const ctx = { window: {} };
  try {
    vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx, { filename: rel });
  } catch (e) {
    errors++; console.log(`✗ ${rel}: erro de sintaxe/execução: ${e.message}`); continue;
  }
  const items = ctx.window.N5BANK || [];
  console.log(`${rel}: ${items.length} itens`);
  for (const it of items) {
    const id = it && it.id || "(sem id)";
    if (!it.id) err(id, "sem id");
    if (ids.has(id)) err(id, `id duplicado (também em ${ids.get(id)})`); else ids.set(id, rel);
    if (!TYPES.includes(it.type)) { err(id, `type inválido: ${it.type}`); continue; }
    counts[it.type] = (counts[it.type] || 0) + 1;

    if (SIMPLE.includes(it.type)) {
      if (!it.q) err(id, "sem q");
      checkMarkup(id, it.q, "q");
      checkOptions(id, it.options, it.answer);
      checkOptsExp(id, it.exp);
      if (it.exp && !it.exp.pt) err(id, "exp.pt ausente");
      if (["kanji_reading", "orthography", "paraphrase"].includes(it.type) && !/\[\[.+?\]\]/.test(it.q || "")) err(id, "q precisa de [[sublinhado]]");
      if (["context", "grammar"].includes(it.type) && !/（[　 ]*）/.test(it.q || "")) err(id, "q precisa de lacuna （　）");
      if (it.type === "kanji_reading" && /\{[^}]*\|/.test(it.q || "")) err(id, "kanji_reading não pode ter furigana");
      const key = it.type + "|" + (it.q || "").replace(/\s/g, "");
      if (qtexts.has(key)) warn(id, `q repetida (igual a ${qtexts.get(key)})`); else qtexts.set(key, id);
      if (it.type === "kanji_reading" && it.exp && it.exp.opts && it.options) {
        // a explicação da correta deveria conter a própria opção
        const o = it.exp.opts[it.answer] || "";
        if (!o.includes(it.options[it.answer])) warn(id, "exp.opts[answer] não menciona a opção correta");
      }
    } else if (it.type === "ordering") {
      if (!it.q || !it.q.includes("{{blanks}}")) err(id, "q precisa conter {{blanks}}");
      checkMarkup(id, it.q, "q");
      if (!Array.isArray(it.pieces) || it.pieces.length !== 4) err(id, "pieces precisa ter 4 itens");
      else if (new Set(it.pieces).size !== 4) err(id, "pieces repetidas");
      (it.pieces || []).forEach((p, i) => checkMarkup(id, p, `piece ${i}`));
      if (!Number.isInteger(it.star) || it.star < 0 || it.star > 3) err(id, "star inválido");
      if (!it.exp || !it.exp.why || !it.exp.full || !it.exp.pt) err(id, "exp precisa de pt, why e full");
    } else {
      if (!it.passage) err(id, "sem passage");
      checkMarkup(id, it.passage, "passage");
      checkMarkup(id, it.intro, "intro");
      checkMarkup(id, it.context, "context");
      const qs = it.questions || [];
      const want = { text_grammar: [4, 5], reading_short: [1, 1], reading_mid: [2, 2], info_search: [1, 1] }[it.type];
      if (qs.length < want[0] || qs.length > want[1]) err(id, `questions deve ter ${want.join("–")} itens (tem ${qs.length})`);
      if (it.type === "text_grammar") {
        for (let n = 1; n <= qs.length; n++) if (!it.passage.includes(`{{${n}}}`)) err(id, `passage sem lacuna {{${n}}}`);
        if (it.passage.includes(`{{${qs.length + 1}}}`)) err(id, "passage tem mais lacunas que questões");
      }
      qs.forEach((q, i) => {
        const label = `q${i + 1}: `;
        if (it.type !== "text_grammar" && !q.q) err(id, label + "sem enunciado q");
        checkMarkup(id, q.q, label + "q");
        checkOptions(id, q.options, q.answer, label);
        checkOptsExp(id, q.exp, label);
      });
      if (!it.exp || !it.exp.pt) err(id, "exp.pt (tradução do texto) ausente");
      if (!it.exp || !Array.isArray(it.exp.vocab)) warn(id, "exp.vocab ausente");
    }
  }
}

console.log("\nTotal por tipo:", JSON.stringify(counts));
console.log(`${errors} erro(s), ${warnings} aviso(s)`);
process.exit(errors ? 1 : 0);

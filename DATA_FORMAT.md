# Formato do banco de questões

Cada arquivo em `data/` é um script JavaScript simples (sem módulos), para o site
funcionar tanto no GitHub Pages quanto abrindo o `index.html` direto do disco:

```js
window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  { /* item */ },
  { /* item */ }
);
```

Valide sempre com: `node tools/validate.js`

## Marcações de texto (valem em qualquer campo de texto japonês)

| Marcação | Significado | Exemplo |
| --- | --- | --- |
| `[[...]]` | palavra sublinhada (alvo da questão) | `あしたは [[雨]]ですか。` |
| `{漢字\|かな}` | furigana (ruby) | `{私\|わたし}は {学生\|がくせい}です。` |
| `（　）` | lacuna da questão (parênteses japoneses + espaço ideográfico) | `つくえの うえ（　）ほんが あります。` |
| `\n` | quebra de linha (diálogos) | `A「...」\nB「...」` |
| `{{blanks}}` | (só `ordering`) onde aparecem as 4 lacunas, uma com ★ | |
| `{{1}}`…`{{5}}` | (só `text_grammar`) lacunas numeradas do texto | |

Estilo JLPT N5: separar os blocos da frase com espaço (`きのう ともだちと えいがを みました。`).

- **Parte 1 (文字・語彙)**: frases quase só em hiragana, sem furigana. Em `kanji_reading` só a palavra
  alvo fica em kanji (sublinhada). Em `orthography` a palavra alvo fica em hiragana (sublinhada) e as opções
  em kanji/katakana.
- **Parte 2 (文法・読解)**: como na prova real, kanji do N5 **com furigana** via `{漢字|かな}`.

## Campo `exp` (explicação, em português do Brasil)

```js
exp: {
  pt: "Tradução natural da frase/texto completo (com a resposta certa).",
  parts: [["あした", "amanhã"], ["は", "partícula de tópico"], ["雨（あめ）", "chuva"], ["ですか", "é…? (pergunta educada)"]],
  kanji: [{ k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "大雨（おおあめ）= chuva forte" }],
  why: "Por que a resposta certa é a certa (gramática, leitura, regra de som como rendaku/sokuon etc.).",
  opts: ["ゆき（雪）= neve", "あめ（雨）= chuva ✔", "くもり（曇り）= nublado", "はれ（晴れ）= tempo bom"]
}
```

- `parts`: quebra da frase em pedaços (palavra/partícula/conjugação) → significado/função.
- `kanji`: todos os kanji relevantes da questão (pelo menos o(s) do alvo). Opcional quando não há kanji.
- `opts`: uma explicação por alternativa, **na mesma ordem de `options`** (o site embaralha e mantém o par).
- `vocab` (para textos): `[["日本語（にほんご）", "língua japonesa"], ...]`.

## Tipos

### Parte 1 — 文字・語彙

```js
{ id: "kr-a-001", type: "kanji_reading",   // もんだい1: leitura do kanji sublinhado
  q: "あしたは [[雨]]ですか。",
  options: ["ゆき", "あめ", "くもり", "はれ"], answer: 1,
  exp: {...}, tags: ["雨"] }

{ id: "or-a-001", type: "orthography",     // もんだい2: como se escreve (kanji/katakana)
  q: "この [[たかい]] カメラは だれのですか。",
  options: ["高い", "古い", "安い", "長い"], answer: 0, exp: {...}, tags: ["高い"] }

{ id: "cx-a-001", type: "context",         // もんだい3: qual palavra completa （　）
  q: "さむいですから、まどを （　）ください。",
  options: ["しめて", "あけて", "つけて", "けして"], answer: 0, exp: {...}, tags: ["しめる"] }

{ id: "pp-001", type: "paraphrase",        // もんだい4: frase com sentido quase igual
  q: "[[この へやは くらいです。]]",
  options: ["この へやは あかるくないです。", "...", "...", "..."], answer: 0, exp: {...} }
```

`answer` é índice 0–3. Sempre 4 alternativas, todas diferentes, exatamente uma correta.

### Parte 2 — 文法・読解

```js
{ id: "gr-a-001", type: "grammar",         // もんだい1: escolher a forma gramatical
  q: "{私|わたし}は {毎朝|まいあさ} 7{時|じ}ごろ {家|いえ}（　）{出|で}ます。",
  options: ["に", "が", "と", "を"], answer: 3, exp: {...} }

{ id: "od-001", type: "ordering",          // もんだい2: ★ (4 peças; uma só ordem possível)
  q: "A「すみません、つぎの {{blanks}} まがって ください。」\nB「はい、わかりました。」",
  pieces: ["しんごう", "を", "{右|みぎ}", "に"],   // NA ORDEM CORRETA
  star: 2,                                           // posição (0–3) da lacuna com ★
  exp: { pt, parts, kanji, why, full: "つぎの しんごうを 右に まがって ください。" } }
  // resposta certa = pieces[star]; não precisa de opts (o site explica cada posição)

{ id: "tg-001", type: "text_grammar",      // もんだい3: texto com lacunas {{1}}..{{5}}
  intro: "{留学生|りゅうがくせい}の ニンさんが「{好|す}きな {飲|の}み{物|もの}」の さくぶんを {書|か}きました。",
  passage: "{私|わたし}の {好|す}きな...{{1}}...{{2}}...",
  questions: [ { options: [...], answer: 0, exp: { why, opts } }, ... ],   // 5 questões, na ordem das lacunas
  exp: { pt: "tradução do texto completo", vocab: [[...]] } }

{ id: "rs-001", type: "reading_short",     // もんだい4: texto curto, 1 pergunta
  context: "（{会社|かいしゃ}で）",          // opcional
  passage: "...",                            // pode conter HTML simples (<div class=\"memo\">…</div>)
  questions: [ { q: "...", options: [...], answer: 0, exp: { why, opts } } ],
  exp: { pt, vocab } }

{ id: "rm-001", type: "reading_mid", ... }  // もんだい5: texto médio, 2 perguntas
{ id: "is-001", type: "info_search", ... }  // もんだい6: anúncio/tabela (HTML <table>), 1 pergunta
```

window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "kr-a-001", type: "kanji_reading",
    q: "たまごを [[六つ]] ください。",
    options: ["ろくつ", "むつ", "むっつ", "ろっつ"], answer: 2,
    exp: {
      pt: "Me dê seis ovos, por favor.",
      parts: [["たまご", "ovo"], ["を", "partícula de objeto direto"], ["六つ（むっつ）", "seis (unidades) — contador genérico 〜つ"], ["ください", "me dê, por favor"]],
      kanji: [{ k: "六", read: "ロク (on) ／ む・むっ(つ)・むい (kun)", mean: "seis", ex: "六日（むいか）= dia 6" }],
      why: "Com o contador genérico 〜つ usa-se a leitura japonesa (kun) dos números: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお. Em 六つ há som dobrado (sokuon っ): む + っ + つ = むっつ.",
      opts: ["ろくつ — mistura a leitura on ロク com つ; não existe", "むつ — falta o っ (sokuon); a leitura correta tem som dobrado", "むっつ（六つ）= seis (unidades) ✔", "ろっつ — não existe; ろっ- aparece em 六本（ろっぽん）, não com 〜つ"]
    },
    tags: ["六つ"]
  },
  {
    id: "kr-a-002", type: "kanji_reading",
    q: "この ノートは [[八百円]]です。",
    options: ["はっぴゃくえん", "はちひゃくえん", "はちびゃくえん", "はっびゃくえん"], answer: 0,
    exp: {
      pt: "Este caderno custa 800 ienes.",
      parts: [["この", "este (antes de substantivo)"], ["ノート", "caderno"], ["は", "partícula de tópico"], ["八百円（はっぴゃくえん）", "800 ienes"], ["です", "é (cópula educada)"]],
      kanji: [
        { k: "八", read: "ハチ (on) ／ や・やっ(つ)・よう (kun)", mean: "oito", ex: "八つ（やっつ）= oito unidades" },
        { k: "百", read: "ヒャク (on; vira ビャク/ピャク)", mean: "cem", ex: "三百（さんびゃく）= 300" },
        { k: "円", read: "エン (on) ／ まる(い) (kun)", mean: "iene; círculo", ex: "百円（ひゃくえん）= 100 ienes" }
      ],
      why: "百 muda de som conforme o número: 三百 さんびゃく, 六百 ろっぴゃく, 八百 はっぴゃく. Em 八百, はち vira はっ (sokuon) e ひゃく vira ぴゃく. Depois vem 円 = えん.",
      opts: ["はっぴゃくえん（八百円）= 800 ienes ✔", "はちひゃくえん — sem as mudanças de som; 八 vira はっ e 百 vira ぴゃく", "はちびゃくえん — びゃく é de 三百（さんびゃく）; e はち deveria virar はっ", "はっびゃくえん — depois de っ o som é ぴ (p), não び (b)"]
    },
    tags: ["八百円"]
  },
  {
    id: "kr-a-003", type: "kanji_reading",
    q: "わたしは きょうだいが [[二人]] います。",
    options: ["ににん", "ふたり", "ふたにん", "にり"], answer: 1,
    exp: {
      pt: "Eu tenho dois irmãos.",
      parts: [["わたし", "eu"], ["は", "partícula de tópico"], ["きょうだい", "irmãos"], ["が", "partícula de sujeito (com います = haver/ter)"], ["二人（ふたり）", "duas pessoas"], ["います", "há / tenho (para seres vivos)"]],
      kanji: [
        { k: "二", read: "ニ (on) ／ ふた・ふた(つ) (kun)", mean: "dois", ex: "二つ（ふたつ）= duas unidades" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "三人（さんにん）= três pessoas" }
      ],
      why: "Para contar pessoas, 一人（ひとり） e 二人（ふたり） têm leituras especiais. A partir de três usa-se 〜にん: さんにん, よにん, ごにん…",
      opts: ["ににん — leitura 'regular', mas 二人 é especial: ふたり", "ふたり（二人）= duas pessoas ✔", "ふたにん — mistura ふた (kun) com にん (on); não existe", "にり — não existe"]
    },
    tags: ["二人"]
  },
  {
    id: "kr-a-004", type: "kanji_reading",
    q: "きのうは [[一人]]で えいがを みに いきました。",
    options: ["いちにん", "いちり", "ひとにん", "ひとり"], answer: 3,
    exp: {
      pt: "Ontem fui ver um filme sozinha.",
      parts: [["きのう", "ontem"], ["は", "partícula de tópico"], ["一人（ひとり）", "uma pessoa"], ["で", "partícula de modo → 一人で = sozinho"], ["えいが", "filme"], ["を", "partícula de objeto"], ["みに", "para ver (radical do verbo + に = propósito)"], ["いきました", "fui (passado de いく)"]],
      kanji: [
        { k: "一", read: "イチ・イツ (on) ／ ひと・ひと(つ) (kun)", mean: "um", ex: "一つ（ひとつ）= uma unidade" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "日本人（にほんじん）= japonês" }
      ],
      why: "一人 é leitura especial: ひとり (uma pessoa). Com で forma 一人で = sozinho. Assim como 二人 = ふたり; só a partir de 三人 usa-se 〜にん.",
      opts: ["いちにん — leitura 'regular', mas para 'uma pessoa' usa-se ひとり", "いちり — não existe", "ひとにん — mistura ひと (kun) com にん (on); não existe", "ひとり（一人）= uma pessoa; 一人で = sozinho ✔"]
    },
    tags: ["一人"]
  },
  {
    id: "kr-a-005", type: "kanji_reading",
    q: "この だいがくには がくせいが [[千人]] います。",
    options: ["せんにん", "ぜんにん", "せんじん", "ちにん"], answer: 0,
    exp: {
      pt: "Nesta universidade há mil estudantes.",
      parts: [["この", "esta"], ["だいがく", "universidade"], ["に", "em (lugar de existência)"], ["は", "partícula de tópico (には = 'em… (quanto a)')"], ["がくせい", "estudante"], ["が", "partícula de sujeito"], ["千人（せんにん）", "mil pessoas"], ["います", "há (seres vivos)"]],
      kanji: [
        { k: "千", read: "セン (on; vira ゼン em 三千) ／ ち (kun)", mean: "mil", ex: "三千円（さんぜんえん）= 3.000 ienes" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "五人（ごにん）= cinco pessoas" }
      ],
      why: "千 = せん. Ele só muda de som em 三千（さんぜん） e 八千（はっせん）. Para contar pessoas, 人 depois de número se lê にん: 千人 = せんにん.",
      opts: ["せんにん（千人）= mil pessoas ✔", "ぜんにん — ぜん só aparece em 三千（さんぜん）", "せんじん — じん é usado para nacionalidade (日本人 にほんじん), não para contar pessoas", "ちにん — ち é leitura kun rara de 千; não se usa para contar"]
    },
    tags: ["千人"]
  },
  {
    id: "kr-a-006", type: "kanji_reading",
    q: "この とけいは [[一万円]]でした。",
    options: ["いちばんえん", "いちまんえん", "ひとまんえん", "いっまんえん"], answer: 1,
    exp: {
      pt: "Este relógio custou 10.000 ienes.",
      parts: [["この", "este"], ["とけい", "relógio"], ["は", "partícula de tópico"], ["一万円（いちまんえん）", "10.000 ienes"], ["でした", "era / foi (passado de です)"]],
      kanji: [
        { k: "一", read: "イチ・イツ (on) ／ ひと(つ) (kun)", mean: "um", ex: "一月（いちがつ）= janeiro" },
        { k: "万", read: "マン・バン (on)", mean: "dez mil", ex: "二万円（にまんえん）= 20.000 ienes" },
        { k: "円", read: "エン (on)", mean: "iene", ex: "千円（せんえん）= 1.000 ienes" }
      ],
      why: "万 = まん (10.000). Diferente de 百 e 千, com 万 sempre se diz o 一: いちまん. Não há mudança de som (sokuon) antes de ま.",
      opts: ["いちばんえん — いちばん（一番）= número um / o mais; não é leitura de 万 aqui", "いちまんえん（一万円）= 10.000 ienes ✔", "ひとまんえん — ひと (kun) não se usa com 万", "いっまんえん — não há sokuon (っ) antes de ま"]
    },
    tags: ["一万円"]
  },
  {
    id: "kr-a-007", type: "kanji_reading",
    q: "えんぴつを [[三本]] かして ください。",
    options: ["さんほん", "さんぽん", "さんぼん", "みほん"], answer: 2,
    exp: {
      pt: "Me empreste três lápis, por favor.",
      parts: [["えんぴつ", "lápis"], ["を", "partícula de objeto"], ["三本（さんぼん）", "três (objetos longos e finos)"], ["かして", "forma て de かす (emprestar)"], ["ください", "por favor (て + ください = pedido)"]],
      kanji: [
        { k: "三", read: "サン (on) ／ み・みっ(つ) (kun)", mean: "três", ex: "三つ（みっつ）= três unidades" },
        { k: "本", read: "ホン (on; vira ボン/ポン) ／ もと (kun)", mean: "livro; origem; contador de objetos longos", ex: "本（ほん）= livro" }
      ],
      why: "〜本 conta objetos longos e finos (lápis, garrafas, guarda-chuvas). O som muda: いっぽん, にほん, さんぼん, よんほん, ごほん, ろっぽん, ななほん, はっぽん, きゅうほん, じゅっぽん, なんぼん. Depois de さん → ぼん.",
      opts: ["さんほん — ほん é a forma básica, mas após さん vira ぼん", "さんぽん — ぽん aparece em いっぽん, ろっぽん, はっぽん, じゅっぽん", "さんぼん（三本）= três (objetos longos) ✔", "みほん — み (kun) não se usa com 本; みほん é outra palavra (amostra)"]
    },
    tags: ["三本"]
  },
  {
    id: "kr-a-008", type: "kanji_reading",
    q: "ふうとうに きってを [[四枚]] はりました。",
    options: ["しまい", "よまい", "よっまい", "よんまい"], answer: 3,
    exp: {
      pt: "Colei quatro selos no envelope.",
      parts: [["ふうとう", "envelope"], ["に", "em (lugar onde algo é colocado)"], ["きって", "selo"], ["を", "partícula de objeto"], ["四枚（よんまい）", "quatro (objetos finos e planos)"], ["はりました", "colei (passado de はる)"]],
      kanji: [
        { k: "四", read: "シ (on) ／ よ・よん・よっ(つ) (kun)", mean: "quatro", ex: "四つ（よっつ）= quatro unidades" },
        { k: "枚", read: "マイ (on)", mean: "contador de objetos finos e planos", ex: "一枚（いちまい）= uma folha" }
      ],
      why: "〜枚 conta coisas finas e planas (papel, selos, camisas, pratos). Não há mudança de som: いちまい, にまい, さんまい, よんまい… Com 枚, o 4 é よん.",
      opts: ["しまい — し quase não se usa para contar; e しまい lembra 'fim'", "よまい — よ aparece em 四人（よにん）, 四時（よじ）, não com 枚", "よっまい — não há sokuon (っ) antes de ま", "よんまい（四枚）= quatro (folhas/selos) ✔"]
    },
    tags: ["四枚"]
  },
  {
    id: "kr-a-009", type: "kanji_reading",
    q: "いっしゅうかんに [[一回]] プールで およぎます。",
    options: ["いっかい", "いちかい", "ひとかい", "いっがい"], answer: 0,
    exp: {
      pt: "Nado na piscina uma vez por semana.",
      parts: [["いっしゅうかん", "uma semana"], ["に", "por (período + に + nº de vezes = frequência)"], ["一回（いっかい）", "uma vez"], ["プール", "piscina"], ["で", "em (lugar da ação)"], ["およぎます", "nado (およぐ)"]],
      kanji: [
        { k: "一", read: "イチ・イツ (on) ／ ひと(つ) (kun)", mean: "um", ex: "一つ（ひとつ）= uma unidade" },
        { k: "回", read: "カイ (on) ／ まわ(る) (kun)", mean: "vez; girar", ex: "何回（なんかい）= quantas vezes" }
      ],
      why: "〜回 = 'vezes'. Antes de か, いち vira いっ (sokuon): いっかい. Outros: にかい, さんかい, ろっかい, はっかい, じゅっかい. (Atenção: 一階, 'primeiro andar', também se lê いっかい.)",
      opts: ["いっかい（一回）= uma vez ✔", "いちかい — falta o sokuon: いち + かい → いっかい", "ひとかい — ひと (kun) não se usa com 回", "いっがい — o か não vira が aqui"]
    },
    tags: ["一回"]
  },
  {
    id: "kr-a-010", type: "kanji_reading",
    q: "ろくがつ [[一日]]は にちようびです。",
    options: ["いっか", "ついたち", "ひとか", "いちか"], answer: 1,
    exp: {
      pt: "O dia 1º de junho é domingo.",
      parts: [["ろくがつ", "junho"], ["一日（ついたち）", "dia 1º (do mês)"], ["は", "partícula de tópico"], ["にちようび", "domingo"], ["です", "é"]],
      kanji: [
        { k: "一", read: "イチ・イツ (on) ／ ひと(つ) (kun)", mean: "um", ex: "一月（いちがつ）= janeiro" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "三日（みっか）= dia 3" }
      ],
      why: "O dia 1º do mês tem leitura especial: ついたち. (いちにち = 'um dia' de duração.) As datas de 1 a 10 são todas especiais: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか.",
      opts: ["いっか — não é leitura de 一日 (いっか é 一課, lição 1)", "ついたち（一日）= dia 1º do mês ✔", "ひとか — não é leitura de 一日", "いちか — não é leitura de 一日"]
    },
    tags: ["一日"]
  },
  {
    id: "kr-a-011", type: "kanji_reading",
    q: "らいげつの [[五日]]に ともだちが あそびに きます。",
    options: ["ごにち", "いつつか", "ごか", "いつか"], answer: 3,
    exp: {
      pt: "No dia 5 do mês que vem, um amigo vem me visitar.",
      parts: [["らいげつ", "mês que vem"], ["の", "de (liga substantivos)"], ["五日（いつか）", "dia 5"], ["に", "em (ponto no tempo)"], ["ともだち", "amigo"], ["が", "partícula de sujeito"], ["あそびに", "para passear/visitar (propósito)"], ["きます", "vem (くる)"]],
      kanji: [
        { k: "五", read: "ゴ (on) ／ いつ・いつ(つ) (kun)", mean: "cinco", ex: "五つ（いつつ）= cinco unidades" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia", ex: "四日（よっか）= dia 4" }
      ],
      why: "Nas datas de 1 a 10 usa-se a leitura japonesa: 五日 = いつか (dia 5 ou 'cinco dias'). Cuidado: いつか também é a palavra 'algum dia', mas aqui é a data.",
      opts: ["ごにち — leitura on; para datas de 1 a 10 usa-se いつか", "いつつか — mistura いつつ (cinco unidades) com か; não existe", "ごか — não existe", "いつか（五日）= dia 5 ✔"]
    },
    tags: ["五日"]
  },
  {
    id: "kr-a-012", type: "kanji_reading",
    q: "わたしの たんじょうびは しがつ [[二十日]]です。",
    options: ["にじゅうにち", "ふつか", "はつか", "はつひ"], answer: 2,
    exp: {
      pt: "Meu aniversário é dia 20 de abril.",
      parts: [["わたし", "eu"], ["の", "de (posse)"], ["たんじょうび", "aniversário"], ["は", "partícula de tópico"], ["しがつ", "abril"], ["二十日（はつか）", "dia 20"], ["です", "é"]],
      kanji: [
        { k: "二", read: "ニ (on) ／ ふた(つ) (kun)", mean: "dois", ex: "二日（ふつか）= dia 2" },
        { k: "十", read: "ジュウ・ジッ (on) ／ とお・と (kun)", mean: "dez", ex: "十日（とおか）= dia 10" },
        { k: "日", read: "ニチ (on) ／ ひ・か (kun)", mean: "dia", ex: "毎日（まいにち）= todo dia" }
      ],
      why: "O dia 20 é uma leitura especial: はつか. Os outros dias acima de 10 usam 〜にち (じゅういちにち…), exceto os terminados em 4: じゅうよっか, にじゅうよっか.",
      opts: ["にじゅうにち — leitura 'regular', mas o dia 20 é especial: はつか", "ふつか — ふつか（二日）= dia 2", "はつか（二十日）= dia 20 ✔", "はつひ — não existe"]
    },
    tags: ["二十日"]
  },
  {
    id: "kr-a-013", type: "kanji_reading",
    q: "[[四月]]から だいがくせいに なります。",
    options: ["しがつ", "よんがつ", "よがつ", "よつき"], answer: 0,
    exp: {
      pt: "A partir de abril vou ser universitária.",
      parts: [["四月（しがつ）", "abril"], ["から", "a partir de"], ["だいがくせい", "estudante universitário"], ["に", "partícula de resultado (〜に なる = tornar-se)"], ["なります", "vou me tornar (なる)"]],
      kanji: [
        { k: "四", read: "シ (on) ／ よ・よん・よっ(つ) (kun)", mean: "quatro", ex: "四人（よにん）= quatro pessoas" },
        { k: "月", read: "ゲツ・ガツ (on) ／ つき (kun)", mean: "lua; mês", ex: "一月（いちがつ）= janeiro" }
      ],
      why: "Nomes dos meses = número + がつ. Atenção às exceções: 四月 = しがつ (não よんがつ), 七月 = しちがつ, 九月 = くがつ.",
      opts: ["しがつ（四月）= abril ✔", "よんがつ — erro comum; para meses o 4 é し", "よがつ — よ aparece em 四時（よじ）, 四人（よにん）, não em meses", "よつき — não existe"]
    },
    tags: ["四月"]
  },
  {
    id: "kr-a-014", type: "kanji_reading",
    q: "なつやすみは [[何月]]からですか。",
    options: ["なにがつ", "なんげつ", "なにつき", "なんがつ"], answer: 3,
    exp: {
      pt: "As férias de verão começam em que mês?",
      parts: [["なつやすみ", "férias de verão"], ["は", "partícula de tópico"], ["何月（なんがつ）", "que mês"], ["から", "a partir de"], ["ですか", "é…? (pergunta)"]],
      kanji: [
        { k: "何", read: "カ (on) ／ なに・なん (kun)", mean: "o quê", ex: "何時（なんじ）= que horas" },
        { k: "月", read: "ゲツ・ガツ (on) ／ つき (kun)", mean: "mês; lua", ex: "九月（くがつ）= setembro" }
      ],
      why: "Antes de contadores, 何 se lê なん (何時 なんじ, 何人 なんにん). Para o nome do mês usa-se がつ, então 何月 = なんがつ ('que mês?').",
      opts: ["なにがつ — antes de contador, 何 se lê なん", "なんげつ — げつ aparece em 来月（らいげつ）, 今月（こんげつ）, mas 'que mês' é なんがつ", "なにつき — não existe", "なんがつ（何月）= que mês ✔"]
    },
    tags: ["何月"]
  },
  {
    id: "kr-a-015", type: "kanji_reading",
    q: "まいばん [[九時]]に おふろに はいります。",
    options: ["きゅうじ", "くじ", "ここのじ", "きゅじ"], answer: 1,
    exp: {
      pt: "Toda noite tomo banho de ofurô às nove horas.",
      parts: [["まいばん", "toda noite"], ["九時（くじ）", "nove horas"], ["に", "em / às (ponto no tempo)"], ["おふろ", "banho (ofurô)"], ["に", "em (destino: entrar em)"], ["はいります", "entro (はいる) → おふろに はいる = tomar banho"]],
      kanji: [
        { k: "九", read: "キュウ・ク (on) ／ ここの・ここの(つ) (kun)", mean: "nove", ex: "九つ（ここのつ）= nove unidades" },
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "hora; tempo", ex: "時間（じかん）= tempo" }
      ],
      why: "Nas horas, o 9 se lê く: 九時 = くじ (nunca きゅうじ). Outras exceções das horas: 四時 = よじ, 七時 = しちじ.",
      opts: ["きゅうじ — きゅう aparece em 九分（きゅうふん）, mas nove horas = くじ", "くじ（九時）= nove horas ✔", "ここのじ — ここの é kun (ここのつ, ここのか); não se usa com 時", "きゅじ — não existe"]
    },
    tags: ["九時"]
  },
  {
    id: "kr-a-016", type: "kanji_reading",
    q: "きょうは [[四時]]に うちへ かえります。",
    options: ["よんじ", "しじ", "よじ", "よつじ"], answer: 2,
    exp: {
      pt: "Hoje volto para casa às quatro horas.",
      parts: [["きょう", "hoje"], ["は", "partícula de tópico"], ["四時（よじ）", "quatro horas"], ["に", "às (ponto no tempo)"], ["うち", "casa"], ["へ", "para (direção)"], ["かえります", "volto (かえる)"]],
      kanji: [
        { k: "四", read: "シ (on) ／ よ・よん・よっ(つ) (kun)", mean: "quatro", ex: "四月（しがつ）= abril" },
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "hora", ex: "何時（なんじ）= que horas" }
      ],
      why: "Com 時, o 4 se lê よ: 四時 = よじ. Compare: 四月 = しがつ, 四人 = よにん, 四分 = よんぷん. Cada contador tem sua forma, por isso vale decorar.",
      opts: ["よんじ — com 時 o 4 vira よ", "しじ — し não é usado para horas", "よじ（四時）= quatro horas ✔", "よつじ — não existe"]
    },
    tags: ["四時"]
  },
  {
    id: "kr-a-017", type: "kanji_reading",
    q: "えきまで あるいて [[三分]]です。",
    options: ["さんぷん", "さんふん", "さっぷん", "みふん"], answer: 0,
    exp: {
      pt: "Até a estação são três minutos a pé.",
      parts: [["えき", "estação"], ["まで", "até"], ["あるいて", "a pé (forma て de あるく = andar)"], ["三分（さんぷん）", "três minutos"], ["です", "é / são"]],
      kanji: [
        { k: "三", read: "サン (on) ／ み・みっ(つ) (kun)", mean: "três", ex: "三日（みっか）= dia 3" },
        { k: "分", read: "フン・プン・ブン (on) ／ わ(かる) (kun)", mean: "minuto; parte; entender", ex: "十分（じゅっぷん）= dez minutos" }
      ],
      why: "分 (minuto) alterna ふん/ぷん: いっぷん, にふん, さんぷん, よんぷん, ごふん, ろっぷん, ななふん, はっぷん, きゅうふん, じゅっぷん, なんぷん. Depois de さん → ぷん.",
      opts: ["さんぷん（三分）= três minutos ✔", "さんふん — ふん é usado com 2, 5, 7, 9 (にふん, ごふん…); com 3 vira ぷん", "さっぷん — não há sokuon depois de さん", "みふん — み (kun) não se usa com 分"]
    },
    tags: ["三分"]
  },
  {
    id: "kr-a-018", type: "kanji_reading",
    q: "あさは [[六時半]]に おきます。",
    options: ["ろくじぱん", "むじはん", "ろっじはん", "ろくじはん"], answer: 3,
    exp: {
      pt: "De manhã eu acordo às seis e meia.",
      parts: [["あさ", "manhã"], ["は", "partícula de tópico"], ["六時半（ろくじはん）", "seis e meia"], ["に", "às (ponto no tempo)"], ["おきます", "acordo / levanto (おきる)"]],
      kanji: [
        { k: "六", read: "ロク (on) ／ む・むっ(つ) (kun)", mean: "seis", ex: "六月（ろくがつ）= junho" },
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "hora", ex: "一時（いちじ）= uma hora" },
        { k: "半", read: "ハン (on) ／ なか(ば) (kun)", mean: "metade; meia", ex: "半分（はんぶん）= metade" }
      ],
      why: "六時 = ろくじ (sem som dobrado, pois じ não provoca sokuon). 半 = はん e não muda de som: 〜時半 = '… e meia'.",
      opts: ["ろくじぱん — 半 não muda de som: sempre はん", "むじはん — む (kun) não se usa com 時", "ろっじはん — o sokuon só ocorre antes de sons k/s/t/p; じ não provoca", "ろくじはん（六時半）= seis e meia ✔"]
    },
    tags: ["六時半"]
  },
  {
    id: "kr-a-019", type: "kanji_reading",
    q: "あしたの [[午前]]は いえに います。",
    options: ["ごせん", "ごぜん", "ごまえ", "ござん"], answer: 1,
    exp: {
      pt: "Amanhã de manhã vou estar em casa.",
      parts: [["あした", "amanhã"], ["の", "de"], ["午前（ごぜん）", "manhã / período a.m."], ["は", "partícula de tópico"], ["いえ", "casa"], ["に", "em (lugar de existência)"], ["います", "estou (seres vivos)"]],
      kanji: [
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午後（ごご）= tarde" },
        { k: "前", read: "ゼン (on) ／ まえ (kun)", mean: "antes; frente", ex: "名前（なまえ）= nome" }
      ],
      why: "午前 = ご + ぜん ('antes do meio-dia', a.m.). 前 sozinho se lê まえ (えきの まえ), mas neste composto usa-se a leitura on ぜん, com dakuten.",
      opts: ["ごせん — 前 é ぜん (com dakuten), não せん", "ごぜん（午前）= manhã / a.m. ✔", "ごまえ — まえ é o kun de 前 sozinho; em 午前 usa-se ぜん", "ござん — não existe"]
    },
    tags: ["午前"]
  },
  {
    id: "kr-a-020", type: "kanji_reading",
    q: "[[午後]]から あめが ふるでしょう。",
    options: ["ごあと", "ごうご", "ごご", "ごこ"], answer: 2,
    exp: {
      pt: "Provavelmente vai chover a partir da tarde.",
      parts: [["午後（ごご）", "tarde / período p.m."], ["から", "a partir de"], ["あめ", "chuva"], ["が", "partícula de sujeito"], ["ふる", "cair (chuva/neve)"], ["でしょう", "provavelmente"]],
      kanji: [
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午前（ごぜん）= manhã" },
        { k: "後", read: "ゴ・コウ (on) ／ あと・うし(ろ)・のち (kun)", mean: "depois; atrás", ex: "後ろ（うしろ）= atrás" }
      ],
      why: "午後 = ご + ご ('depois do meio-dia', p.m.). As duas sílabas são curtas. 後 sozinho é あと (depois) ou うしろ (atrás), mas aqui usa-se a leitura on ご.",
      opts: ["ごあと — あと é kun de 後 sozinho; em 午後 usa-se ご", "ごうご — não existe; os dois ご são curtos", "ごご（午後）= tarde / p.m. ✔", "ごこ — 後 aqui é ご (com dakuten)"]
    },
    tags: ["午後"]
  },
  {
    id: "kr-a-021", type: "kanji_reading",
    q: "すみません、[[今]] なんじですか。",
    options: ["いま", "こん", "きょう", "いつ"], answer: 0,
    exp: {
      pt: "Com licença, que horas são agora?",
      parts: [["すみません", "com licença / desculpe"], ["今（いま）", "agora"], ["なんじ", "que horas"], ["ですか", "é…? (pergunta)"]],
      kanji: [{ k: "今", read: "コン・キン (on) ／ いま (kun)", mean: "agora", ex: "今月（こんげつ）= este mês" }],
      why: "Sozinho, 今 se lê いま (agora). A leitura on こん aparece em compostos: 今月（こんげつ）, 今週（こんしゅう）, 今晩（こんばん）.",
      opts: ["いま（今）= agora ✔", "こん — leitura on, usada só em compostos como 今月（こんげつ）", "きょう — きょう é 今日 (hoje), escrito com dois kanji", "いつ — いつ = quando (palavra interrogativa); não é leitura de 今"]
    },
    tags: ["今"]
  },
  {
    id: "kr-a-022", type: "kanji_reading",
    q: "[[毎日]] にほんごを べんきょうします。",
    options: ["まいび", "めいにち", "まいひ", "まいにち"], answer: 3,
    exp: {
      pt: "Estudo japonês todos os dias.",
      parts: [["毎日（まいにち）", "todos os dias"], ["にほんご", "língua japonesa"], ["を", "partícula de objeto"], ["べんきょうします", "estudo (べんきょうする)"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada; todo", ex: "毎朝（まいあさ）= toda manhã" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "日曜日（にちようび）= domingo" }
      ],
      why: "毎 + período = 'todo(a)…'. Em 毎日 os dois kanji usam leitura on: まい + にち.",
      opts: ["まいび — 日 aqui se lê にち", "めいにち — 毎 se lê まい, não めい", "まいひ — ひ é kun; em 毎日 usa-se にち", "まいにち（毎日）= todos os dias ✔"]
    },
    tags: ["毎日"]
  },
  {
    id: "kr-a-023", type: "kanji_reading",
    q: "[[毎週]] どようびに テニスを します。",
    options: ["まいしゅ", "まいしゅう", "めいしゅう", "まいじゅう"], answer: 1,
    exp: {
      pt: "Jogo tênis todo sábado.",
      parts: [["毎週（まいしゅう）", "toda semana"], ["どようび", "sábado"], ["に", "em (dia)"], ["テニス", "tênis"], ["を", "partícula de objeto"], ["します", "faço / jogo (する)"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada; todo", ex: "毎晩（まいばん）= toda noite" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "来週（らいしゅう）= semana que vem" }
      ],
      why: "週 = しゅう, com som longo (う). 毎週 = まい + しゅう = toda semana.",
      opts: ["まいしゅ — falta o som longo: しゅう", "まいしゅう（毎週）= toda semana ✔", "めいしゅう — 毎 se lê まい", "まいじゅう — não há rendaku; しゅう não vira じゅう"]
    },
    tags: ["毎週"]
  },
  {
    id: "kr-a-024", type: "kanji_reading",
    q: "[[毎月]] ほんを にさつ かいます。",
    options: ["まいがつ", "めいつき", "まいつき", "まいづき"], answer: 2,
    exp: {
      pt: "Todo mês compro dois livros.",
      parts: [["毎月（まいつき）", "todo mês"], ["ほん", "livro"], ["を", "partícula de objeto"], ["にさつ", "dois volumes (〜さつ conta livros)"], ["かいます", "compro (かう)"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada; todo", ex: "毎年（まいとし）= todo ano" },
        { k: "月", read: "ゲツ・ガツ (on) ／ つき (kun)", mean: "mês; lua", ex: "月曜日（げつようび）= segunda-feira" }
      ],
      why: "毎月 se lê normalmente まいつき (mistura on まい + kun つき). (Em linguagem formal também existe まいげつ.) がつ só se usa nos nomes dos meses: いちがつ, にがつ…",
      opts: ["まいがつ — がつ é só para nomes de meses (しがつ, くがつ)", "めいつき — 毎 se lê まい", "まいつき（毎月）= todo mês ✔", "まいづき — não há rendaku: つき continua つき"]
    },
    tags: ["毎月"]
  },
  {
    id: "kr-a-025", type: "kanji_reading",
    q: "[[今年]]は ゆきが たくさん ふりました。",
    options: ["ことし", "こんねん", "いまとし", "こねん"], answer: 0,
    exp: {
      pt: "Este ano nevou bastante.",
      parts: [["今年（ことし）", "este ano"], ["は", "partícula de tópico"], ["ゆき", "neve"], ["が", "partícula de sujeito"], ["たくさん", "muito / bastante"], ["ふりました", "caiu (passado de ふる)"]],
      kanji: [
        { k: "今", read: "コン・キン (on) ／ いま (kun)", mean: "agora", ex: "今（いま）= agora" },
        { k: "年", read: "ネン (on) ／ とし (kun)", mean: "ano", ex: "来年（らいねん）= ano que vem" }
      ],
      why: "今年 tem leitura especial (a palavra inteira, não kanji por kanji): ことし. É como 今日 = きょう. No japonês cotidiano (e no N5), não se lê こんねん.",
      opts: ["ことし（今年）= este ano ✔", "こんねん — leitura on + on usada só em expressões bem formais (como 今年度); aqui o correto é ことし", "いまとし — não existe", "こねん — não existe"]
    },
    tags: ["今年"]
  },
  {
    id: "kr-a-026", type: "kanji_reading",
    q: "[[来週]] ともだちと やまへ いきます。",
    options: ["くしゅう", "らいしゅ", "きしゅう", "らいしゅう"], answer: 3,
    exp: {
      pt: "Semana que vem vou à montanha com amigos.",
      parts: [["来週（らいしゅう）", "semana que vem"], ["ともだち", "amigo(s)"], ["と", "com"], ["やま", "montanha"], ["へ", "para (direção)"], ["いきます", "vou (いく)"]],
      kanji: [
        { k: "来", read: "ライ (on) ／ く(る)・き(ます)・こ(ない) (kun)", mean: "vir; próximo", ex: "来月（らいげつ）= mês que vem" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "今週（こんしゅう）= esta semana" }
      ],
      why: "Em compostos de tempo, 来 = らい ('próximo'): 来週, 来月, 来年. 週 = しゅう, com som longo.",
      opts: ["くしゅう — く é de 来る（くる）; em compostos 来 = らい", "らいしゅ — falta o som longo: しゅう", "きしゅう — き é de 来ます（きます）; não se usa aqui", "らいしゅう（来週）= semana que vem ✔"]
    },
    tags: ["来週"]
  },
  {
    id: "kr-a-027", type: "kanji_reading",
    q: "[[先週]]の きんようびは とても さむかったです。",
    options: ["せんしゅ", "せんしゅう", "さきしゅう", "ぜんしゅう"], answer: 1,
    exp: {
      pt: "A sexta-feira da semana passada estava muito fria.",
      parts: [["先週（せんしゅう）", "semana passada"], ["の", "de"], ["きんようび", "sexta-feira"], ["は", "partícula de tópico"], ["とても", "muito"], ["さむかったです", "estava frio (passado de さむい)"]],
      kanji: [
        { k: "先", read: "セン (on) ／ さき (kun)", mean: "antes; à frente; anterior", ex: "先生（せんせい）= professor" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "毎週（まいしゅう）= toda semana" }
      ],
      why: "Em expressões de tempo, 先 = せん ('anterior'): 先週 = せんしゅう, 先月 = せんげつ. (Mas 'ano passado' é 去年 きょねん.)",
      opts: ["せんしゅ — falta o som longo: しゅう", "せんしゅう（先週）= semana passada ✔", "さきしゅう — さき é kun de 先 sozinho; em compostos usa-se せん", "ぜんしゅう — 先 não tem dakuten: せん"]
    },
    tags: ["先週"]
  },
  {
    id: "kr-a-028", type: "kanji_reading",
    q: "[[来月]] くにへ かえります。",
    options: ["らいがつ", "らいつき", "らいげつ", "くるつき"], answer: 2,
    exp: {
      pt: "Mês que vem volto para o meu país.",
      parts: [["来月（らいげつ）", "mês que vem"], ["くに", "país (natal)"], ["へ", "para (direção)"], ["かえります", "volto (かえる)"]],
      kanji: [
        { k: "来", read: "ライ (on) ／ く(る) (kun)", mean: "vir; próximo", ex: "来年（らいねん）= ano que vem" },
        { k: "月", read: "ゲツ・ガツ (on) ／ つき (kun)", mean: "mês; lua", ex: "今月（こんげつ）= este mês" }
      ],
      why: "月 tem três leituras importantes: がつ (nomes dos meses: しがつ), げつ (来月, 先月, 今月, 月曜日) e つき (lua; 毎月 まいつき). 来月 = らいげつ.",
      opts: ["らいがつ — がつ só para nomes de meses (いちがつ…)", "らいつき — つき (kun) não combina com らい aqui", "らいげつ（来月）= mês que vem ✔", "くるつき — não existe"]
    },
    tags: ["来月"]
  },
  {
    id: "kr-a-029", type: "kanji_reading",
    q: "びょうきで [[二週間]] がっこうを やすみました。",
    options: ["にしゅうかん", "ふたしゅうかん", "にしゅかん", "にじゅうかん"], answer: 0,
    exp: {
      pt: "Faltei à escola por duas semanas por causa de uma doença.",
      parts: [["びょうき", "doença"], ["で", "por causa de (causa)"], ["二週間（にしゅうかん）", "duas semanas (duração)"], ["がっこう", "escola"], ["を", "partícula de objeto"], ["やすみました", "faltei / descansei (やすむ)"]],
      kanji: [
        { k: "二", read: "ニ (on) ／ ふた(つ) (kun)", mean: "dois", ex: "二月（にがつ）= fevereiro" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "先週（せんしゅう）= semana passada" },
        { k: "間", read: "カン・ケン (on) ／ あいだ・ま (kun)", mean: "intervalo; entre", ex: "時間（じかん）= tempo; horas" }
      ],
      why: "〜週間 indica duração em semanas (〜間 = 'durante'). Todos os kanji usam leitura on: に + しゅう + かん.",
      opts: ["にしゅうかん（二週間）= duas semanas ✔", "ふたしゅうかん — ふた (kun) não se usa com 週間", "にしゅかん — falta o som longo de しゅう", "にじゅうかん — じゅう lembra 十; しゅう não vira じゅう"]
    },
    tags: ["二週間"]
  },
  {
    id: "kr-a-030", type: "kanji_reading",
    q: "[[来年]] にほんへ いきたいです。",
    options: ["らいとし", "くねん", "きねん", "らいねん"], answer: 3,
    exp: {
      pt: "Ano que vem quero ir ao Japão.",
      parts: [["来年（らいねん）", "ano que vem"], ["にほん", "Japão"], ["へ", "para (direção)"], ["いきたいです", "quero ir (いく + たい = desejo)"]],
      kanji: [
        { k: "来", read: "ライ (on) ／ く(る) (kun)", mean: "vir; próximo", ex: "来週（らいしゅう）= semana que vem" },
        { k: "年", read: "ネン (on) ／ とし (kun)", mean: "ano", ex: "今年（ことし）= este ano" }
      ],
      why: "来年 = らい + ねん, ambas leituras on. とし é a leitura kun de 年 (ex.: 毎年 まいとし), mas não combina com らい.",
      opts: ["らいとし — とし (kun) não combina com らい; o correto é ねん", "くねん — く (de くる) não se usa em compostos", "きねん — não é leitura de 来年 (é outra palavra)", "らいねん（来年）= ano que vem ✔"]
    },
    tags: ["来年"]
  },
  {
    id: "kr-a-031", type: "kanji_reading",
    q: "[[月曜日]]は いつも いそがしいです。",
    options: ["がつようび", "げつようび", "つきようび", "げつようひ"], answer: 1,
    exp: {
      pt: "Às segundas-feiras estou sempre ocupada.",
      parts: [["月曜日（げつようび）", "segunda-feira"], ["は", "partícula de tópico"], ["いつも", "sempre"], ["いそがしいです", "estou ocupada (いそがしい)"]],
      kanji: [
        { k: "月", read: "ゲツ・ガツ (on) ／ つき (kun)", mean: "lua; mês", ex: "先月（せんげつ）= mês passado" },
        { k: "曜", read: "ヨウ (on)", mean: "dia da semana", ex: "何曜日（なんようび）= que dia da semana" },
        { k: "日", read: "ニチ (on) ／ ひ・び・か (kun)", mean: "dia; sol", ex: "日曜日（にちようび）= domingo" }
      ],
      why: "Dias da semana = kanji + ようび. Segunda-feira ('dia da lua') usa a leitura げつ: げつようび. O 日 final sempre vira び (rendaku).",
      opts: ["がつようび — がつ é para meses (しがつ); dia da semana é げつ", "げつようび（月曜日）= segunda-feira ✔", "つきようび — つき é kun; os dias da semana usam leitura on", "げつようひ — o 日 no final de 〜曜日 é び"]
    },
    tags: ["月曜日"]
  },
  {
    id: "kr-a-032", type: "kanji_reading",
    q: "[[水曜日]]に としょかんへ ほんを かえしに いきます。",
    options: ["みずようび", "すようび", "すいようび", "みようび"], answer: 2,
    exp: {
      pt: "Na quarta-feira vou à biblioteca devolver os livros.",
      parts: [["水曜日（すいようび）", "quarta-feira"], ["に", "em (dia)"], ["としょかん", "biblioteca"], ["へ", "para (direção)"], ["ほん", "livro"], ["を", "partícula de objeto"], ["かえしに", "para devolver (かえす + に = propósito)"], ["いきます", "vou (いく)"]],
      kanji: [
        { k: "水", read: "スイ (on) ／ みず (kun)", mean: "água", ex: "水（みず）= água" },
        { k: "曜", read: "ヨウ (on)", mean: "dia da semana", ex: "土曜日（どようび）= sábado" },
        { k: "日", read: "ニチ (on) ／ ひ・び (kun)", mean: "dia", ex: "毎日（まいにち）= todo dia" }
      ],
      why: "Quarta-feira é o 'dia da água': 水 com leitura on すい → すいようび. みず é o kun, usado quando 水 aparece sozinho (água).",
      opts: ["みずようび — みず é kun (água); em 水曜日 é すい", "すようび — falta o い: すい", "すいようび（水曜日）= quarta-feira ✔", "みようび — não existe"]
    },
    tags: ["水曜日"]
  },
  {
    id: "kr-a-033", type: "kanji_reading",
    q: "[[土曜日]]の よるは レストランで ばんごはんを たべました。",
    options: ["どようび", "つちようび", "とようび", "どうようび"], answer: 0,
    exp: {
      pt: "No sábado à noite jantei num restaurante.",
      parts: [["土曜日（どようび）", "sábado"], ["の", "de"], ["よる", "noite"], ["は", "partícula de tópico"], ["レストラン", "restaurante"], ["で", "em (lugar da ação)"], ["ばんごはん", "jantar"], ["を", "partícula de objeto"], ["たべました", "comi (たべる)"]],
      kanji: [
        { k: "土", read: "ド・ト (on) ／ つち (kun)", mean: "terra; solo", ex: "土（つち）= terra" },
        { k: "曜", read: "ヨウ (on)", mean: "dia da semana", ex: "金曜日（きんようび）= sexta-feira" },
        { k: "日", read: "ニチ (on) ／ ひ・び (kun)", mean: "dia", ex: "火曜日（かようび）= terça-feira" }
      ],
      why: "Sábado é o 'dia da terra': 土 com leitura on ど → どようび. O ど é curto (sem う).",
      opts: ["どようび（土曜日）= sábado ✔", "つちようび — つち é kun (terra); dias da semana usam on", "とようび — em 土曜日 o 土 é ど, com dakuten", "どうようび — o ど é curto; não existe どう aqui"]
    },
    tags: ["土曜日"]
  },
  {
    id: "kr-a-034", type: "kanji_reading",
    q: "A「ごかぞくは [[何人]]ですか。」\nB「ちちと ははと あにと わたしです。」",
    options: ["なんじん", "なんにん", "なにひと", "なににん"], answer: 1,
    exp: {
      pt: "A: Quantas pessoas há na sua família? B: Meu pai, minha mãe, meu irmão mais velho e eu.",
      parts: [["ご", "prefixo honorífico (família do outro)"], ["かぞく", "família"], ["は", "partícula de tópico"], ["何人（なんにん）", "quantas pessoas"], ["ですか", "é…? (pergunta)"], ["ちち", "(meu) pai"], ["と", "e (lista completa)"], ["はは", "(minha) mãe"], ["あに", "(meu) irmão mais velho"], ["わたし", "eu"], ["です", "é / são"]],
      kanji: [
        { k: "何", read: "カ (on) ／ なに・なん (kun)", mean: "o quê; quanto(s)", ex: "何時（なんじ）= que horas" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "三人（さんにん）= três pessoas" }
      ],
      why: "Antes de contador, 何 = なん, e para contar pessoas usa-se にん: 何人 = なんにん ('quantas pessoas?'). A resposta de B lista os membros da família, confirmando que se pergunta a quantidade. (Escrito igual, なにじん significa 'de que nacionalidade', mas não cabe aqui.)",
      opts: ["なんじん — para nacionalidade usa-se なにじん, e para contar pessoas usa-se にん", "なんにん（何人）= quantas pessoas ✔", "なにひと — não existe como leitura de 何人", "なににん — antes de contador, 何 vira なん, não なに"]
    },
    tags: ["何人"]
  }
);

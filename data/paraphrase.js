window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "pp-001", type: "paraphrase",
    q: "[[この へやは くらいです。]]",
    options: [
      "この へやは あかるく ありません。",
      "この へやは ひろく ありません。",
      "この へやは あたたかく ありません。",
      "この へやは きれいでは ありません。"
    ],
    answer: 0,
    exp: {
      pt: "Este quarto está escuro. (= Este quarto não está claro.)",
      parts: [
        ["この", "este (antes de substantivo)"],
        ["へや", "quarto / cômodo"],
        ["は", "partícula de tópico"],
        ["くらい", "escuro (adjetivo-い)"],
        ["です", "é / está (forma educada)"]
      ],
      why: "Paráfrase por antônimo negado: くらい (escuro) é o oposto de あかるい (claro). Para negar um adjetivo-い na forma educada, troca-se い por く ありません: あかるい → あかるく ありません (não está claro).",
      opts: [
        "この へやは あかるく ありません。= Este quarto não está claro (あかるい = claro) ✔",
        "この へやは ひろく ありません。= Este quarto não é espaçoso (ひろい = espaçoso → oposto de せまい)",
        "この へやは あたたかく ありません。= Este quarto não está quentinho (あたたかい = morno/quentinho)",
        "この へやは きれいでは ありません。= Este quarto não está limpo (きれい = limpo/bonito → oposto de きたない)"
      ]
    },
    tags: ["くらい", "あかるい"]
  },
  {
    id: "pp-002", type: "paraphrase",
    q: "[[わたしの うちは せまいです。]]",
    options: [
      "わたしの うちは たかく ありません。",
      "わたしの うちは あたらしく ありません。",
      "わたしの うちは ひろく ありません。",
      "わたしの うちは ちかく ありません。"
    ],
    answer: 2,
    exp: {
      pt: "A minha casa é estreita / pequena. (= A minha casa não é espaçosa.)",
      parts: [
        ["わたし", "eu"],
        ["の", "partícula possessiva (meu/minha)"],
        ["うち", "casa / lar"],
        ["は", "partícula de tópico"],
        ["せまい", "estreito / apertado (adjetivo-い)"],
        ["です", "é (forma educada)"]
      ],
      kanji: [
        { k: "高", read: "コウ (on) ／ たか(い) (kun)", mean: "alto; caro", ex: "高い（たかい）= alto / caro" },
        { k: "新", read: "シン (on) ／ あたら(しい) (kun)", mean: "novo", ex: "新しい（あたらしい）= novo" }
      ],
      why: "せまい (estreito, apertado, pequeno em área) é o antônimo de ひろい (amplo, espaçoso). Logo, せまいです equivale a ひろく ありません (não é espaçoso).",
      opts: [
        "わたしの うちは たかく ありません。= Minha casa não é cara/alta (たかい = caro/alto)",
        "わたしの うちは あたらしく ありません。= Minha casa não é nova (あたらしい = novo → oposto de ふるい)",
        "わたしの うちは ひろく ありません。= Minha casa não é espaçosa (ひろい = espaçoso) ✔",
        "わたしの うちは ちかく ありません。= Minha casa não é perto (ちかい = perto → oposto de とおい)"
      ]
    },
    tags: ["せまい", "ひろい"]
  },
  {
    id: "pp-003", type: "paraphrase",
    q: "[[この もんだいは やさしいです。]]",
    options: [
      "この もんだいは むずかしいです。",
      "この もんだいは かんたんです。",
      "この もんだいは ながいです。",
      "この もんだいは おもしろいです。"
    ],
    answer: 1,
    exp: {
      pt: "Esta questão é fácil. (= Esta questão é simples.)",
      parts: [
        ["この", "esta (antes de substantivo)"],
        ["もんだい", "questão / problema"],
        ["は", "partícula de tópico"],
        ["やさしい", "fácil (adjetivo-い)"],
        ["です", "é (forma educada)"]
      ],
      kanji: [
        { k: "長", read: "チョウ (on) ／ なが(い) (kun)", mean: "longo", ex: "長い（ながい）= longo" }
      ],
      why: "やさしい tem dois sentidos no N5: 'gentil/bondoso' (para pessoas) e 'fácil' (para provas, problemas ou exercícios). Com もんだい (questão), significa 'fácil', que é sinônimo de かんたん (simples/fácil, adjetivo-な).",
      opts: [
        "この もんだいは むずかしいです。= Esta questão é difícil (antônimo de やさしい)",
        "この もんだいは かんたんです。= Esta questão é simples/fácil (かんたん = fácil) ✔",
        "この もんだいは ながいです。= Esta questão é longa (ながい = longo)",
        "この もんだいは おもしろいです。= Esta questão é interessante (おもしろい = interessante)"
      ]
    },
    tags: ["やさしい", "かんたん"]
  },
  {
    id: "pp-004", type: "paraphrase",
    q: "[[この りょうりは まずいです。]]",
    options: [
      "この りょうりは からく ありません。",
      "この りょうりは あまく ありません。",
      "この りょうりは あつく ありません。",
      "この りょうりは おいしく ありません。"
    ],
    answer: 3,
    exp: {
      pt: "Esta comida está ruim. (= Esta comida não está gostosa.)",
      parts: [
        ["この", "esta (antes de substantivo)"],
        ["りょうり", "comida / culinária / prato"],
        ["は", "partícula de tópico"],
        ["まずい", "ruim (de sabor) (adjetivo-い)"],
        ["です", "é / está (forma educada)"]
      ],
      why: "まずい (ruim de sabor, sem gosto) é o antônimo direto de おいしい (gostoso, delicioso). Negando おいしい, temos おいしく ありません (não está gostoso).",
      opts: [
        "この りょうりは からく ありません。= Esta comida não está picante (からい = picante)",
        "この りょうりは あまく ありません。= Esta comida não está doce (あまい = doce)",
        "この りょうりは あつく ありません。= Esta comida não está quente (あつい = quente)",
        "この りょうりは おいしく ありません。= Esta comida não está gostosa (おいしい = gostoso) ✔"
      ]
    },
    tags: ["まずい", "おいしい"]
  },
  {
    id: "pp-005", type: "paraphrase",
    q: "[[きのうの えいがは つまらなかったです。]]",
    options: [
      "きのうの えいがは おもしろく ありませんでした。",
      "きのうの えいがは ながく ありませんでした。",
      "きのうの えいがは やすく ありませんでした。",
      "きのうの えいがは ふるく ありませんでした。"
    ],
    answer: 0,
    exp: {
      pt: "O filme de ontem foi chato. (= O filme de ontem não foi interessante.)",
      parts: [
        ["きのう", "ontem"],
        ["の", "partícula de ligação (de)"],
        ["えいが", "filme"],
        ["は", "partícula de tópico"],
        ["つまらなかったです", "foi chato / entediante (passado de つまらない)"]
      ],
      kanji: [
        { k: "安", read: "アン (on) ／ やす(い) (kun)", mean: "barato; tranquilo", ex: "安い（やすい）= barato" },
        { k: "古", read: "コ (on) ／ ふる(い) (kun)", mean: "velho (coisas)", ex: "古い（ふるい）= velho / antigo" }
      ],
      why: "つまらない (chato, sem graça) é o antônimo de おもしろい (interessante, divertido). Como a frase está no passado (つまらなかったです), a paráfrase também fica no passado negativo: おもしろく ありませんでした.",
      opts: [
        "きのうの えいがは おもしろく ありませんでした。= O filme de ontem não foi interessante ✔",
        "きのうの えいがは ながく ありませんでした。= O filme de ontem não foi longo (ながい = longo)",
        "きのうの えいがは やすく ありませんでした。= O filme de ontem não foi barato (やすい = barato)",
        "きのうの えいがは ふるく ありませんでした。= O filme de ontem não foi antigo (ふるい = antigo)"
      ]
    },
    tags: ["つまらない", "おもしろい"]
  },
  {
    id: "pp-006", type: "paraphrase",
    q: "[[よるは そとが うるさいです。]]",
    options: [
      "よるは そとが さむいです。",
      "よるは そとが あかるく ありません。",
      "よるは そとが しずかでは ありません。",
      "よるは そとが すずしく ありません。"
    ],
    answer: 2,
    exp: {
      pt: "À noite, lá fora é barulhento. (= À noite, lá fora não é silencioso.)",
      parts: [
        ["よる", "noite"],
        ["は", "partícula de tópico (contraste: à noite)"],
        ["そと", "lado de fora"],
        ["が", "partícula de sujeito"],
        ["うるさい", "barulhento (adjetivo-い)"],
        ["です", "é / está"]
      ],
      kanji: [
        { k: "外", read: "ガイ (on) ／ そと (kun)", mean: "fora", ex: "外国（がいこく）= país estrangeiro" }
      ],
      why: "うるさい (barulhento) é o oposto de しずか (silencioso, calmo). Como しずか é um adjetivo-な, sua negativa educada é しずかでは ありません.",
      opts: [
        "よるは そとが さむいです。= À noite lá fora faz frio (さむい = frio)",
        "よるは そとが あかるく ありません。= À noite lá fora não está claro (あかるい = claro)",
        "よるは そとが しずかでは ありません。= À noite lá fora não é silencioso (しずか = silencioso) ✔",
        "よるは そとが すずしく ありません。= À noite lá fora não está fresco (すずしい = fresco)"
      ]
    },
    tags: ["うるさい", "しずか"]
  },
  {
    id: "pp-007", type: "paraphrase",
    q: "[[この かばんは おもいです。]]",
    options: [
      "この かばんは ちいさく ありません。",
      "この かばんは かるく ありません。",
      "この かばんは やすく ありません。",
      "この かばんは じょうぶでは ありません。"
    ],
    answer: 1,
    exp: {
      pt: "Esta bolsa é pesada. (= Esta bolsa não é leve.)",
      parts: [
        ["この", "esta (antes de substantivo)"],
        ["かばん", "bolsa / mala"],
        ["は", "partícula de tópico"],
        ["おもい", "pesado (adjetivo-い)"],
        ["です", "é"]
      ],
      kanji: [
        { k: "小", read: "ショウ (on) ／ ちい(さい)・こ (kun)", mean: "pequeno", ex: "小さい（ちいさい）= pequeno" }
      ],
      why: "おもい (pesado) é o antônimo de かるい (leve). Negando かるい, obtém-se かるく ありません (não é leve).",
      opts: [
        "この かばんは ちいさく ありません。= Esta bolsa não é pequena (ちいさい = pequeno → oposto de おおきい)",
        "この かばんは かるく ありません。= Esta bolsa não é leve (かるい = leve) ✔",
        "この かばんは やすく ありません。= Esta bolsa não é barata (やすい = barato → oposto de たかい)",
        "この かばんは じょうぶでは ありません。= Esta bolsa não é resistente (じょうぶ = resistente/firme)"
      ]
    },
    tags: ["おもい", "かるい"]
  },
  {
    id: "pp-008", type: "paraphrase",
    q: "[[わたしの へやは きたないです。]]",
    options: [
      "わたしの へやは あたたかく ありません。",
      "わたしの へやは すずしく ありません。",
      "わたしの へやは しずかでは ありません。",
      "わたしの へやは きれいでは ありません。"
    ],
    answer: 3,
    exp: {
      pt: "Meu quarto está sujo / bagunçado. (= Meu quarto não está limpo.)",
      parts: [
        ["わたし", "eu"],
        ["の", "de (possessivo)"],
        ["へや", "quarto"],
        ["は", "partícula de tópico"],
        ["きたない", "sujo / bagunçado (adjetivo-い)"],
        ["です", "é / está"]
      ],
      why: "きたない (sujo) é o antônimo de きれい (limpo; também significa bonito). Atenção: apesar de terminar em い, きれい é um adjetivo-な, por isso sua negação é きれいでは ありません (e nunca きれく ありません).",
      opts: [
        "わたしの へやは あたたかく ありません。= Meu quarto não está quentinho (あたたかい = morno)",
        "わたしの へやは すずしく ありません。= Meu quarto não está fresco (すずしい = fresco)",
        "わたしの へやは しずかでは ありません。= Meu quarto não é silencioso (しずか = silencioso)",
        "わたしの へやは きれいでは ありません。= Meu quarto não está limpo (きれい = limpo) ✔"
      ]
    },
    tags: ["きたない", "きれい"]
  },
  {
    id: "pp-009", type: "paraphrase",
    q: "[[こんしゅうは いそがしいです。]]",
    options: [
      "こんしゅうは ひまでは ありません。",
      "こんしゅうは たのしく ありません。",
      "こんしゅうは げんきでは ありません。",
      "こんしゅうは さむく ありません。"
    ],
    answer: 0,
    exp: {
      pt: "Esta semana estou ocupado(a). (= Esta semana não tenho tempo livre.)",
      parts: [
        ["こんしゅう", "esta semana"],
        ["は", "partícula de tópico"],
        ["いそがしい", "ocupado / corrido (adjetivo-い)"],
        ["です", "é / estou"]
      ],
      kanji: [
        { k: "今", read: "コン (on) ／ いま (kun)", mean: "agora; este", ex: "今週（こんしゅう）= esta semana" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "来週（らいしゅう）= semana que vem" }
      ],
      why: "いそがしい (ocupado) é o oposto de ひま (livre, desocupado, adjetivo-な). Negando ひま, temos ひまでは ありません (não estou livre / não tenho tempo livre).",
      opts: [
        "こんしゅうは ひまでは ありません。= Esta semana não estou livre (ひま = tempo livre) ✔",
        "こんしゅうは たのしく ありません。= Esta semana não está divertida (たのしい = divertido)",
        "こんしゅうは げんきでは ありません。= Esta semana não estou bem/disposto (げんき = saudável/animado)",
        "こんしゅうは さむく ありません。= Esta semana não está frio (さむい = frio)"
      ]
    },
    tags: ["いそがしい", "ひま"]
  },
  {
    id: "pp-010", type: "paraphrase",
    q: "[[えきから がっこうまで とおいです。]]",
    options: [
      "えきから がっこうまで とても ちかいです。",
      "えきから がっこうまで ちかく ありません。",
      "えきから がっこうまで あまり とおく ありません。",
      "えきから がっこうまで じかんが かかりません。"
    ],
    answer: 1,
    exp: {
      pt: "Da estação até a escola é longe. (= Da estação até a escola não é perto.)",
      parts: [
        ["えき", "estação (de trem)"],
        ["から", "de / a partir de"],
        ["がっこう", "escola"],
        ["まで", "até"],
        ["とおい", "longe (adjetivo-い)"],
        ["です", "é"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= em frente à estação" },
        { k: "学", read: "ガク (on) ／ まな(ぶ) (kun)", mean: "estudo", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" }
      ],
      why: "とおい (longe, distante) é o antônimo de ちかい (perto, próximo). Assim, とおいです equivale a ちかく ありません (não é perto).",
      opts: [
        "えきから がっこうまで とても ちかいです。= É muito perto (oposto de とおい)",
        "えきから がっこうまで ちかく ありません。= Não é perto (ちかい = perto) ✔",
        "えきから がっこうまで あまり とおく ありません。= Não é muito longe (あまり + negativa)",
        "えきから がっこうまで じかんが かかりません。= Não leva tempo (じかんが かかる = levar tempo)"
      ]
    },
    tags: ["とおい", "ちかい"]
  },
  {
    id: "pp-011", type: "paraphrase",
    q: "[[この じしょは うすいです。]]",
    options: [
      "この じしょは ふるく ありません。",
      "この じしょは たかく ありません。",
      "この じしょは かるく ありません。",
      "この じしょは あつく ありません。"
    ],
    answer: 3,
    exp: {
      pt: "Este dicionário é fino. (= Este dicionário não é grosso.)",
      parts: [
        ["この", "este (antes de substantivo)"],
        ["じしょ", "dicionário"],
        ["は", "partícula de tópico"],
        ["うすい", "fino / delgado (adjetivo-い)"],
        ["です", "é"]
      ],
      kanji: [
        { k: "書", read: "ショ (on) ／ か(く) (kun)", mean: "escrever; livro", ex: "書く（かく）= escrever" }
      ],
      why: "うすい (fino, de pouca espessura) é o antônimo de あつい (grosso, espesso). Cuidado: no N5 existem três significados com a leitura あつい — quente (clima), quente (objeto/bebida) e grosso (livros, papel, roupas). Com じしょ (dicionário), あつく ありません significa 'não é grosso'.",
      opts: [
        "この じしょは ふるく ありません。= Este dicionário não é velho (ふるい = velho)",
        "この じしょは たかく ありません。= Este dicionário não é caro (たかい = caro)",
        "この じしょは かるく ありません。= Este dicionário não é leve (かるい = leve)",
        "この じしょは あつく ありません。= Este dicionário não é grosso (あつい = grosso) ✔"
      ]
    },
    tags: ["うすい", "あつい"]
  },
  {
    id: "pp-012", type: "paraphrase",
    q: "[[この バスは おそいです。]]",
    options: [
      "この バスは おおきく ありません。",
      "この バスは あたらしく ありません。",
      "この バスは はやく ありません。",
      "この バスは やすく ありません。"
    ],
    answer: 2,
    exp: {
      pt: "Este ônibus é devagar / lento. (= Este ônibus não é rápido.)",
      parts: [
        ["この", "este"],
        ["バス", "ônibus"],
        ["は", "partícula de tópico"],
        ["おそい", "lento / atrasado (adjetivo-い)"],
        ["です", "é"]
      ],
      kanji: [
        { k: "大", read: "ダイ・タイ (on) ／ おお(きい) (kun)", mean: "grande", ex: "大きい（おおきい）= grande" }
      ],
      why: "おそい (lento; ou tarde) é o antônimo de はやい (rápido; ou cedo). Com um meio de transporte como バス (ônibus), おそいです significa 'é lento', equivalente a はやく ありません (não é rápido).",
      opts: [
        "この バスは おおきく ありません。= Este ônibus não é grande (おおきい = grande)",
        "この バスは あたらしく ありません。= Este ônibus não é novo (あたらしい = novo)",
        "この バスは はやく ありません。= Este ônibus não é rápido (はやい = rápido) ✔",
        "この バスは やすく ありません。= Este ônibus não é barato (やすい = barato)"
      ]
    },
    tags: ["おそい", "はやい"]
  },
  {
    id: "pp-013", type: "paraphrase",
    q: "[[これは りょうしんの しゃしんです。]]",
    options: [
      "これは ちちと ははの しゃしんです。",
      "これは あにと あねの しゃしんです。",
      "これは そふと そぼの しゃしんです。",
      "これは おとうとと いもうとの しゃしんです。"
    ],
    answer: 0,
    exp: {
      pt: "Esta é uma foto dos meus pais. (= Esta é uma foto do meu pai e da minha mãe.)",
      parts: [
        ["これ", "isto / esta"],
        ["は", "partícula de tópico"],
        ["りょうしん", "pais (pai e mãe)"],
        ["の", "de"],
        ["しゃしん", "foto / fotografia"],
        ["です", "é"]
      ],
      kanji: [
        { k: "父", read: "フ (on) ／ ちち (kun)", mean: "pai (próprio)", ex: "お父さん（おとうさん）= pai" },
        { k: "母", read: "ボ (on) ／ はは (kun)", mean: "mãe (própria)", ex: "お母さん（おかあさん）= mãe" }
      ],
      why: "りょうしん significa 'pais' — ou seja, pai e mãe juntos (ちちと はは). Em japonês, usa-se ちち e はは para falar dos próprios pais a outras pessoas.",
      opts: [
        "これは ちちと ははの しゃしんです。= Esta é uma foto do meu pai e da minha mãe ✔",
        "これは あにと あねの しゃしんです。= Foto do meu irmão mais velho e da minha irmã mais velha",
        "これは そふと そぼの しゃしんです。= Foto do meu avô e da minha avó",
        "これは おとうとと いもうとの しゃしんです。= Foto do meu irmão mais novo e da minha irmã mais nova"
      ]
    },
    tags: ["りょうしん", "ちち", "はは"]
  },
  {
    id: "pp-014", type: "paraphrase",
    q: "[[わたしは あにと いもうとが います。]]",
    options: [
      "わたしは きょうだいが ひとり います。",
      "わたしは きょうだいが よにん います。",
      "わたしは きょうだいが ふたり います。",
      "わたしは きょうだいが いません。"
    ],
    answer: 2,
    exp: {
      pt: "Eu tenho um irmão mais velho e uma irmã mais nova. (= Eu tenho dois irmãos.)",
      parts: [
        ["わたし", "eu"],
        ["は", "partícula de tópico"],
        ["あに", "irmão mais velho (próprio)"],
        ["と", "e (liga substantivos)"],
        ["いもうと", "irmã mais nova (própria)"],
        ["が", "partícula de sujeito (com います)"],
        ["います", "há / tenho (seres vivos)"]
      ],
      kanji: [
        { k: "二", read: "ニ (on) ／ ふた・ふた(つ) (kun)", mean: "dois", ex: "二人（ふたり）= duas pessoas" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "一人（ひとり）= uma pessoa" }
      ],
      why: "きょうだい significa 'irmãos' (no sentido geral, incluindo homens e mulheres). Ter um irmão mais velho (あに) e uma irmã mais nova (いもうと) significa ter dois irmãos no total: きょうだいが ふたり います. Lembre que 'duas pessoas' tem leitura especial: ふたり.",
      opts: [
        "わたしは きょうだいが ひとり います。= Tenho um irmão/uma irmã (errado: são dois)",
        "わたしは きょうだいが よにん います。= Tenho quatro irmãos (errado: são dois; atenção à leitura よにん)",
        "わたしは きょうだいが ふたり います。= Tenho dois irmãos (あに + いもうと = ふたり) ✔",
        "わたしは きょうだいが いません。= Não tenho irmãos (oposto da frase)"
      ]
    },
    tags: ["きょうだい", "ふたり"]
  },
  {
    id: "pp-015", type: "paraphrase",
    q: "[[ちちの ちちは ほっかいどうに すんでいます。]]",
    options: [
      "おじは ほっかいどうに すんでいます。",
      "そふは ほっかいどうに すんでいます。",
      "そぼは ほっかいどうに すんでいます。",
      "あには ほっかいどうに すんでいます。"
    ],
    answer: 1,
    exp: {
      pt: "O pai do meu pai mora em Hokkaido. (= Meu avô mora em Hokkaido.)",
      parts: [
        ["ちち", "meu pai"],
        ["の", "de"],
        ["ちち", "pai"],
        ["は", "partícula de tópico"],
        ["ほっかいどう", "Hokkaido (ilha ao norte do Japão)"],
        ["に", "partícula de lugar (com すむ)"],
        ["すんでいます", "mora / está morando (forma ています de すむ)"]
      ],
      kanji: [
        { k: "父", read: "フ (on) ／ ちち (kun)", mean: "pai", ex: "父（ちち）= meu pai" },
        { k: "北", read: "ホク (on) ／ きた (kun)", mean: "norte", ex: "北海道（ほっかいどう）= Hokkaido" }
      ],
      why: "ちちの ちち (o pai do meu pai) é o meu avô: そふ (forma humilde usada ao falar da própria família; ao falar do avô de outra pessoa usa-se おじいさん).",
      opts: [
        "おじは ほっかいどうに すんでいます。= Meu tio mora em Hokkaido (おじ = tio)",
        "そふは ほっかいどうに すんでいます。= Meu avô mora em Hokkaido (そふ = avô) ✔",
        "そぼは ほっかいどうに すんでいます。= Minha avó mora em Hokkaido (そぼ = avó)",
        "あには ほっかいどうに すんでいます。= Meu irmão mais velho mora em Hokkaido (あに = irmão mais velho)"
      ]
    },
    tags: ["そふ", "ちち"]
  },
  {
    id: "pp-016", type: "paraphrase",
    q: "[[ははの ははに てがみを かきました。]]",
    options: [
      "おばに てがみを かきました。",
      "あねに てがみを かきました。",
      "そふに てがみを かきました。",
      "そぼに てがみを かきました。"
    ],
    answer: 3,
    exp: {
      pt: "Escrevi uma carta para a mãe da minha mãe. (= Escrevi uma carta para a minha avó.)",
      parts: [
        ["はは", "minha mãe"],
        ["の", "de"],
        ["はは", "mãe"],
        ["に", "para (destinatário)"],
        ["てがみ", "carta"],
        ["を", "partícula de objeto direto"],
        ["かきました", "escrevi (passado de かく)"]
      ],
      kanji: [
        { k: "母", read: "ボ (on) ／ はは (kun)", mean: "mãe", ex: "母（はは）= minha mãe" },
        { k: "手", read: "シュ (on) ／ て (kun)", mean: "mão", ex: "手紙（てがみ）= carta" },
        { k: "書", read: "ショ (on) ／ か(く) (kun)", mean: "escrever", ex: "書く（かく）= escrever" }
      ],
      why: "ははの はは (a mãe da minha mãe) é a minha avó: そぼ (forma usada ao falar da própria avó; para a avó de outra pessoa usa-se おばあさん).",
      opts: [
        "おばに てがみを かきました。= Escrevi uma carta para minha tia (おば = tia)",
        "あねに てがみを かきました。= Escrevi uma carta para minha irmã mais velha (あね = irmã mais velha)",
        "そふに てがみを かきました。= Escrevi uma carta para meu avô (そふ = avô)",
        "そぼに てがみを かきました。= Escrevi uma carta para minha avó (そぼ = avó) ✔"
      ]
    },
    tags: ["そぼ", "はは"]
  },
  {
    id: "pp-017", type: "paraphrase",
    q: "[[きのう ちちの おとうとに あいました。]]",
    options: [
      "きのう おじに あいました。",
      "きのう おばに あいました。",
      "きのう そふに あいました。",
      "きのう あにに あいました。"
    ],
    answer: 0,
    exp: {
      pt: "Ontem encontrei o irmão mais novo do meu pai. (= Ontem encontrei meu tio.)",
      parts: [
        ["きのう", "ontem"],
        ["ちち", "meu pai"],
        ["の", "de"],
        ["おとうと", "irmão mais novo"],
        ["に", "partícula usada com あう (encontrar alguém)"],
        ["あいました", "encontrei (passado de あう)"]
      ],
      kanji: [
        { k: "父", read: "フ (on) ／ ちち (kun)", mean: "pai", ex: "父（ちち）= meu pai" },
        { k: "会", read: "カイ (on) ／ あ(う) (kun)", mean: "encontrar; reunir", ex: "会う（あう）= encontrar" }
      ],
      why: "O irmão (mais velho ou mais novo) do pai ou da mãe é おじ (tio). Atenção à diferença de vogal longa: おじ = tio, enquanto おじいさん = avô.",
      opts: [
        "きのう おじに あいました。= Ontem encontrei meu tio (おじ = tio) ✔",
        "きのう おばに あいました。= Ontem encontrei minha tia (おば = tia)",
        "きのう そふに あいました。= Ontem encontrei meu avô (そふ = avô)",
        "きのう あにに あいました。= Ontem encontrei meu irmão mais velho (あに = irmão mais velho)"
      ]
    },
    tags: ["おじ", "おとうと"]
  },
  {
    id: "pp-018", type: "paraphrase",
    q: "[[あした ははの あねが うちへ きます。]]",
    options: [
      "あした そぼが うちへ きます。",
      "あした おじが うちへ きます。",
      "あした おばが うちへ きます。",
      "あした いもうとが うちへ きます。"
    ],
    answer: 2,
    exp: {
      pt: "Amanhã a irmã mais velha da minha mãe vem para casa. (= Amanhã minha tia vem para casa.)",
      parts: [
        ["あした", "amanhã"],
        ["はは", "minha mãe"],
        ["の", "de"],
        ["あね", "irmã mais velha"],
        ["が", "partícula de sujeito"],
        ["うち", "casa"],
        ["へ", "para (direção)"],
        ["きます", "vem (verbo くる)"]
      ],
      kanji: [
        { k: "母", read: "ボ (on) ／ はは (kun)", mean: "mãe", ex: "母（はは）= minha mãe" },
        { k: "来", read: "ライ (on) ／ く(る)・き(ます) (kun)", mean: "vir", ex: "来る（くる）= vir" }
      ],
      why: "A irmã (mais velha ou mais nova) do pai ou da mãe é おば (tia). Cuidado com a vogal longa: おば / おばさん = tia, enquanto おばあさん = avó.",
      opts: [
        "あした そぼが うちへ きます。= Amanhã minha avó vem para casa (そぼ = avó)",
        "あした おじが うちへ きます。= Amanhã meu tio vem para casa (おじ = tio)",
        "あした おばが うちへ きます。= Amanhã minha tia vem para casa (おば = tia) ✔",
        "あした いもうとが うちへ きます。= Amanhã minha irmã mais nova vem para casa (いもうと = irmã mais nova)"
      ]
    },
    tags: ["おば", "あね"]
  },
  {
    id: "pp-019", type: "paraphrase",
    q: "[[おととい デパートへ いきました。]]",
    options: [
      "いちにち まえに デパートへ いきました。",
      "きのうの まえの ひに デパートへ いきました。",
      "みっか まえに デパートへ いきました。",
      "いっしゅうかん まえに デパートへ いきました。"
    ],
    answer: 1,
    exp: {
      pt: "Anteontem fui à loja de departamentos. (= No dia anterior a ontem fui à loja de departamentos.)",
      parts: [
        ["おととい", "anteontem"],
        ["デパート", "loja de departamentos"],
        ["へ", "para (direção)"],
        ["いきました", "fui (passado de いく)"]
      ],
      kanji: [
        { k: "前", read: "ゼン (on) ／ まえ (kun)", mean: "antes; frente", ex: "前（まえ）= frente / antes" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "三日（みっか）= dia 3 / três dias" },
        { k: "行", read: "コウ (on) ／ い(く) (kun)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "おととい significa 'anteontem', ou seja, o dia anterior a ontem (きのうの まえの ひ) ou dois dias atrás (ふつか まえ). Memorize a sequência: おととい (anteontem) → きのう (ontem) → きょう (hoje) → あした (amanhã) → あさって (depois de amanhã).",
      opts: [
        "いちにち まえに デパートへ いきました。= Há 1 dia (= ontem / きのう)",
        "きのうの まえの ひに デパートへ いきました。= No dia anterior a ontem (= anteontem / おととい) ✔",
        "みっか まえに デパートへ いきました。= Há 3 dias (みっか = 3 dias)",
        "いっしゅうかん まえに デパートへ いきました。= Há 1 semana (いっしゅうかん = 1 semana)"
      ]
    },
    tags: ["おととい"]
  },
  {
    id: "pp-020", type: "paraphrase",
    q: "[[あさって にほんごの テストが あります。]]",
    options: [
      "きょう にほんごの テストが あります。",
      "あした にほんごの テストが あります。",
      "らいしゅう にほんごの テストが あります。",
      "あしたの つぎの ひに にほんごの テストが あります。"
    ],
    answer: 3,
    exp: {
      pt: "Depois de amanhã há prova de japonês. (= No dia seguinte a amanhã há prova de japonês.)",
      parts: [
        ["あさって", "depois de amanhã"],
        ["にほんご", "língua japonesa"],
        ["の", "de"],
        ["テスト", "prova / teste"],
        ["が", "partícula de sujeito"],
        ["あります", "há / vai acontecer (eventos)"]
      ],
      kanji: [
        { k: "日", read: "ニチ (on) ／ ひ・か (kun)", mean: "dia; Japão", ex: "日本語（にほんご）= japonês" },
        { k: "本", read: "ホン (on) ／ もと (kun)", mean: "livro; origem", ex: "日本（にほん）= Japão" },
        { k: "語", read: "ゴ (on)", mean: "língua / idioma", ex: "英語（えいご）= inglês" }
      ],
      why: "あさって significa 'depois de amanhã', isto é, o dia seguinte a amanhã (あしたの つぎの ひ). Não confunda あさって com おととい (anteontem).",
      opts: [
        "きょう にほんごの テストが あります。= Hoje há prova de japonês (きょう = hoje)",
        "あした にほんごの テストが あります。= Amanhã há prova de japonês (あした = amanhã)",
        "らいしゅう にほんごの テストが あります。= Semana que vem há prova de japonês (らいしゅう = semana que vem)",
        "あしたの つぎの ひに にほんごの テストが あります。= No dia seguinte a amanhã (= depois de amanhã) ✔"
      ]
    },
    tags: ["あさって"]
  },
  {
    id: "pp-021", type: "paraphrase",
    q: "[[きょねん はじめて にほんへ きました。]]",
    options: [
      "ことしの まえの としに はじめて にほんへ きました。",
      "ことし はじめて にほんへ きました。",
      "にねん まえに はじめて にほんへ きました。",
      "せんげつ はじめて にほんへ きました。"
    ],
    answer: 0,
    exp: {
      pt: "No ano passado vim ao Japão pela primeira vez. (= No ano anterior a este ano vim ao Japão pela primeira vez.)",
      parts: [
        ["きょねん", "ano passado"],
        ["はじめて", "pela primeira vez"],
        ["にほん", "Japão"],
        ["へ", "para (direção)"],
        ["きました", "vim (passado de くる)"]
      ],
      kanji: [
        { k: "年", read: "ネン (on) ／ とし (kun)", mean: "ano", ex: "今年（ことし）= este ano" },
        { k: "前", read: "ゼン (on) ／ まえ (kun)", mean: "antes", ex: "二年前（にねんまえ）= há 2 anos" }
      ],
      why: "きょねん significa 'ano passado', equivalente a ことしの まえの とし (o ano anterior a este ano). Memorize o trio de anos do N5: きょねん (ano passado) → ことし (este ano) → らいねん (ano que vem).",
      opts: [
        "ことしの まえの としに はじめて にほんへ きました。= No ano anterior a este ano (= ano passado) ✔",
        "ことし はじめて にほんへ きました。= Este ano (ことし = este ano)",
        "にねん まえに はじめて にほんへ きました。= Há dois anos (errado: きょねん é 1 ano atrás)",
        "せんげつ はじめて にほんへ きました。= No mês passado (せんげつ = mês passado)"
      ]
    },
    tags: ["きょねん"]
  },
  {
    id: "pp-022", type: "paraphrase",
    q: "[[らいねん だいがくに はいります。]]",
    options: [
      "ことし だいがくに はいります。",
      "らいげつ だいがくに はいります。",
      "ことしの つぎの としに だいがくに はいります。",
      "らいしゅう だいがくに はいります。"
    ],
    answer: 2,
    exp: {
      pt: "No ano que vem vou entrar na universidade. (= No ano seguinte a este ano vou entrar na universidade.)",
      parts: [
        ["らいねん", "ano que vem"],
        ["だいがく", "universidade"],
        ["に", "em (com はいる = entrar em)"],
        ["はいります", "entro / vou entrar (verbo はいる)"]
      ],
      kanji: [
        { k: "来", read: "ライ (on) ／ く(る) (kun)", mean: "próximo; vir", ex: "来年（らいねん）= ano que vem" },
        { k: "年", read: "ネン (on) ／ とし (kun)", mean: "ano", ex: "一年（いちねん）= um ano" },
        { k: "入", read: "ニュウ (on) ／ はい(る)・い(れる) (kun)", mean: "entrar; colocar", ex: "入る（はいる）= entrar" }
      ],
      why: "らいねん (来年) significa 'ano que vem', ou seja, ことしの つぎの とし (o ano seguinte a este ano). O prefixo 来（らい） indica o próximo período: らいしゅう (próxima semana), らいげつ (próximo mês), らいねん (próximo ano).",
      opts: [
        "ことし だいがくに はいります。= Este ano (ことし = este ano)",
        "らいげつ だいがくに はいります。= No mês que vem (らいげつ = próximo mês)",
        "ことしの つぎの としに だいがくに はいります。= No ano seguinte a este ano (= ano que vem) ✔",
        "らいしゅう だいがくに はいります。= Na semana que vem (らいしゅう = próxima semana)"
      ]
    },
    tags: ["らいねん"]
  },
  {
    id: "pp-023", type: "paraphrase",
    q: "[[ゆうべ 10じごろ ねました。]]",
    options: [
      "きのうの あさ 10じごろ ねました。",
      "きのうの よる 10じごろ ねました。",
      "きょうの あさ 10じごろ ねました。",
      "きょうの よる 10じごろ ねました。"
    ],
    answer: 1,
    exp: {
      pt: "Ontem à noite dormi por volta das 10 horas.",
      parts: [
        ["ゆうべ", "ontem à noite"],
        ["10じ", "10 horas"],
        ["ごろ", "por volta de (para horários)"],
        ["ねました", "dormi (passado de ねる)"]
      ],
      kanji: [
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "hora; tempo", ex: "十時（じゅうじ）= 10 horas" }
      ],
      why: "ゆうべ é uma palavra muito cobrada no JLPT N5 e significa exatamente 'ontem à noite' = きのうの よる (ou きのうの ばん). Atenção: não significa 'hoje à noite' (こんばん).",
      opts: [
        "きのうの あさ 10じごろ ねました。= Ontem de manhã (あさ = manhã)",
        "きのうの よる 10じごろ ねました。= Ontem à noite (= ゆうべ) ✔",
        "きょうの あさ 10じごろ ねました。= Hoje de manhã (= けさ)",
        "きょうの よる 10じごろ ねました。= Hoje à noite (= こんばん)"
      ]
    },
    tags: ["ゆうべ"]
  },
  {
    id: "pp-024", type: "paraphrase",
    q: "[[けさ コーヒーを のみました。]]",
    options: [
      "きのうの あさ コーヒーを のみました。",
      "きのうの よる コーヒーを のみました。",
      "きょうの ひる コーヒーを のみました。",
      "きょうの あさ コーヒーを のみました。"
    ],
    answer: 3,
    exp: {
      pt: "Hoje de manhã tomei café.",
      parts: [
        ["けさ", "hoje de manhã / esta manhã"],
        ["コーヒー", "café"],
        ["を", "partícula de objeto direto"],
        ["のみました", "bebi / tomei (passado de のむ)"]
      ],
      kanji: [
        { k: "飲", read: "イン (on) ／ の(む) (kun)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "けさ significa 'hoje de manhã' = きょうの あさ. É uma palavra com leitura especial de 今朝（けさ）, assim como 今日（きょう） e 今晩（こんばん）.",
      opts: [
        "きのうの あさ コーヒーを のみました。= Ontem de manhã (きのう = ontem)",
        "きのうの よる コーヒーを のみました。= Ontem à noite (= ゆうべ)",
        "きょうの ひる コーヒーを のみました。= Hoje ao meio-dia/tarde (ひる = dia/meio-dia)",
        "きょうの あさ コーヒーを のみました。= Hoje de manhã (= けさ) ✔"
      ]
    },
    tags: ["けさ"]
  },
  {
    id: "pp-025", type: "paraphrase",
    q: "[[まいばん テレビを みます。]]",
    options: [
      "まいにち よる テレビを みます。",
      "まいにち あさ テレビを みます。",
      "まいにち ひる テレビを みます。",
      "ときどき よる テレビを みます。"
    ],
    answer: 0,
    exp: {
      pt: "Todas as noites assisto TV. (= Todos os dias à noite assisto TV.)",
      parts: [
        ["まいばん", "todas as noites"],
        ["テレビ", "TV / televisão"],
        ["を", "partícula de objeto direto"],
        ["みます", "assisto / vejo (verbo みる)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo(s) / cada", ex: "毎日（まいにち）= todos os dias" },
        { k: "見", read: "ケン (on) ／ み(る) (kun)", mean: "ver", ex: "見る（みる）= ver / assistir" }
      ],
      why: "まいばん (毎晩) combina まい (todo/cada) + ばん (noite), significando 'todas as noites' = まいにち よる (todos os dias à noite). Compare com まいあさ = todas as manhãs.",
      opts: [
        "まいにち よる テレビを みます。= Todos os dias à noite assisto TV (= まいばん) ✔",
        "まいにち あさ テレビを みます。= Todos os dias de manhã (= まいあさ)",
        "まいにち ひる テレビを みます。= Todos os dias de dia / ao meio-dia (ひる = dia/meio-dia)",
        "ときどき よる テレビを みます。= Às vezes à noite (ときどき = às vezes)"
      ]
    },
    tags: ["まいばん"]
  },
  {
    id: "pp-026", type: "paraphrase",
    q: "[[こんばん ともだちと ばんごはんを たべます。]]",
    options: [
      "あしたの よる ともだちと ばんごはんを たべます。",
      "あさっての よる ともだちと ばんごはんを たべます。",
      "きょうの よる ともだちと ばんごはんを たべます。",
      "まいにち よる ともだちと ばんごはんを たべます。"
    ],
    answer: 2,
    exp: {
      pt: "Hoje à noite vou jantar com um amigo.",
      parts: [
        ["こんばん", "hoje à noite / esta noite"],
        ["ともだち", "amigo(a)"],
        ["と", "com (companhia)"],
        ["ばんごはん", "jantar"],
        ["を", "partícula de objeto direto"],
        ["たべます", "como / vou comer (verbo たべる)"]
      ],
      kanji: [
        { k: "今", read: "コン (on) ／ いま (kun)", mean: "agora; este", ex: "今日（きょう）= hoje" },
        { k: "友", read: "ユウ (on) ／ とも (kun)", mean: "amigo", ex: "友だち（ともだち）= amigo" },
        { k: "食", read: "ショク (on) ／ た(べる) (kun)", mean: "comer", ex: "食べる（たべる）= comer" }
      ],
      why: "こんばん significa 'hoje à noite' = きょうの よる. O prefixo こん indica o presente/atual (こんしゅう = esta semana, こんげつ = este mês, こんばん = esta noite).",
      opts: [
        "あしたの よる ともだちと ばんごはんを たべます。= Amanhã à noite (あした = amanhã)",
        "あさっての よる ともだちと ばんごはんを たべます。= Depois de amanhã à noite (あさって = depois de amanhã)",
        "きょうの よる ともだちと ばんごはんを たべます。= Hoje à noite (= こんばん) ✔",
        "まいにち よる ともだちと ばんごはんを たべます。= Todos os dias à noite (= まいばん)"
      ]
    },
    tags: ["こんばん"]
  },
  {
    id: "pp-027", type: "paraphrase",
    q: "[[たなかさんは やまださんに かさを かしました。]]",
    options: [
      "たなかさんは やまださんに かさを かりました。",
      "やまださんは たなかさんに かさを かりました。",
      "やまださんは たなかさんに かさを かしました。",
      "やまださんは たなかさんに かさを あげました。"
    ],
    answer: 1,
    exp: {
      pt: "Tanaka emprestou um guarda-chuva para Yamada. (= Yamada pegou um guarda-chuva emprestado com Tanaka.)",
      parts: [
        ["たなかさん", "Sr./Sra. Tanaka"],
        ["は", "partícula de tópico (quem emprestou)"],
        ["やまださん", "Sr./Sra. Yamada"],
        ["に", "para (quem recebeu)"],
        ["かさ", "guarda-chuva"],
        ["を", "partícula de objeto direto"],
        ["かしました", "emprestou (passado de かす)"]
      ],
      why: "Clássica troca de sujeito do JLPT N5! かす = emprestar (dar emprestado) e かりる = pegar emprestado. Se A は B に X を かしました (A emprestou X para B), então B は A に X を かりました (B pegou X emprestado com A). Atenção: quem recebe vira o tópico (は) e o verbo muda de かす para かりる.",
      opts: [
        "たなかさんは やまださんに かさを かりました。= Tanaka pegou emprestado com Yamada (inverte quem emprestou)",
        "やまださんは たなかさんに かさを かりました。= Yamada pegou emprestado com Tanaka ✔",
        "やまださんは たなかさんに かさを かしました。= Yamada emprestou para Tanaka (direção oposta)",
        "やまださんは たなかさんに かさを あげました。= Yamada deu um guarda-chuva para Tanaka (あげる = dar, não pegar emprestado)"
      ]
    },
    tags: ["かす", "かりる"]
  },
  {
    id: "pp-028", type: "paraphrase",
    q: "[[さとうさんは キムさんに はなを あげました。]]",
    options: [
      "さとうさんは キムさんに はなを もらいました。",
      "キムさんは さとうさんに はなを あげました。",
      "キムさんは さとうさんに はなを かりました。",
      "キムさんは さとうさんに はなを もらいました。"
    ],
    answer: 3,
    exp: {
      pt: "Sato deu flores para Kim. (= Kim recebeu flores de Sato.)",
      parts: [
        ["さとうさん", "Sr./Sra. Sato"],
        ["は", "tópico (quem deu)"],
        ["キムさん", "Sr./Sra. Kim"],
        ["に", "para (quem recebeu)"],
        ["はな", "flor / flores"],
        ["を", "objeto direto"],
        ["あげました", "deu (passado de あげる)"]
      ],
      kanji: [
        { k: "花", read: "カ (on) ／ はな (kun)", mean: "flor", ex: "花屋（はなや）= floricultura" }
      ],
      why: "あげる = dar e もらう = receber. Se A は B に X を あげました (A deu X para B), invertendo o ponto de vista para B temos: B は A に X を もらいました (B recebeu X de A). Com もらう, a partícula に (ou から) marca a pessoa de quem se recebeu.",
      opts: [
        "さとうさんは キムさんに はなを もらいました。= Sato recebeu flores de Kim (sujeito invertido)",
        "キムさんは さとうさんに はなを あげました。= Kim deu flores para Sato (direção oposta)",
        "キムさんは さとうさんに はなを かりました。= Kim pegou flores emprestadas com Sato (かりる = pegar emprestado)",
        "キムさんは さとうさんに はなを もらいました。= Kim recebeu flores de Sato ✔"
      ]
    },
    tags: ["あげる", "もらう"]
  },
  {
    id: "pp-029", type: "paraphrase",
    q: "[[あねは わたしに セーターを くれました。]]",
    options: [
      "わたしは あねに セーターを もらいました。",
      "わたしは あねに セーターを あげました。",
      "あねは わたしに セーターを もらいました。",
      "わたしは あねに セーターを かしました。"
    ],
    answer: 0,
    exp: {
      pt: "Minha irmã mais velha me deu um suéter. (= Eu ganhei/recebi um suéter da minha irmã mais velha.)",
      parts: [
        ["あね", "minha irmã mais velha"],
        ["は", "tópico (quem deu)"],
        ["わたし", "eu"],
        ["に", "para mim"],
        ["セーター", "suéter / blusa de lã"],
        ["を", "objeto direto"],
        ["くれました", "deu (para mim — passado de くれる)"]
      ],
      why: "くれる significa 'dar (para mim ou para minha família)'. Quando trocamos o sujeito para わたし (eu), くれる vira もらう (receber/ganhar): あねは わたしに くれました = わたしは あねに もらいました.",
      opts: [
        "わたしは あねに セーターを もらいました。= Eu recebi um suéter da minha irmã mais velha ✔",
        "わたしは あねに セーターを あげました。= Eu dei um suéter para minha irmã mais velha (direção oposta)",
        "あねは わたしに セーターを もらいました。= Minha irmã mais velha recebeu um suéter de mim (direção oposta)",
        "わたしは あねに セーターを かしました。= Eu emprestei um suéter para minha irmã (かす = emprestar)"
      ]
    },
    tags: ["くれる", "もらう"]
  },
  {
    id: "pp-030", type: "paraphrase",
    q: "[[もりさんは わたしに ピアノを おしえます。]]",
    options: [
      "もりさんは わたしに ピアノを ならいます。",
      "わたしは もりさんに ピアノを おしえます。",
      "わたしは もりさんに ピアノを ならいます。",
      "わたしは もりさんに ピアノを かります。"
    ],
    answer: 2,
    exp: {
      pt: "Mori me ensina piano. (= Eu aprendo piano com Mori.)",
      parts: [
        ["もりさん", "Sr./Sra. Mori"],
        ["は", "tópico (quem ensina)"],
        ["わたし", "eu"],
        ["に", "para mim"],
        ["ピアノ", "piano"],
        ["を", "objeto direto"],
        ["おしえます", "ensina (verbo おしえる)"]
      ],
      why: "おしえる = ensinar e ならう = aprender (com alguém). Quando mudamos o sujeito de quem ensina (もりさん) para quem aprende (わたし), a frase passa a usar ならいます: わたしは もりさんに ピアノを ならいます.",
      opts: [
        "もりさんは わたしに ピアノを ならいます。= Mori aprende piano comigo (papéis invertidos)",
        "わたしは もりさんに ピアノを おしえます。= Eu ensino piano para Mori (papéis invertidos)",
        "わたしは もりさんに ピアノを ならいます。= Eu aprendo piano com Mori ✔",
        "わたしは もりさんに ピアノを かります。= Eu pego um piano emprestado com Mori (かりる = pegar emprestado)"
      ]
    },
    tags: ["おしえる", "ならう"]
  },
  {
    id: "pp-031", type: "paraphrase",
    q: "[[あの みせで くだものを うっています。]]",
    options: [
      "あの みせで くだものを たべる ことが できます。",
      "あの みせで くだものを かう ことが できます。",
      "あの みせで くだものを つくる ことが できます。",
      "あの みせで くだものを あらう ことが できます。"
    ],
    answer: 1,
    exp: {
      pt: "Naquela loja vendem frutas. (= Naquela loja é possível comprar frutas.)",
      parts: [
        ["あの", "aquela (longe de ambos)"],
        ["みせ", "loja"],
        ["で", "em (local de ação)"],
        ["くだもの", "fruta / frutas"],
        ["を", "objeto direto"],
        ["うっています", "estão vendendo / vendem (forma ています de うる)"]
      ],
      kanji: [
        { k: "店", read: "テン (on) ／ みせ (kun)", mean: "loja", ex: "店（みせ）= loja" },
        { k: "買", read: "バイ (on) ／ か(う) (kun)", mean: "comprar", ex: "買う（かう）= comprar" }
      ],
      why: "うる (vender) e かう (comprar) são ações complementares. Se uma loja vende frutas (くだものを うっています), então lá é possível comprar frutas (くだものを かう ことが できます). A estrutura 'verbo na forma de dicionário + ことが できます' expressa possibilidade ('poder / ser possível').",
      opts: [
        "あの みせで くだものを たべる ことが できます。= Pode-se comer frutas naquela loja (たべる = comer)",
        "あの みせで くだものを かう ことが できます。= Pode-se comprar frutas naquela loja (かう = comprar) ✔",
        "あの みせで くだものを つくる ことが できます。= Pode-se fazer frutas naquela loja (つくる = fazer)",
        "あの みせで くだものを あらう ことが できます。= Pode-se lavar frutas naquela loja (あらう = lavar)"
      ]
    },
    tags: ["うる", "かう"]
  },
  {
    id: "pp-032", type: "paraphrase",
    q: "[[ノートは ほんの うえに あります。]]",
    options: [
      "ほんは ノートの うえに あります。",
      "ほんは ノートの となりに あります。",
      "ほんは ノートの なかに あります。",
      "ほんは ノートの したに あります。"
    ],
    answer: 3,
    exp: {
      pt: "O caderno está em cima do livro. (= O livro está embaixo do caderno.)",
      parts: [
        ["ノート", "caderno"],
        ["は", "partícula de tópico"],
        ["ほん", "livro"],
        ["の", "de"],
        ["うえ", "em cima / parte superior"],
        ["に", "em (localização com あります)"],
        ["あります", "está / há (coisas inanimadas)"]
      ],
      kanji: [
        { k: "本", read: "ホン (on) ／ もと (kun)", mean: "livro", ex: "本（ほん）= livro" },
        { k: "上", read: "ジョウ (on) ／ うえ (kun)", mean: "em cima; superior", ex: "上（うえ）= em cima" },
        { k: "下", read: "カ・ゲ (on) ／ した (kun)", mean: "embaixo; inferior", ex: "下（した）= embaixo" }
      ],
      why: "Paráfrase de posição relativa: se A está em cima de B (A は B の うえに あります), trocando a referência, B está embaixo de A (B は A の したに あります). Lembre: うえ (em cima) ↔ した (embaixo).",
      opts: [
        "ほんは ノートの うえに あります。= O livro está em cima do caderno (inverte a posição)",
        "ほんは ノートの となりに あります。= O livro está ao lado do caderno (となり = ao lado)",
        "ほんは ノートの なかに あります。= O livro está dentro do caderno (なか = dentro)",
        "ほんは ノートの したに あります。= O livro está embaixo do caderno (した = embaixo) ✔"
      ]
    },
    tags: ["うえ", "した"]
  },
  {
    id: "pp-033", type: "paraphrase",
    q: "[[きのう としょかんへ いきました。]]",
    options: [
      "きのう ほんを かりる ところへ いきました。",
      "きのう ほんを かう ところへ いきました。",
      "きのう えいがを みる ところへ いきました。",
      "きのう てがみを だす ところへ いきました。"
    ],
    answer: 0,
    exp: {
      pt: "Ontem fui à biblioteca. (= Ontem fui ao lugar onde se pegam livros emprestados.)",
      parts: [
        ["きのう", "ontem"],
        ["としょかん", "biblioteca"],
        ["へ", "para (direção)"],
        ["いきました", "fui (passado de いく)"]
      ],
      kanji: [
        { k: "本", read: "ホン (on)", mean: "livro", ex: "本（ほん）= livro" },
        { k: "書", read: "ショ (on) ／ か(く) (kun)", mean: "escrever; livro", ex: "書く（かく）= escrever" },
        { k: "行", read: "コウ (on) ／ い(く) (kun)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "としょかん é 'biblioteca', ou seja, o lugar onde se pegam livros emprestados: ほんを かりる ところ. Atenção para não confundir com ほんや (livraria = ほんを かう ところ, onde se compram livros).",
      opts: [
        "きのう ほんを かりる ところへ いきました。= Lugar de pegar livros emprestados (= としょかん / biblioteca) ✔",
        "きのう ほんを かう ところへ いきました。= Lugar de comprar livros (= ほんや / livraria)",
        "きのう えいがを みる ところへ いきました。= Lugar de ver filmes (= えいがかん / cinema)",
        "きのう てがみを だす ところへ いきました。= Lugar de enviar cartas (= ゆうびんきょく / correios)"
      ]
    },
    tags: ["としょかん"]
  },
  {
    id: "pp-034", type: "paraphrase",
    q: "[[これから ゆうびんきょくへ いきます。]]",
    options: [
      "これから くすりを かう ところへ いきます。",
      "これから おかねを かりる ところへ いきます。",
      "これから てがみを だす ところへ いきます。",
      "これから ほんを よむ ところへ いきます。"
    ],
    answer: 2,
    exp: {
      pt: "Agora vou aos correios. (= Agora vou ao lugar onde se enviam cartas.)",
      parts: [
        ["これから", "agora / daqui a pouco (a partir de agora)"],
        ["ゆうびんきょく", "correios (agência postal)"],
        ["へ", "para (direção)"],
        ["いきます", "vou (verbo いく)"]
      ],
      kanji: [
        { k: "手", read: "シュ (on) ／ て (kun)", mean: "mão", ex: "手紙（てがみ）= carta" },
        { k: "出", read: "シュツ (on) ／ だ(す)・で(る) (kun)", mean: "enviar; sair", ex: "出す（だす）= enviar / tirar" }
      ],
      why: "ゆうびんきょく significa 'correios' — o lugar onde se enviam cartas ou encomendas (てがみを だす ところ) e se compram selos (きって). Note a expressão fixa てがみを だす = postar/enviar uma carta.",
      opts: [
        "これから くすりを かう ところへ いきます。= Lugar de comprar remédios (くすりや / farmácia)",
        "これから おかねを かりる ところへ いきます。= Lugar de pegar dinheiro emprestado (ぎんこう / banco)",
        "これから てがみを だす ところへ いきます。= Lugar de enviar cartas (= ゆうびんきょく / correios) ✔",
        "これから ほんを よむ ところへ いきます。= Lugar de ler livros (= としょかん / biblioteca)"
      ]
    },
    tags: ["ゆうびんきょく"]
  },
  {
    id: "pp-035", type: "paraphrase",
    q: "[[きのう びょういんへ いきました。]]",
    options: [
      "きのう けいかんの ところへ いきました。",
      "きのう いしゃの ところへ いきました。",
      "きのう せんせいの ところへ いきました。",
      "きのう ともだちの ところへ いきました。"
    ],
    answer: 1,
    exp: {
      pt: "Ontem fui ao hospital. (= Ontem fui ao consultório / lugar do médico.)",
      parts: [
        ["きのう", "ontem"],
        ["びょういん", "hospital / clínica"],
        ["へ", "para (direção)"],
        ["いきました", "fui (passado de いく)"]
      ],
      kanji: [
        { k: "先", read: "セン (on) ／ さき (kun)", mean: "antes; anterior", ex: "先生（せんせい）= professor" },
        { k: "生", read: "セイ (on) ／ い(きる)・う(まれる) (kun)", mean: "vida; nascer", ex: "学生（がくせい）= estudante" }
      ],
      why: "びょういん é 'hospital/clínica', onde se consulta um médico (いしゃ). Por isso, びょういんへ いきました equivale a いしゃの ところへ いきました (fui ao médico). Cuidado com a pronúncia: びょういん (hospital) tem ょ longo, diferente de びよういん (salão de beleza).",
      opts: [
        "きのう けいかんの ところへ いきました。= Fui até o policial (けいかん = policial → こうばん)",
        "きのう いしゃの ところへ いきました。= Fui até o médico (= びょういん / hospital) ✔",
        "きのう せんせいの ところへ いきました。= Fui até o professor (せんせい = professor → がっこう)",
        "きのう ともだちの ところへ いきました。= Fui até um amigo (ともだち = amigo)"
      ]
    },
    tags: ["びょういん", "いしゃ"]
  },
  {
    id: "pp-036", type: "paraphrase",
    q: "[[ちちは びょうきの ひとを みる しごとを しています。]]",
    options: [
      "ちちは かいしゃいんです。",
      "ちちは けいかんです。",
      "ちちは せんせいです。",
      "ちちは いしゃです。"
    ],
    answer: 3,
    exp: {
      pt: "Meu pai tem um trabalho em que examina pessoas doentes. (= Meu pai é médico.)",
      parts: [
        ["ちち", "meu pai"],
        ["は", "tópico"],
        ["びょうき", "doença"],
        ["の", "de (liga びょうき a ひと → pessoa doente)"],
        ["ひと", "pessoa"],
        ["を", "objeto direto"],
        ["みる", "examinar / atender (pacientes)"],
        ["しごと", "trabalho / profissão"],
        ["を しています", "faz / exerce"]
      ],
      kanji: [
        { k: "父", read: "フ (on) ／ ちち (kun)", mean: "pai", ex: "父（ちち）= meu pai" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "人（ひと）= pessoa" }
      ],
      why: "びょうきの ひとを みる しごと (trabalho de examinar pessoas doentes) descreve a profissão de médico: いしゃ.",
      opts: [
        "ちちは かいしゃいんです。= Meu pai é funcionário de empresa (かいしゃいん = assalariado)",
        "ちちは けいかんです。= Meu pai é policial (けいかん = policial)",
        "ちちは せんせいです。= Meu pai é professor (せんせい = professor)",
        "ちちは いしゃです。= Meu pai é médico (いしゃ = médico) ✔"
      ]
    },
    tags: ["いしゃ", "びょうき"]
  },
  {
    id: "pp-037", type: "paraphrase",
    q: "[[おとうとは こうばんで はたらいています。]]",
    options: [
      "おとうとは けいかんです。",
      "おとうとは いしゃです。",
      "おとうとは がくせいです。",
      "おとうとは せんせいです。"
    ],
    answer: 0,
    exp: {
      pt: "Meu irmão mais novo trabalha em um posto policial. (= Meu irmão mais novo é policial.)",
      parts: [
        ["おとうと", "meu irmão mais novo"],
        ["は", "tópico"],
        ["こうばん", "posto policial / cabine de polícia (kōban)"],
        ["で", "em (local de ação)"],
        ["はたらいています", "trabalha / está trabalhando (forma ています de はたらく)"]
      ],
      kanji: [
        { k: "学", read: "ガク (on) ／ まな(ぶ) (kun)", mean: "estudo", ex: "学生（がくせい）= estudante" },
        { k: "生", read: "セイ (on) ／ い(きる) (kun)", mean: "vida", ex: "先生（せんせい）= professor" }
      ],
      why: "こうばん é o pequeno posto policial típico dos bairros japoneses. Quem trabalha em um こうばん é policial: けいかん.",
      opts: [
        "おとうとは けいかんです。= Meu irmão mais novo é policial (けいかん = policial) ✔",
        "おとうとは いしゃです。= Meu irmão mais novo é médico (trabalha em びょういん)",
        "おとうとは がくせいです。= Meu irmão mais novo é estudante (estuda em がっこう / だいがく)",
        "おとうとは せんせいです。= Meu irmão mais novo é professor (trabalha em がっこう)"
      ]
    },
    tags: ["けいかん", "こうばん"]
  },
  {
    id: "pp-038", type: "paraphrase",
    q: "[[ともだちと きっさてんへ いきました。]]",
    options: [
      "ともだちと ふくを かう みせへ いきました。",
      "ともだちと ほんを かう みせへ いきました。",
      "ともだちと コーヒーを のむ みせへ いきました。",
      "ともだちと パンを かう みせへ いきました。"
    ],
    answer: 2,
    exp: {
      pt: "Fui a uma cafeteria com um amigo. (= Fui a um lugar/loja onde se toma café com um amigo.)",
      parts: [
        ["ともだち", "amigo(a)"],
        ["と", "com (companhia)"],
        ["きっさてん", "cafeteria / casa de chá e café"],
        ["へ", "para (direção)"],
        ["いきました", "fui (passado de いく)"]
      ],
      kanji: [
        { k: "店", read: "テン (on) ／ みせ (kun)", mean: "loja / estabelecimento", ex: "喫茶店（きっさてん）= cafeteria" },
        { k: "飲", read: "イン (on) ／ の(む) (kun)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "きっさてん (喫茶店) é uma cafeteria tradicional japonesa, onde as pessoas vão tomar café ou chá: コーヒーを のむ みせ. Note o kanji 店（てん／みせ） no final da palavra.",
      opts: [
        "ともだちと ふくを かう みせへ いきました。= Loja de comprar roupas (ふく = roupas)",
        "ともだちと ほんを かう みせへ いきました。= Loja de comprar livros (= ほんや / livraria)",
        "ともだちと コーヒーを のむ みせへ いきました。= Lugar de tomar café (= きっさてん / cafeteria) ✔",
        "ともだちと パンを かう みせへ いきました。= Loja de comprar pão (= パンや / padaria)"
      ]
    },
    tags: ["きっさてん"]
  },
  {
    id: "pp-039", type: "paraphrase",
    q: "[[にちようびに せんたくを します。]]",
    options: [
      "にちようびに へやを きれいに します。",
      "にちようびに ふくを あらいます。",
      "にちようびに りょうりを つくります。",
      "にちようびに ものを かいます。"
    ],
    answer: 1,
    exp: {
      pt: "No domingo eu lavo roupa.",
      parts: [
        ["にちようび", "domingo"],
        ["に", "em (dia da semana)"],
        ["せんたく", "lavagem de roupas"],
        ["を します", "faço (verbo する)"]
      ],
      kanji: [
        { k: "日", read: "ニチ (on) ／ ひ (kun)", mean: "dia; sol", ex: "日曜日（にちようび）= domingo" }
      ],
      why: "せんたくを します significa 'lavar roupa' (fazer a lavagem das roupas), o que equivale exatamente a ふくを あらいます (ふく = roupas, あらう = lavar).",
      opts: [
        "にちようびに へやを きれいに します。= Limpo/arrumo o quarto (= そうじを します)",
        "にちようびに ふくを あらいます。= Lavo roupas (= せんたくを します) ✔",
        "にちようびに りょうりを つくります。= Faço comida / cozinho (りょうり = culinária)",
        "にちようびに ものを かいます。= Compro coisas (= かいものを します)"
      ]
    },
    tags: ["せんたく", "あらう"]
  },
  {
    id: "pp-040", type: "paraphrase",
    q: "[[あさ へやを そうじしました。]]",
    options: [
      "あさ へやで やすみました。",
      "あさ へやを でました。",
      "あさ へやで べんきょうしました。",
      "あさ へやを きれいに しました。"
    ],
    answer: 3,
    exp: {
      pt: "De manhã limpei o quarto. (= De manhã deixei o quarto limpo.)",
      parts: [
        ["あさ", "de manhã"],
        ["へや", "quarto"],
        ["を", "objeto direto"],
        ["そうじしました", "limpei (passado de そうじする)"]
      ],
      kanji: [
        { k: "休", read: "キュウ (on) ／ やす(む) (kun)", mean: "descansar", ex: "休む（やすむ）= descansar" },
        { k: "出", read: "シュツ (on) ／ で(る) (kun)", mean: "sair", ex: "出る（でる）= sair" }
      ],
      why: "そうじする significa 'fazer limpeza / limpar'. Limpar o quarto (へやを そうじしました) equivale a deixá-lo limpo: へやを きれいに しました (adjetivo-な + に する = tornar/deixar de tal jeito).",
      opts: [
        "あさ へやで やすみました。= Descansei no quarto (やすむ = descansar)",
        "あさ へやを でました。= Saí do quarto (でる = sair)",
        "あさ へやで べんきょうしました。= Estudei no quarto (べんきょうする = estudar)",
        "あさ へやを きれいに しました。= Deixei o quarto limpo (= そうじしました) ✔"
      ]
    },
    tags: ["そうじ", "きれい"]
  },
  {
    id: "pp-041", type: "paraphrase",
    q: "[[まいあさ こうえんを さんぽします。]]",
    options: [
      "まいあさ こうえんを あるきます。",
      "まいあさ こうえんを はしります。",
      "まいあさ こうえんで やすみます。",
      "まいあさ こうえんで あそびます。"
    ],
    answer: 0,
    exp: {
      pt: "Todas as manhãs passeio pelo parque. (= Todas as manhãs caminho pelo parque.)",
      parts: [
        ["まいあさ", "todas as manhãs"],
        ["こうえん", "parque"],
        ["を", "pelo (partícula de trajeto com verbos de movimento)"],
        ["さんぽします", "passeio / dou uma caminhada (verbo さんぽする)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo(s)", ex: "毎朝（まいあさ）= todas as manhãs" }
      ],
      why: "さんぽする significa 'passear a pé / dar uma caminhada', portanto sua paráfrase direta no N5 é あるく (andar/caminhar). Note também o uso de を com こうえん para indicar o espaço por onde se caminha.",
      opts: [
        "まいあさ こうえんを あるきます。= Todas as manhãs caminho pelo parque (あるく = andar) ✔",
        "まいあさ こうえんを はしります。= Todas as manhãs corro pelo parque (はしる = correr)",
        "まいあさ こうえんで やすみます。= Todas as manhãs descanso no parque (やすむ = descansar)",
        "まいあさ こうえんで あそびます。= Todas as manhãs brinco/me divirto no parque (あそぶ = brincar)"
      ]
    },
    tags: ["さんぽ", "あるく"]
  },
  {
    id: "pp-042", type: "paraphrase",
    q: "[[まいあさ 8じに いえを でます。]]",
    options: [
      "まいあさ 8じに うちへ かえります。",
      "まいあさ 8じに うちへ きます。",
      "まいあさ 8じに うちから でかけます。",
      "まいあさ 8じに うちで あさごはんを たべます。"
    ],
    answer: 2,
    exp: {
      pt: "Todas as manhãs saio de casa às 8 horas.",
      parts: [
        ["まいあさ", "todas as manhãs"],
        ["8じ", "8 horas"],
        ["に", "às (horário específico)"],
        ["いえ", "casa"],
        ["を", "de (ponto de saída com でる)"],
        ["でます", "saio (verbo でる)"]
      ],
      kanji: [
        { k: "八", read: "ハチ (on) ／ や・やっ(つ) (kun)", mean: "oito", ex: "八時（はちじ）= 8 horas" },
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "hora", ex: "時間（じかん）= tempo / hora" },
        { k: "出", read: "シュツ (on) ／ で(る) (kun)", mean: "sair", ex: "出る（でる）= sair" }
      ],
      why: "いえを でます (sair de casa) equivale a うちから でかけます (sair de casa para ir a algum lugar). Observe as partículas: でる usa を para o ponto de partida (いえを でる), enquanto でかける usa から (うちから でかける).",
      opts: [
        "まいあさ 8じに うちへ かえります。= Volto para casa às 8h (かえる = voltar para casa)",
        "まいあさ 8じに うちへ きます。= Venho para casa às 8h (くる = vir)",
        "まいあさ 8じに うちから でかけます。= Saio de casa às 8h (でかける = sair) ✔",
        "まいあさ 8じに うちで あさごはんを たべます。= Tomo café da manhã em casa às 8h"
      ]
    },
    tags: ["いえをでる", "でかける"]
  },
  {
    id: "pp-043", type: "paraphrase",
    q: "[[きのう デパートで かいものを しました。]]",
    options: [
      "きのう デパートで ごはんを たべました。",
      "きのう デパートで ものを かいました。",
      "きのう デパートで はたらきました。",
      "きのう デパートで ともだちに あいました。"
    ],
    answer: 1,
    exp: {
      pt: "Ontem fiz compras na loja de departamentos. (= Ontem comprei coisas na loja de departamentos.)",
      parts: [
        ["きのう", "ontem"],
        ["デパート", "loja de departamentos"],
        ["で", "em (local da ação)"],
        ["かいもの", "compras"],
        ["を しました", "fiz (passado de する)"]
      ],
      kanji: [
        { k: "買", read: "バイ (on) ／ か(う) (kun)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "かいもの (買い物) junta かい (de かう = comprar) + もの (coisa). Por isso, かいものを しました (fiz compras) tem exatamente o mesmo sentido de ものを かいました (comprei coisas).",
      opts: [
        "きのう デパートで ごはんを たべました。= Comi / fiz uma refeição na loja de departamentos",
        "きのう デパートで ものを かいました。= Comprei coisas na loja de departamentos (= かいものを しました) ✔",
        "きのう デパートで はたらきました。= Trabalhei na loja de departamentos (はたらく = trabalhar)",
        "きのう デパートで ともだちに あいました。= Encontrei um amigo na loja de departamentos"
      ]
    },
    tags: ["かいもの", "かう"]
  },
  {
    id: "pp-044", type: "paraphrase",
    q: "[[パーティーに おおぜいの ひとが きました。]]",
    options: [
      "パーティーに ひとが ふたり きました。",
      "パーティーに ひとが あまり きませんでした。",
      "パーティーに だれも きませんでした。",
      "パーティーに ひとが たくさん きました。"
    ],
    answer: 3,
    exp: {
      pt: "Muita gente veio à festa. (= Muitas pessoas vieram à festa.)",
      parts: [
        ["パーティー", "festa"],
        ["に", "para / a (destino com くる)"],
        ["おおぜい", "muita gente (usado só para pessoas)"],
        ["の", "partícula que liga おおぜい a ひと"],
        ["ひと", "pessoa(s)"],
        ["が", "partícula de sujeito"],
        ["きました", "vieram (passado de くる)"]
      ],
      kanji: [
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "人（ひと）= pessoa" },
        { k: "来", read: "ライ (on) ／ く(る) (kun)", mean: "vir", ex: "来る（くる）= vir" }
      ],
      why: "おおぜい significa 'muitas pessoas / uma multidão' (usado exclusivamente para pessoas, nunca para objetos). Portanto, おおぜいの ひとが きました equivale a ひとが たくさん きました (muitas pessoas vieram).",
      opts: [
        "パーティーに ひとが ふたり きました。= Vieram duas pessoas (ふたり = duas pessoas)",
        "パーティーに ひとが あまり きませんでした。= Não vieram muitas pessoas (あまり + negativa = não muito)",
        "パーティーに だれも きませんでした。= Não veio ninguém (だれも + negativa = ninguém)",
        "パーティーに ひとが たくさん きました。= Vieram muitas pessoas (= おおぜいの ひと) ✔"
      ]
    },
    tags: ["おおぜい", "たくさん"]
  },
  {
    id: "pp-045", type: "paraphrase",
    q: "[[きのう かぜで がっこうを やすみました。]]",
    options: [
      "きのう かぜで がっこうへ おそく いきました。",
      "きのう かぜで がっこうから はやく かえりました。",
      "きのう かぜで がっこうで ねました。",
      "きのう かぜで がっこうへ いきませんでした。"
    ],
    answer: 3,
    exp: {
      pt: "Ontem faltei à escola por causa de um resfriado. (= Ontem não fui à escola por causa de um resfriado.)",
      parts: [
        ["きのう", "ontem"],
        ["かぜ", "resfriado / gripe"],
        ["で", "por causa de (motivo)"],
        ["がっこう", "escola"],
        ["を", "partícula usada com やすむ no sentido de faltar"],
        ["やすみました", "faltei (passado de やすむ)"]
      ],
      kanji: [
        { k: "学", read: "ガク (on) ／ まな(ぶ) (kun)", mean: "estudo", ex: "学校（がっこう）= escola" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" },
        { k: "休", read: "キュウ (on) ／ やす(む) (kun)", mean: "descansar; faltar", ex: "休む（やすむ）= descansar / faltar" }
      ],
      why: "やすむ tem dois usos importantes no N5: 'descansar' e 'faltar (à escola/trabalho)' quando usado com を (がっこうを やすむ / かいしゃを やすむ). Logo, がっこうを やすみました significa がっこうへ いきませんでした (não fui à escola).",
      opts: [
        "きのう かぜで がっこうへ おそく いきました。= Fui tarde para a escola (errado: やすむ = não ir)",
        "きのう かぜで がっこうから はやく かえりました。= Voltei cedo da escola (errado: não chegou a ir)",
        "きのう かぜで がっこうで ねました。= Dormi na escola (ねる = dormir)",
        "きのう かぜで がっこうへ いきませんでした。= Não fui à escola (= がっこうを やすみました) ✔"
      ]
    },
    tags: ["やすむ", "がっこう"]
  }
);

window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "or-b-001", type: "orthography",
    q: "まいばん テレビを [[みます]]。",
    options: ["見ます", "貝ます", "目ます", "自ます"], answer: 0,
    exp: {
      pt: "Eu assisto TV todas as noites.",
      parts: [["まいばん（毎晩）", "todas as noites"], ["テレビ", "televisão"], ["を", "partícula de objeto direto"], ["見（み）ます", "ver/assistir — verbo 見る na forma educada ～ます"]],
      kanji: [
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver, olhar", ex: "見（み）せる = mostrar" },
        { k: "目", read: "め (kun) ／ モク (on)", mean: "olho", ex: "目（め）が いたい = o olho dói" }
      ],
      why: "「みます」 é o verbo 見る (ver/assistir) na forma ～ます. O kanji 見 é formado por 目 (olho) em cima e 儿 (pernas) embaixo — 'um olho que anda e observa'. Os distratores são kanji visualmente parecidos (貝, 目, 自), mas nenhum deles se escreve com okurigana ます para significar 'ver'.",
      opts: ["見ます = vejo/assisto (見る) ✔", "貝ます — 貝（かい）= concha; não é verbo. Parece com 見, mas tem dois tracinhos (ハ) embaixo em vez das pernas curvas (儿)", "目ます — 目（め）= olho é substantivo; o verbo 'ver' é 見る", "自ます — 自（ジ）= 'si mesmo' (自分 じぶん); não existe como verbo"]
    },
    tags: ["見る"]
  },
  {
    id: "or-b-002", type: "orthography",
    q: "デパートで くつを [[かいました]]。",
    options: ["貝いました", "買いました", "員いました", "置いました"], answer: 1,
    exp: {
      pt: "Comprei sapatos na loja de departamentos.",
      parts: [["デパート", "loja de departamentos"], ["で", "partícula de local da ação"], ["くつ（靴）", "sapatos"], ["を", "partícula de objeto direto"], ["買（か）いました", "comprei — passado educado de 買う"]],
      kanji: [
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買（か）い物（もの）= compras" },
        { k: "貝", read: "かい (kun)", mean: "concha (antigamente usada como dinheiro)", ex: "貝（かい）= concha" }
      ],
      why: "「かいました」 = 買いました (comprei). O kanji 買 tem 罒 (rede) em cima de 貝 (concha = dinheiro antigo): 'pegar com a rede algo em troca de dinheiro' → comprar. Cuidado: só 貝 sozinho é 'concha', não 'comprar'.",
      opts: ["貝いました — 貝（かい）= concha; falta a parte de cima 罒", "買いました = comprei (買う) ✔", "員いました — 員（イン）= membro/funcionário (会社員 かいしゃいん); não é verbo", "置いました — 置（お）く = colocar; além disso a okurigana seria 置きました"]
    },
    tags: ["買う"]
  },
  {
    id: "or-b-003", type: "orthography",
    q: "ははに てがみを [[かきます]]。",
    options: ["事きます", "昼きます", "書きます", "害きます"], answer: 2,
    exp: {
      pt: "Vou escrever uma carta para a minha mãe.",
      parts: [["はは（母）", "(minha) mãe"], ["に", "partícula de destinatário (para)"], ["てがみ（手紙）", "carta"], ["を", "partícula de objeto direto"], ["書（か）きます", "escrevo/vou escrever — 書く na forma ～ます"]],
      kanji: [
        { k: "書", read: "か(く) (kun) ／ ショ (on)", mean: "escrever", ex: "図書館（としょかん）= biblioteca" },
        { k: "昼", read: "ひる (kun) ／ チュウ (on)", mean: "meio-dia, dia", ex: "昼（ひる）ごはん = almoço" }
      ],
      why: "「かきます」 = 書きます (escrever). O kanji 書 tem um pincel (聿) em cima e 日 embaixo. 昼 e 事 são parecidos na forma (traços horizontais empilhados), mas têm outro significado e outra leitura.",
      opts: ["事きます — 事（こと）= coisa, assunto (仕事 しごと = trabalho); não é verbo", "昼きます — 昼（ひる）= meio-dia; é substantivo, não verbo", "書きます = escrevo (書く) ✔", "害きます — 害（ガイ）= dano; não existe esse verbo"]
    },
    tags: ["書く"]
  },
  {
    id: "or-b-004", type: "orthography",
    q: "ねる まえに ほんを [[よみます]]。",
    options: ["続みます", "語みます", "話みます", "読みます"], answer: 3,
    exp: {
      pt: "Eu leio um livro antes de dormir.",
      parts: [["ねる（寝る）", "dormir (forma de dicionário)"], ["まえに（前に）", "antes de ~"], ["ほん（本）", "livro"], ["を", "partícula de objeto direto"], ["読（よ）みます", "leio — 読む na forma ～ます"]],
      kanji: [
        { k: "読", read: "よ(む) (kun) ／ ドク (on)", mean: "ler", ex: "読（よ）み方（かた）= modo de ler, leitura" },
        { k: "語", read: "ゴ (on)", mean: "palavra, língua", ex: "日本語（にほんご）= língua japonesa" }
      ],
      why: "「よみます」 = 読みます (ler). O kanji 読 combina o radical 言 (palavras) à esquerda com 売 (vender) à direita. 語 e 話 também têm 言 à esquerda (mas outro lado direito), enquanto 続 tem o mesmo lado direito 売, porém com o radical de fio 糸 à esquerda.",
      opts: ["続みます — 続（つづ）く = continuar; tem o radical de fio 糸, não 言", "語みます — 語（ゴ）= língua/palavra (日本語); não é 'ler'", "話みます — 話（はな）す = falar; a okurigana seria 話します", "読みます = leio (読む) ✔"]
    },
    tags: ["読む"]
  },
  {
    id: "or-b-005", type: "orthography",
    q: "もう すこし ゆっくり [[はなして]] ください。",
    options: ["話して", "活して", "語して", "誌して"], answer: 0,
    exp: {
      pt: "Por favor, fale um pouco mais devagar.",
      parts: [["もう すこし（少し）", "um pouco mais"], ["ゆっくり", "devagar, com calma"], ["話（はな）して", "forma ～て de 話す (falar)"], ["ください", "por favor (pedido: ～て ください)"]],
      kanji: [
        { k: "話", read: "はな(す)・はなし (kun) ／ ワ (on)", mean: "falar; conversa", ex: "電話（でんわ）= telefone" }
      ],
      why: "「はなして」 é a forma ～て de 話す (falar), usada em 「～て ください」 (pedido). 話 = 言 (palavras) + 舌 (língua). O distrator 活 tem o mesmo lado direito 舌, mas com o radical de água 氵.",
      opts: ["話して = fale (話す) ✔", "活して — 活（カツ）= atividade/vida; tem 氵 (água) em vez de 言", "語して — 語（ゴ）= língua, palavra; 'falar' é 話す", "誌して — 誌（シ）aparece em 雑誌（ざっし）= revista; não é verbo"]
    },
    tags: ["話す"]
  },
  {
    id: "or-b-006", type: "orthography",
    q: "まいあさ ラジオで ニュースを [[ききます]]。",
    options: ["問きます", "聞きます", "間きます", "開きます"], answer: 1,
    exp: {
      pt: "Todas as manhãs eu ouço as notícias pelo rádio.",
      parts: [["まいあさ（毎朝）", "todas as manhãs"], ["ラジオ", "rádio"], ["で", "partícula de meio (pelo/no)"], ["ニュース", "notícias"], ["を", "partícula de objeto direto"], ["聞（き）きます", "ouço — 聞く na forma ～ます"]],
      kanji: [
        { k: "聞", read: "き(く) (kun) ／ ブン・モン (on)", mean: "ouvir; perguntar", ex: "新聞（しんぶん）= jornal" },
        { k: "間", read: "あいだ・ま (kun) ／ カン (on)", mean: "intervalo, entre", ex: "時間（じかん）= tempo, horas" },
        { k: "開", read: "あ(く)・ひら(く) (kun) ／ カイ (on)", mean: "abrir", ex: "ドアが 開（あ）く = a porta abre" }
      ],
      why: "「ききます」 = 聞きます (ouvir). Todos os quatro kanji usam o 'portão' 門. O certo tem 耳 (orelha) dentro do portão: 聞 = ouvir. Com 口 (boca) é 問 (pergunta), com 日 (sol) é 間 (intervalo), e com 开 é 開 (abrir).",
      opts: ["問きます — 問（モン）= pergunta (問題 もんだい); tem 口, não 耳", "聞きます = ouço (聞く) ✔ — 門 + 耳 (orelha)", "間きます — 間（あいだ／カン）= intervalo (時間); tem 日 dentro", "開きます — se lê あきます／ひらきます (abrir), não ききます"]
    },
    tags: ["聞く"]
  },
  {
    id: "or-b-007", type: "orthography",
    q: "せんせいに 「おはよう ございます」と [[いいました]]。",
    options: ["計いました", "記いました", "言いました", "信いました"], answer: 2,
    exp: {
      pt: "Eu disse \"bom dia\" ao professor.",
      parts: [["せんせい（先生）", "professor(a)"], ["に", "partícula de destinatário (a, para)"], ["「おはよう ございます」", "\"bom dia\" (formal)"], ["と", "partícula de citação"], ["言（い）いました", "disse — passado educado de 言う"]],
      kanji: [
        { k: "言", read: "い(う)・こと (kun) ／ ゲン・ゴン (on)", mean: "dizer, palavra", ex: "言葉（ことば）= palavra" },
        { k: "計", read: "ケイ (on)", mean: "medir, calcular", ex: "時計（とけい）= relógio" }
      ],
      why: "「いいました」 = 言いました (disse). O verbo 言う é escrito com o kanji 言 sozinho + okurigana いました. Os distratores incluem 言 como componente (計 e 記 com 言 à esquerda; 信 com 亻 + 言 à direita), por isso parecem certos, mas não são o verbo 'dizer'. A estrutura 「～と 言う」 = dizer \"~\".",
      opts: ["計いました — 計（ケイ）= medir (時計 とけい); não é 'dizer'", "記いました — 記（キ）= registrar/anotar; não existe esse verbo", "言いました = disse (言う) ✔", "信いました — 信（シン）= acreditar/confiar; não é 'dizer'"]
    },
    tags: ["言う"]
  },
  {
    id: "or-b-008", type: "orthography",
    q: "あの [[おんなのこ]]は わたしの いもうとです。",
    options: ["好の子", "安の子", "如の子", "女の子"], answer: 3,
    exp: {
      pt: "Aquela menina é a minha irmã mais nova.",
      parts: [["あの", "aquele/aquela (longe de ambos)"], ["女（おんな）の子（こ）", "menina"], ["は", "partícula de tópico"], ["わたし（私）の", "meu/minha"], ["いもうと（妹）", "irmã mais nova (a própria)"], ["です", "é (cópula educada)"]],
      kanji: [
        { k: "女", read: "おんな (kun) ／ ジョ (on)", mean: "mulher, feminino", ex: "女（おんな）の人（ひと）= mulher" },
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança, filho", ex: "子（こ）ども = criança" },
        { k: "安", read: "やす(い) (kun) ／ アン (on)", mean: "barato; tranquilo", ex: "安（やす）い = barato" }
      ],
      why: "「おんなのこ」 = 女の子 (menina): 女 (mulher) + の + 子 (criança). Os distratores contêm o componente 女 dentro de outro kanji (好, 安, 如), mas nenhum deles se lê おんな.",
      opts: ["好の子 — 好（す）き = gostar; 好 = 女 + 子, mas não se lê おんな", "安の子 — 安（やす）い = barato; 安 tem 宀 (telhado) sobre 女", "如の子 — 如（ジョ）não é N5 e não se lê おんな", "女の子 = menina ✔"]
    },
    tags: ["女の子"]
  },
  {
    id: "or-b-009", type: "orthography",
    q: "きのうの よるは [[なに]]を しましたか。",
    options: ["何", "河", "可", "伺"], answer: 0,
    exp: {
      pt: "O que você fez ontem à noite?",
      parts: [["きのう（昨日）の", "de ontem"], ["よる（夜）", "noite"], ["は", "partícula de tópico"], ["何（なに）", "o quê"], ["を", "partícula de objeto direto"], ["しましたか", "fez? — passado educado de する + か (pergunta)"]],
      kanji: [
        { k: "何", read: "なに・なん (kun) ／ カ (on)", mean: "o quê, qual", ex: "何時（なんじ）= que horas" }
      ],
      why: "「なに」 = 何 (o quê). 何 = 亻 (pessoa) + 可. Antes de を, se lê なに; antes de sons como じ, ですか, ばん etc. vira なん (何時 なんじ, 何ですか なんですか). Os distratores compartilham a parte 可.",
      opts: ["何 = o quê (なに) ✔", "河 — 河（かわ）= rio grande; tem 氵 (água) no lugar de 亻", "可 — 可（カ）= possível; é só a parte direita de 何", "伺 — 伺（うかが）う = visitar/perguntar (humilde); não é N5"]
    },
    tags: ["何"]
  },
  {
    id: "or-b-010", type: "orthography",
    q: "かぜを ひいて、がっこうを [[やすみました]]。",
    options: ["体みました", "休みました", "木みました", "付みました"], answer: 1,
    exp: {
      pt: "Peguei um resfriado e faltei à escola.",
      parts: [["かぜ（風邪）を ひいて", "peguei um resfriado e... (～て liga as frases: causa)"], ["がっこう（学校）", "escola"], ["を", "partícula de objeto (o lugar do qual se falta)"], ["休（やす）みました", "faltei/descansei — passado educado de 休む"]],
      kanji: [
        { k: "休", read: "やす(む) (kun) ／ キュウ (on)", mean: "descansar, faltar, folga", ex: "休（やす）み = férias, folga" },
        { k: "体", read: "からだ (kun) ／ タイ (on)", mean: "corpo", ex: "体（からだ）= corpo" }
      ],
      why: "「やすみました」 = 休みました. 休 = 亻 (pessoa) + 木 (árvore): uma pessoa encostada na árvore, descansando. O erro clássico é 体 (corpo), que tem um traço a mais embaixo (本). 「学校を 休む」 = faltar à escola.",
      opts: ["体みました — 体（からだ）= corpo; tem um traço horizontal a mais (亻+本)", "休みました = faltei/descansei (休む) ✔", "木みました — 木（き）= árvore; falta o 亻", "付みました — 付（つ）ける = colar/anexar; não se lê やす"]
    },
    tags: ["休む"]
  },
  {
    id: "or-b-011", type: "orthography",
    q: "へやに [[はいる]] まえに、くつを ぬいで ください。",
    options: ["人る", "八る", "入る", "込る"], answer: 2,
    exp: {
      pt: "Por favor, tire os sapatos antes de entrar no quarto.",
      parts: [["へや（部屋）", "quarto, sala"], ["に", "partícula de destino (em, para dentro de)"], ["入（はい）る", "entrar (forma de dicionário)"], ["まえに（前に）", "antes de ~ (verbo no dicionário + まえに)"], ["くつ（靴）を", "os sapatos (objeto)"], ["ぬいで ください", "por favor, tire — ～て de 脱ぐ + ください"]],
      kanji: [
        { k: "入", read: "はい(る)・い(れる) (kun) ／ ニュウ (on)", mean: "entrar; colocar dentro", ex: "入口（いりぐち）= entrada" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "一人（ひとり）= uma pessoa, sozinho" }
      ],
      why: "「はいる」 = 入る (entrar). 入 e 人 são espelhados: em 入 o traço da direita fica por cima; em 人 é o traço da esquerda que fica por cima. 「～に 入る」 = entrar em ~.",
      opts: ["人る — 人（ひと）= pessoa; é o 'espelho' de 入", "八る — 八（はち）= oito; os traços não se tocam", "入る = entrar ✔", "込る — 込（こ）む = ficar lotado; não se lê はい"]
    },
    tags: ["入る"]
  },
  {
    id: "or-b-012", type: "orthography",
    q: "[[ちち]]は ぎんこうで はたらいて います。",
    options: ["交", "文", "公", "父"], answer: 3,
    exp: {
      pt: "Meu pai trabalha num banco.",
      parts: [["父（ちち）", "(meu) pai — ao falar do próprio pai para outras pessoas"], ["は", "partícula de tópico"], ["ぎんこう（銀行）", "banco"], ["で", "partícula de local da ação"], ["はたらいて います", "trabalha (estado atual) — ～て います de 働く"]],
      kanji: [
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai", ex: "お父（とう）さん = pai (de outra pessoa, ou ao chamar)" },
        { k: "文", read: "ブン (on)", mean: "frase, texto", ex: "作文（さくぶん）= redação" }
      ],
      why: "「ちち」 = 父 (pai). Leitura especial: お父さん = おとうさん. Os distratores 交, 文 e 公 têm traços cruzados parecidos com 父 (dois pontos em cima + um X embaixo), mas são outros kanji.",
      opts: ["交 — 交（コウ）= cruzar (交番 こうばん = posto policial); tem 亠 em cima", "文 — 文（ブン）= frase/texto; tem 亠 em cima", "公 — 公（コウ）= público (公園 こうえん); tem ム embaixo", "父 = pai ✔"]
    },
    tags: ["父"]
  }
);
window.N5BANK.push(
  {
    id: "or-b-013", type: "orthography",
    q: "この かさは [[せんえん]]でした。",
    options: ["千円", "干円", "千内", "午円"], answer: 0,
    exp: {
      pt: "Este guarda-chuva custou mil ienes.",
      parts: [["この", "este/esta (perto de quem fala)"], ["かさ（傘）", "guarda-chuva"], ["は", "partícula de tópico"], ["千円（せんえん）", "mil ienes"], ["でした", "era/foi — passado de です"]],
      kanji: [
        { k: "千", read: "セン (on) ／ ち (kun)", mean: "mil", ex: "三千（さんぜん）= três mil (rendaku: せん → ぜん)" },
        { k: "円", read: "エン (on) ／ まる(い) (kun)", mean: "iene; círculo", ex: "百円（ひゃくえん）= cem ienes" }
      ],
      why: "「せんえん」 = 千円 (mil ienes). 千 tem um traço inclinado em cima (ノ) + 十. 干 tem um traço reto em cima, e 午 (ゴ, de 午後) tem a forma 𠂉 + 十. 円 é o 'iene' — não confundir com 内 (dentro), que tem 人 dentro da moldura.",
      opts: ["千円 = mil ienes ✔", "干円 — 干（ほ）す = secar ao sol; o traço de cima é reto, não inclinado", "千内 — 内（うち／ナイ）= dentro; não é 'iene'", "午円 — 午（ゴ）= meio-dia (午前・午後); não se lê せん"]
    },
    tags: ["千円"]
  },
  {
    id: "or-b-014", type: "orthography",
    q: "きのう、えきで ともだちに [[あいました]]。",
    options: ["今いました", "会いました", "金いました", "全いました"], answer: 1,
    exp: {
      pt: "Ontem encontrei um amigo na estação.",
      parts: [["きのう（昨日）", "ontem"], ["えき（駅）", "estação"], ["で", "partícula de local onde algo acontece"], ["ともだち（友だち）", "amigo(a)"], ["に", "partícula da pessoa encontrada (～に 会う)"], ["会（あ）いました", "encontrei — passado educado de 会う"]],
      kanji: [
        { k: "会", read: "あ(う) (kun) ／ カイ (on)", mean: "encontrar(-se), reunião", ex: "会社（かいしゃ）= empresa" },
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今日（きょう）= hoje (leitura especial)" }
      ],
      why: "「あいました」 = 会いました (encontrei). Os quatro kanji começam com o 'telhado' 人 em cima (𠆢). 会 tem 云 embaixo. Lembre: encontra-se uma pessoa com 「人に 会う」 (partícula に).",
      opts: ["今いました — 今（いま）= agora; não é verbo", "会いました = encontrei (会う) ✔", "金いました — 金（かね／キン）= dinheiro, ouro; não é verbo", "全いました — 全（ゼン）= tudo (全部 ぜんぶ); não é verbo"]
    },
    tags: ["会う"]
  },
  {
    id: "or-b-015", type: "orthography",
    q: "ひるごはんに パンを [[たべました]]。",
    options: ["良べました", "養べました", "食べました", "飯べました"], answer: 2,
    exp: {
      pt: "Comi pão no almoço.",
      parts: [["ひるごはん（昼ご飯）", "almoço"], ["に", "partícula: 'como/no' (para a refeição)"], ["パン", "pão"], ["を", "partícula de objeto direto"], ["食（た）べました", "comi — passado educado de 食べる"]],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer, comida", ex: "食堂（しょくどう）= refeitório" },
        { k: "飯", read: "めし (kun) ／ ハン (on)", mean: "arroz cozido, refeição", ex: "ご飯（ごはん）= arroz, refeição" }
      ],
      why: "「たべました」 = 食べました. O kanji 食 tem 𠆢 (telhado) em cima de 良. Repare na okurigana: 食べる escreve べる em hiragana. Os distratores ou são só uma parte de 食 (良) ou contêm 食 como componente (養, 飯), mas não se leem た.",
      opts: ["良べました — 良（よ）い = bom; falta o 𠆢 de cima", "養べました — 養（ヨウ）= nutrir; não é N5 nem se lê た", "食べました = comi (食べる) ✔", "飯べました — 飯（ハン）= arroz/refeição (ご飯); é substantivo"]
    },
    tags: ["食べる"]
  },
  {
    id: "or-b-016", type: "orthography",
    q: "あさは いつも ぎゅうにゅうを [[のみます]]。",
    options: ["欲みます", "歌みます", "次みます", "飲みます"], answer: 3,
    exp: {
      pt: "De manhã eu sempre bebo leite.",
      parts: [["あさ（朝）", "manhã"], ["は", "partícula de tópico"], ["いつも", "sempre"], ["ぎゅうにゅう（牛乳）", "leite"], ["を", "partícula de objeto direto"], ["飲（の）みます", "bebo — 飲む na forma ～ます"]],
      kanji: [
        { k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber", ex: "飲（の）み物（もの）= bebida" },
        { k: "歌", read: "うた (kun) ／ カ (on)", mean: "canção", ex: "歌（うた）を 歌（うた）う = cantar uma música" }
      ],
      why: "「のみます」 = 飲みます (beber). 飲 = 食 (comida, como radical 飠) + 欠 (boca aberta). Todos os distratores têm o 欠 à direita, mas só 飲 tem o radical de comida 飠 à esquerda.",
      opts: ["欲みます — 欲（ほ）しい = querer; não se lê の", "歌みます — 歌（うた）う = cantar; a okurigana seria 歌います", "次みます — 次（つぎ）= próximo; não é verbo", "飲みます = bebo (飲む) ✔"]
    },
    tags: ["飲む"]
  },
  {
    id: "or-b-017", type: "orthography",
    q: "この とけいは とても [[たかい]]です。",
    options: ["高い", "安い", "古い", "青い"], answer: 0,
    exp: {
      pt: "Este relógio é muito caro.",
      parts: [["この", "este"], ["とけい（時計）", "relógio"], ["は", "partícula de tópico"], ["とても", "muito"], ["高（たか）い", "caro; alto (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "高", read: "たか(い) (kun) ／ コウ (on)", mean: "alto, caro", ex: "高校（こうこう）= ensino médio" }
      ],
      why: "「たかい」 = 高い, que significa 'caro' (preço) ou 'alto' (altura). O kanji 高 lembra uma torre alta. As outras opções são adjetivos-い do N5, mas com leituras diferentes.",
      opts: ["高い = caro, alto (たかい) ✔", "安い = barato (やすい) — é o oposto", "古い = velho, antigo (ふるい)", "青い = azul (あおい)"]
    },
    tags: ["高い"]
  },
  {
    id: "or-b-018", type: "orthography",
    q: "この みせは やさいが [[やすい]]です。",
    options: ["案い", "安い", "女い", "宇い"], answer: 1,
    exp: {
      pt: "Nesta loja as verduras são baratas.",
      parts: [["この", "esta"], ["みせ（店）", "loja"], ["は", "partícula de tópico (quanto a esta loja...)"], ["やさい（野菜）", "verduras, legumes"], ["が", "partícula de sujeito"], ["安（やす）い", "barato (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "安", read: "やす(い) (kun) ／ アン (on)", mean: "barato; tranquilo", ex: "安心（あんしん）= alívio" }
      ],
      why: "「やすい」 = 安い (barato). 安 = 宀 (telhado) + 女 (mulher): 'mulher em casa = tranquilidade'. 「AはBが 安い」 = Em A, B é barato. Cuidado com 案, que tem 木 embaixo.",
      opts: ["案い — 案（アン）= plano, ideia; tem 木 embaixo de 安", "安い = barato (やすい) ✔", "女い — 女（おんな）= mulher; falta o telhado 宀", "宇い — 宇（ウ）= espaço/universo; não é adjetivo"]
    },
    tags: ["安い"]
  },
  {
    id: "or-b-019", type: "orthography",
    q: "わたしの じてんしゃは [[ふるい]]です。",
    options: ["吉い", "舌い", "古い", "右い"], answer: 2,
    exp: {
      pt: "A minha bicicleta é velha.",
      parts: [["わたし（私）の", "meu/minha"], ["じてんしゃ（自転車）", "bicicleta"], ["は", "partícula de tópico"], ["古（ふる）い", "velho, antigo (para coisas)"], ["です", "forma educada"]],
      kanji: [
        { k: "古", read: "ふる(い) (kun) ／ コ (on)", mean: "velho, antigo", ex: "古（ふる）い 本（ほん）= livro velho" },
        { k: "右", read: "みぎ (kun) ／ ウ・ユウ (on)", mean: "direita", ex: "右手（みぎて）= mão direita" }
      ],
      why: "「ふるい」 = 古い (velho, para objetos — para pessoas idosas não se usa 古い). 古 = 十 + 口. Os distratores também combinam traços com 口: 吉 (士 + 口), 舌 (千 + 口) e 右 (ナ + 口).",
      opts: ["吉い — 吉（キチ）= sorte; tem 士 em cima, não 十", "舌い — 舌（した）= língua (órgão); tem 千 em cima", "古い = velho, antigo (ふるい) ✔", "右い — 右（みぎ）= direita; é substantivo"]
    },
    tags: ["古い"]
  },
  {
    id: "or-b-020", type: "orthography",
    q: "[[あたらしい]] ぼうしを かいました。",
    options: ["親しい", "新い", "新らしい", "新しい"], answer: 3,
    exp: {
      pt: "Comprei um chapéu novo.",
      parts: [["新（あたら）しい", "novo (adjetivo-い)"], ["ぼうし（帽子）", "chapéu, boné"], ["を", "partícula de objeto direto"], ["かいました（買いました）", "comprei"]],
      kanji: [
        { k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新聞（しんぶん）= jornal" }
      ],
      why: "「あたらしい」 = 新しい. A questão é de okurigana: o kanji 新 cobre só あたら, e a parte しい fica em hiragana → 新しい. 新い lê-se errado (falta し), e 新らしい repete o ら. 親しい é outro kanji (親 = pais).",
      opts: ["親しい — se lê したしい (íntimo); 親（おや）= pais. Parece com 新 mas tem 見 à direita", "新い — okurigana incompleta (falta し)", "新らしい — okurigana errada: o ら já está dentro do kanji", "新しい = novo (あたらしい) ✔"]
    },
    tags: ["新しい"]
  },
  {
    id: "or-b-021", type: "orthography",
    q: "あにには [[こども]]が ふたり います。",
    options: ["子ども", "字ども", "予ども", "了ども"], answer: 0,
    exp: {
      pt: "Meu irmão mais velho tem dois filhos.",
      parts: [["あに（兄）", "(meu) irmão mais velho"], ["には", "に (possuidor/lugar) + は (tópico): 'quanto ao meu irmão...'"], ["子（こ）ども", "criança, filho(s)"], ["が", "partícula de sujeito"], ["ふたり（二人）", "duas pessoas (leitura especial)"], ["います", "há/existe (seres vivos)"]],
      kanji: [
        { k: "子", read: "こ (kun) ／ シ・ス (on)", mean: "criança, filho", ex: "女（おんな）の子（こ）= menina" },
        { k: "字", read: "ジ (on)", mean: "letra, caractere", ex: "漢字（かんじ）= kanji" }
      ],
      why: "「こども」 = 子ども (também escrito 子供). 子 é o desenho de um bebê com os braços abertos. 字 tem um telhado 宀 sobre 子; 了 é igual a 子 sem o traço horizontal (os 'braços'); 予 tem a parte de cima diferente (マ).",
      opts: ["子ども = criança, filho(s) ✔", "字ども — 字（ジ）= letra (漢字); tem 宀 em cima", "予ども — 予（ヨ）= antecipar (予定 よてい = plano); não se lê こ", "了ども — 了（リョウ）= concluir; falta o traço horizontal de 子"]
    },
    tags: ["子ども"]
  },
  {
    id: "or-b-022", type: "orthography",
    q: "もっと [[ちいさい]] かばんは ありますか。",
    options: ["少さい", "小さい", "小い", "水さい"], answer: 1,
    exp: {
      pt: "Tem uma bolsa menor?",
      parts: [["もっと", "mais (comparação)"], ["小（ちい）さい", "pequeno (adjetivo-い)"], ["かばん（鞄）", "bolsa, mala"], ["は", "partícula de tópico (contraste)"], ["ありますか", "há/tem? (objetos) + か"]],
      kanji: [
        { k: "小", read: "ちい(さい)・こ・お (kun) ／ ショウ (on)", mean: "pequeno", ex: "小学校（しょうがっこう）= escola primária" },
        { k: "少", read: "すく(ない)・すこ(し) (kun) ／ ショウ (on)", mean: "pouco", ex: "少（すこ）し = um pouco" }
      ],
      why: "「ちいさい」 = 小さい. O kanji 小 cobre ちい, e さい fica em hiragana. Não confunda 小 (pequeno, tamanho) com 少 (pouco, quantidade), que tem um traço inclinado a mais embaixo. 小い está com a okurigana incompleta.",
      opts: ["少さい — 少 = pouco (少ない すくない); tem um traço a mais", "小さい = pequeno (ちいさい) ✔", "小い — okurigana errada: falta さ (o correto é 小さい)", "水さい — 水（みず）= água; não é adjetivo"]
    },
    tags: ["小さい"]
  },
  {
    id: "or-b-023", type: "orthography",
    q: "いもうとは かみが [[ながい]]です。",
    options: ["長かい", "帳い", "長い", "張い"], answer: 2,
    exp: {
      pt: "Minha irmã mais nova tem cabelo comprido.",
      parts: [["いもうと（妹）", "(minha) irmã mais nova"], ["は", "partícula de tópico"], ["かみ（髪）", "cabelo"], ["が", "partícula de sujeito"], ["長（なが）い", "comprido, longo (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "長", read: "なが(い) (kun) ／ チョウ (on)", mean: "longo, comprido; chefe", ex: "社長（しゃちょう）= presidente de empresa" }
      ],
      why: "「ながい」 = 長い. O kanji 長 cobre なが, e só い fica em hiragana. A estrutura 「AはBが＋adjetivo」 descreve uma característica: 'A irmã, o cabelo é comprido'. 帳 e 張 contêm 長, mas têm um radical à esquerda.",
      opts: ["長かい — okurigana errada: か a mais (o certo é 長い)", "帳い — 帳（チョウ）= caderno (手帳 てちょう); tem 巾 à esquerda", "長い = comprido (ながい) ✔", "張い — 張（は）る = esticar; tem 弓 à esquerda"]
    },
    tags: ["長い"]
  },
  {
    id: "or-b-024", type: "orthography",
    q: "たなかさんは [[しろい]] シャツを きて います。",
    options: ["百い", "自い", "日い", "白い"], answer: 3,
    exp: {
      pt: "O(A) Tanaka está vestindo uma camisa branca.",
      parts: [["たなかさん", "Sr./Sra. Tanaka"], ["は", "partícula de tópico"], ["白（しろ）い", "branco (adjetivo-い)"], ["シャツ", "camisa"], ["を", "partícula de objeto direto"], ["きて います（着ています）", "está vestindo/usando (～て います = estado)"]],
      kanji: [
        { k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "白（しろ）= a cor branca" },
        { k: "百", read: "ヒャク (on)", mean: "cem", ex: "三百（さんびゃく）= trezentos" }
      ],
      why: "「しろい」 = 白い (branco). 白 = 日 com um tracinho (ノ) em cima. 百 (cem) é 白 com mais um traço horizontal em cima (一 + 白). 自 tem dois traços horizontais dentro (白 tem só um), e 日 não tem o tracinho de cima.",
      opts: ["百い — 百（ひゃく）= cem; tem 一 sobre 白", "自い — 自（ジ）= si mesmo (自分); tem dois traços horizontais dentro (白 tem só um)", "日い — 日（ひ）= dia, sol; falta o traço ノ de cima", "白い = branco (しろい) ✔"]
    },
    tags: ["白い"]
  }
);
window.N5BANK.push(
  {
    id: "or-b-025", type: "orthography",
    q: "この まちは こうえんが [[おおい]]です。",
    options: ["多い", "名い", "夕い", "外い"], answer: 0,
    exp: {
      pt: "Esta cidade tem muitos parques.",
      parts: [["この", "esta"], ["まち（町）", "cidade, bairro"], ["は", "partícula de tópico"], ["こうえん（公園）", "parque"], ["が", "partícula de sujeito"], ["多（おお）い", "muitos, numeroso (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "多", read: "おお(い) (kun) ／ タ (on)", mean: "muito, numeroso", ex: "人（ひと）が 多（おお）い = há muita gente" },
        { k: "夕", read: "ゆう (kun) ／ セキ (on)", mean: "entardecer", ex: "夕方（ゆうがた）= fim de tarde" }
      ],
      why: "「おおい」 = 多い (muitos). 多 é formado por dois 夕 empilhados — 'muitas tardes' = muito. Cuidado: 「おおきい」 (grande) é 大きい; 「おおい」 (muitos) é 多い. Os distratores também usam o componente 夕.",
      opts: ["多い = muitos (おおい) ✔", "名い — 名（な）= nome (名前 なまえ); 夕 + 口", "夕い — 夕（ゆう）= entardecer; só metade de 多", "外い — 外（そと）= fora; 夕 + 卜"]
    },
    tags: ["多い"]
  },
  {
    id: "or-b-026", type: "orthography",
    q: "ことしの なつは あめが [[すくない]]です。",
    options: ["小ない", "少ない", "少い", "歩ない"], answer: 1,
    exp: {
      pt: "Neste verão chove pouco.",
      parts: [["ことし（今年）の", "deste ano"], ["なつ（夏）", "verão"], ["は", "partícula de tópico"], ["あめ（雨）", "chuva"], ["が", "partícula de sujeito"], ["少（すく）ない", "pouco, escasso (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "少", read: "すく(ない)・すこ(し) (kun) ／ ショウ (on)", mean: "pouco", ex: "少（すこ）し = um pouco" }
      ],
      why: "「すくない」 = 少ない (pouco). O kanji 少 cobre すく, e ない fica em hiragana. É o oposto de 多い. Não confunda com 小 (pequeno), que não tem o traço inclinado de baixo. 少い (sem な) é okurigana errada.",
      opts: ["小ない — 小 = pequeno (小さい); falta o traço inclinado embaixo", "少ない = pouco (すくない) ✔", "少い — okurigana errada: falta な (o certo é 少ない)", "歩ない — 歩（ある）く = andar; tem 止 em cima de 少"]
    },
    tags: ["少ない"]
  },
  {
    id: "or-b-027", type: "orthography",
    q: "[[こんげつ]]は しごとが いそがしいです。",
    options: ["令月", "会月", "今月", "今用"], answer: 2,
    exp: {
      pt: "Este mês estou ocupado(a) com o trabalho.",
      parts: [["今月（こんげつ）", "este mês"], ["は", "partícula de tópico"], ["しごと（仕事）", "trabalho"], ["が", "partícula de sujeito"], ["いそがしい（忙しい）", "ocupado, atarefado (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora, este (atual)", ex: "今週（こんしゅう）= esta semana" },
        { k: "月", read: "つき (kun) ／ ゲツ・ガツ (on)", mean: "lua, mês", ex: "一月（いちがつ）= janeiro" }
      ],
      why: "「こんげつ」 = 今月. 今 (コン) = este/atual + 月 (ゲツ) = mês. Série importante: 先月（せんげつ）mês passado, 今月（こんげつ）este mês, 来月（らいげつ）mês que vem. 令 e 会 se parecem com 今; 用 se parece com 月.",
      opts: ["令月 — 令（レイ）= ordem; parece com 今, mas tem 卩 embaixo", "会月 — 会（カイ）= encontrar (会社); não se lê こん", "今月 = este mês (こんげつ) ✔", "今用 — 用（ヨウ）= uso, assunto; parece com 月 mas tem um traço vertical no meio"]
    },
    tags: ["今月"]
  },
  {
    id: "or-b-028", type: "orthography",
    q: "[[らいしゅう]]の きんようびに テストが あります。",
    options: ["未週", "来過", "末週", "来週"], answer: 3,
    exp: {
      pt: "Tem prova na sexta-feira da semana que vem.",
      parts: [["来週（らいしゅう）の", "da semana que vem"], ["きんようび（金曜日）", "sexta-feira"], ["に", "partícula de tempo (em/na)"], ["テスト", "prova, teste"], ["が", "partícula de sujeito"], ["あります", "há/haverá (acontecimento)"]],
      kanji: [
        { k: "来", read: "く(る) (kun) ／ ライ (on)", mean: "vir; próximo", ex: "来年（らいねん）= ano que vem" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "毎週（まいしゅう）= toda semana" }
      ],
      why: "「らいしゅう」 = 来週 (semana que vem). 来 (ライ) = próximo + 週 (シュウ) = semana. Série: 先週（せんしゅう）semana passada, 今週（こんしゅう）esta semana, 来週（らいしゅう）próxima semana. 未 e 末 parecem com 来; 過 parece com 週 (ambos com ⻌).",
      opts: ["未週 — 未（ミ）= 'ainda não'; parece com 来, mas sem os dois pontinhos", "来過 — 過（す）ぎる = passar; parece com 週, mas não se lê しゅう", "末週 — 末（すえ／マツ）= fim; o traço de cima é mais longo", "来週 = semana que vem (らいしゅう) ✔"]
    },
    tags: ["来週"]
  },
  {
    id: "or-b-029", type: "orthography",
    q: "なつやすみに [[いっしゅうかん]] りょこうしました。",
    options: ["一週間", "一週問", "一過間", "一週聞"], answer: 0,
    exp: {
      pt: "Nas férias de verão viajei por uma semana.",
      parts: [["なつやすみ（夏休み）", "férias de verão"], ["に", "partícula de tempo (em/nas)"], ["一週間（いっしゅうかん）", "(durante) uma semana"], ["りょこうしました（旅行しました）", "viajei — passado educado de 旅行する"]],
      kanji: [
        { k: "一", read: "イチ・イッ (on) ／ ひと(つ) (kun)", mean: "um", ex: "一つ（ひとつ）= um (objeto)" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "今週（こんしゅう）= esta semana" },
        { k: "間", read: "カン (on) ／ あいだ・ま (kun)", mean: "intervalo, duração", ex: "時間（じかん）= tempo, horas" }
      ],
      why: "「いっしゅうかん」 = 一週間 (o período de uma semana). 一 + 週 vira いっしゅう (sokuon: いち → いっ). O sufixo 間（かん）indica duração: 二時間（にじかん）= duas horas. 週 tem ⻌ + 周; 間 tem 門 + 日.",
      opts: ["一週間 = (durante) uma semana ✔", "一週問 — 問（モン）= pergunta; tem 口 dentro de 門, não 日", "一過間 — 過（す）ぎる = passar; não se lê しゅう", "一週聞 — 聞（き）く = ouvir; tem 耳 dentro de 門"]
    },
    tags: ["一週間"]
  },
  {
    id: "or-b-030", type: "orthography",
    q: "[[ごご]]は としょかんで べんきょうします。",
    options: ["牛後", "午後", "午役", "干後"], answer: 1,
    exp: {
      pt: "À tarde eu estudo na biblioteca.",
      parts: [["午後（ごご）", "à tarde (depois do meio-dia), p.m."], ["は", "partícula de tópico"], ["としょかん（図書館）", "biblioteca"], ["で", "partícula de local da ação"], ["べんきょうします（勉強します）", "estudo"]],
      kanji: [
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午前（ごぜん）= manhã, a.m." },
        { k: "後", read: "あと・うし(ろ) (kun) ／ ゴ (on)", mean: "depois; atrás", ex: "後（うし）ろ = atrás" },
        { k: "牛", read: "うし (kun) ／ ギュウ (on)", mean: "vaca, boi", ex: "牛肉（ぎゅうにく）= carne bovina" }
      ],
      why: "「ごご」 = 午後. 午 (ゴ) = meio-dia + 後 (ゴ) = depois → 'depois do meio-dia'. O par é 午前（ごぜん）= antes do meio-dia. A pegadinha clássica: 牛 (vaca) tem o traço vertical atravessando em cima; 午 não. 役 parece com 後 (mesmo radical 彳).",
      opts: ["牛後 — 牛（うし）= vaca; o traço vertical passa por cima", "午後 = à tarde, p.m. (ごご) ✔", "午役 — 役（ヤク）= função, papel; parece com 後, mas não se lê ご", "干後 — 干（ほ）す = secar; não se lê ご"]
    },
    tags: ["午後"]
  },
  {
    id: "or-b-031", type: "orthography",
    q: "りんごを [[はんぶん]]に きって ください。",
    options: ["羊分", "半今", "半分", "平分"], answer: 2,
    exp: {
      pt: "Por favor, corte a maçã ao meio.",
      parts: [["りんご", "maçã"], ["を", "partícula de objeto direto"], ["半分（はんぶん）に", "pela metade, ao meio (に = resultado)"], ["きって（切って）", "forma ～て de 切る (cortar)"], ["ください", "por favor"]],
      kanji: [
        { k: "半", read: "ハン (on)", mean: "metade, meio", ex: "三時半（さんじはん）= três e meia" },
        { k: "分", read: "ブン・フン・プン (on) ／ わ(かる) (kun)", mean: "parte; minuto; entender", ex: "五分（ごふん）= cinco minutos" }
      ],
      why: "「はんぶん」 = 半分 (metade). Atenção à leitura: aqui 分 usa a leitura on ぶん ('parte/fração', como em 自分 じぶん), e não ふん ('minuto'). 半 tem dois pontos em cima e um traço vertical cortando dois horizontais; 羊 (ovelha) e 平 (plano) são parecidos.",
      opts: ["羊分 — 羊（ひつじ）= ovelha; tem três traços horizontais", "半今 — 今（いま）= agora; parece com 分 em cima, mas não se lê ぶん", "半分 = metade (はんぶん) ✔", "平分 — 平（ヘイ）= plano; não se lê はん"]
    },
    tags: ["半分"]
  },
  {
    id: "or-b-032", type: "orthography",
    q: "[[まいにち]] こうえんを さんぽします。",
    options: ["母日", "海日", "毎目", "毎日"], answer: 3,
    exp: {
      pt: "Todos os dias eu passeio pelo parque.",
      parts: [["毎日（まいにち）", "todos os dias"], ["こうえん（公園）", "parque"], ["を", "partícula do lugar por onde se passa"], ["さんぽします（散歩します）", "passeio, faço caminhada"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada, todo", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia, sol", ex: "日曜日（にちようび）= domingo" },
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe", ex: "お母（かあ）さん = mãe" }
      ],
      why: "「まいにち」 = 毎日. 毎 (マイ) = cada + 日 (ニチ) = dia. 毎 = 𠂉 + 母: por isso 母 (mãe) parece com ele. 海 (mar) tem 毎 com o radical de água 氵. 目 (olho) tem um traço a mais que 日.",
      opts: ["母日 — 母（はは）= mãe; falta o 𠂉 de cima", "海日 — 海（うみ）= mar; tem 氵 à esquerda", "毎目 — 目（め）= olho; tem dois traços horizontais dentro (日 tem só um)", "毎日 = todos os dias (まいにち) ✔"]
    },
    tags: ["毎日"]
  },
  {
    id: "or-b-033", type: "orthography",
    q: "[[せんせい]]は いま きょうしつに います。",
    options: ["先生", "先主", "失生", "光生"], answer: 0,
    exp: {
      pt: "O(A) professor(a) está na sala de aula agora.",
      parts: [["先生（せんせい）", "professor(a)"], ["は", "partícula de tópico"], ["いま（今）", "agora"], ["きょうしつ（教室）", "sala de aula"], ["に", "partícula de lugar de existência"], ["います", "está (seres vivos)"]],
      kanji: [
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "antes, à frente", ex: "先週（せんしゅう）= semana passada" },
        { k: "生", read: "い(きる)・う(まれる) (kun) ／ セイ・ショウ (on)", mean: "vida, nascer", ex: "学生（がくせい）= estudante" }
      ],
      why: "「せんせい」 = 先生: 先 (セン, 'antes') + 生 (セイ, 'nascer') = 'quem nasceu antes' → professor. 先 e 光 compartilham a parte de baixo 儿; 失 parece com 先 em cima. 主 tem 王 com um ponto, parecido com 生.",
      opts: ["先生 = professor(a) (せんせい) ✔", "先主 — 主（シュ）= principal, dono; não se lê せい", "失生 — 失（シツ）= perder; parece com 先, mas é outro kanji", "光生 — 光（ひかり／コウ）= luz; não se lê せん"]
    },
    tags: ["先生"]
  },
  {
    id: "or-b-034", type: "orthography",
    q: "にちようびに [[ともだち]]と プールへ いきました。",
    options: ["有だち", "友だち", "反だち", "支だち"], answer: 1,
    exp: {
      pt: "No domingo fui à piscina com um amigo.",
      parts: [["にちようび（日曜日）に", "no domingo (に = tempo)"], ["友（とも）だち", "amigo(a)"], ["と", "partícula de companhia (com)"], ["プール", "piscina"], ["へ", "partícula de direção (para)"], ["いきました（行きました）", "fui"]],
      kanji: [
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友人（ゆうじん）= amigo (formal)" }
      ],
      why: "「ともだち」 = 友だち (também 友達). 友 = ナ + 又 (duas mãos juntas = amizade). 有 tem 月 embaixo, 反 e 支 têm 又 mas com outro traço em cima.",
      opts: ["有だち — 有（ユウ）= ter, existir; tem 月 embaixo", "友だち = amigo(a) (ともだち) ✔", "反だち — 反（ハン）= contra; tem 厂 em cima", "支だち — 支（シ）= apoiar; tem 十 em cima"]
    },
    tags: ["友だち"]
  },
  {
    id: "or-b-035", type: "orthography",
    q: "つぎの かどを [[みぎ]]に まがって ください。",
    options: ["左", "石", "右", "若"], answer: 2,
    exp: {
      pt: "Por favor, vire à direita na próxima esquina.",
      parts: [["つぎ（次）の", "próximo(a)"], ["かど（角）", "esquina"], ["を", "partícula do lugar por onde se passa"], ["右（みぎ）に", "para a direita (に = direção)"], ["まがって ください", "por favor, vire — ～て de 曲がる + ください"]],
      kanji: [
        { k: "右", read: "みぎ (kun) ／ ウ・ユウ (on)", mean: "direita", ex: "右手（みぎて）= mão direita" },
        { k: "左", read: "ひだり (kun) ／ サ (on)", mean: "esquerda", ex: "左手（ひだりて）= mão esquerda" }
      ],
      why: "「みぎ」 = 右 (direita). Dica: 右 tem 口 (boca) embaixo — 'a mão com que se come' é a direita; 左 (esquerda) tem 工. A ordem de traços também difere: em 右 se escreve primeiro o traço inclinado ノ; em 左, primeiro o horizontal 一.",
      opts: ["左 — 左（ひだり）= esquerda; tem 工 embaixo", "石 — 石（いし）= pedra; o traço de cima não atravessa", "右 = direita (みぎ) ✔", "若 — 若（わか）い = jovem; tem 艹 em cima"]
    },
    tags: ["右"]
  },
  {
    id: "or-b-036", type: "orthography",
    q: "わたしの うちは えきの [[ひがし]]に あります。",
    options: ["車", "束", "果", "東"], answer: 3,
    exp: {
      pt: "A minha casa fica a leste da estação.",
      parts: [["わたし（私）の", "meu/minha"], ["うち（家）", "casa"], ["は", "partícula de tópico"], ["えき（駅）の", "da estação"], ["東（ひがし）", "leste"], ["に", "partícula de lugar de existência"], ["あります", "fica, existe (coisas)"]],
      kanji: [
        { k: "東", read: "ひがし (kun) ／ トウ (on)", mean: "leste", ex: "東京（とうきょう）= Tóquio ('capital do leste')" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro", ex: "電車（でんしゃ）= trem" }
      ],
      why: "「ひがし」 = 東 (leste). 東 = 木 (árvore) + 日 (sol): o sol nascendo atrás da árvore. Pontos cardeais N5: 東（ひがし）leste, 西（にし）oeste, 南（みなみ）sul, 北（きた）norte. 車, 束 e 果 têm formas parecidas.",
      opts: ["車 — 車（くるま）= carro; não tem os traços inclinados de 木 embaixo", "束 — 束（たば）= feixe; tem 口 no lugar de 日", "果 — 果（カ）= fruto, resultado; 田 fica em cima de 木", "東 = leste (ひがし) ✔"]
    },
    tags: ["東"]
  }
);

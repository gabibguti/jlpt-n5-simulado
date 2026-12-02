window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "kr-c-001", type: "kanji_reading",
    q: "あした ともだちと としょかんへ [[行きます]]。",
    options: ["ききます", "いきます", "おきます", "ひきます"], answer: 1,
    exp: {
      pt: "Amanhã vou à biblioteca com um amigo.",
      parts: [["あした", "amanhã"], ["ともだち", "amigo"], ["と", "partícula: com (companhia)"], ["としょかん", "biblioteca"], ["へ", "partícula de direção: para"], ["行（い）きます", "vou — forma educada (ます) de 行く"]],
      kanji: [{ k: "行", read: "い(く)・おこな(う) (kun) ／ コウ・ギョウ (on)", mean: "ir; realizar", ex: "銀行（ぎんこう）= banco" }],
      why: "O verbo 行く (ir) lê-se いく; na forma educada fica 行きます = いきます. É um verbo de movimento e o destino vem marcado por へ ou に (としょかんへ).",
      opts: ["ききます（聞きます）= ouvir / perguntar — kanji 聞, não 行.", "いきます（行きます）= ir ✔", "おきます（起きます / 置きます）= acordar / colocar — outro verbo e outro kanji.", "ひきます（弾きます / 引きます）= tocar (instrumento) / puxar — outro verbo."]
    },
    tags: ["行く", "verbo"]
  },
  {
    id: "kr-c-002", type: "kanji_reading",
    q: "やまださんは きょうの パーティーに [[来ません]]。",
    options: ["こません", "くません", "らいません", "きません"], answer: 3,
    exp: {
      pt: "O(A) Yamada não vem à festa de hoje.",
      parts: [["やまださん", "Sr./Sra. Yamada"], ["は", "partícula de tópico"], ["きょうの", "de hoje (の liga substantivos)"], ["パーティー", "festa"], ["に", "partícula de destino: para / a"], ["来（き）ません", "não vem — forma educada negativa de 来る"]],
      kanji: [{ k: "来", read: "く(る)・き(ます)・こ(ない) (kun) ／ ライ (on)", mean: "vir", ex: "来週（らいしゅう）= semana que vem" }],
      why: "来る é verbo IRREGULAR e o som do kanji muda conforme a forma: くる (dicionário), きます / きません (forma ます), こない (negativa simples), きて (forma て). Como aqui a forma é ません, a leitura é きません. Cuidado para não misturar com こない.",
      opts: ["こません — não existe; mistura こない (negativa simples) com ません.", "くません — não existe; く só aparece em くる (forma de dicionário).", "らいません — ライ é a leitura on, usada em compostos (来年, 来週), nunca na conjugação do verbo.", "きません（来ません）= não vem ✔"]
    },
    tags: ["来る", "verbo irregular"]
  },
  {
    id: "kr-c-003", type: "kanji_reading",
    q: "すみません、その しゃしんを [[見せて]] ください。",
    options: ["みせて", "めせて", "きせて", "けんせて"], answer: 0,
    exp: {
      pt: "Com licença, me mostre essa foto, por favor.",
      parts: [["すみません", "com licença / desculpe"], ["その", "esse/essa (perto do ouvinte)"], ["しゃしん", "foto"], ["を", "partícula de objeto direto"], ["見（み）せて", "forma て de 見せる (mostrar)"], ["ください", "por favor (pedido): ～てください"]],
      kanji: [{ k: "見", read: "み(る)・み(せる)・み(える) (kun) ／ ケン (on)", mean: "ver", ex: "見ます（みます）= ver" }],
      why: "見せる (mostrar) lê-se みせる. É verbo ichidan (-る): basta tirar る e pôr て → 見せて = みせて. Com ください forma um pedido: 「me mostre, por favor」. O kanji 見 tem a leitura kun み em 見る (ver), 見せる (mostrar) e 見える (ser visível).",
      opts: ["みせて（見せて）= mostre ✔", "めせて — não existe; confunde 見 (み) com 目 (め, olho).", "きせて（着せて）= vestir (alguém) — outro verbo e outro kanji (着).", "けんせて — não existe; ケン é a leitura on de 見, usada só em compostos."]
    },
    tags: ["見せる", "verbo"]
  },
  {
    id: "kr-c-004", type: "kanji_reading",
    q: "きのうの よる、へやで おんがくを [[聞きました]]。",
    options: ["ひきました", "かきました", "ききました", "ぶんきました"], answer: 2,
    exp: {
      pt: "Ontem à noite, ouvi música no quarto.",
      parts: [["きのうの よる", "ontem à noite"], ["へや", "quarto"], ["で", "partícula de lugar da ação: em"], ["おんがく", "música"], ["を", "partícula de objeto direto"], ["聞（き）きました", "ouvi — passado educado de 聞く"]],
      kanji: [{ k: "聞", read: "き(く) (kun) ／ ブン・モン (on)", mean: "ouvir; perguntar", ex: "新聞（しんぶん）= jornal" }],
      why: "聞く (ouvir / perguntar) lê-se きく. Forma ます: 聞きます; passado: 聞きました = ききました. Repare no kanji: é o 「portão」(門) com uma 「orelha」(耳) dentro — ouvir.",
      opts: ["ひきました（弾きました）= toquei (um instrumento) — combina com música, mas o kanji é outro (弾).", "かきました（書きました）= escrevi — kanji 書.", "ききました（聞きました）= ouvi ✔", "ぶんきました — não existe; ブン é a leitura on de 聞 (新聞 しんぶん), não usada no verbo."]
    },
    tags: ["聞く", "verbo"]
  },
  {
    id: "kr-c-005", type: "kanji_reading",
    q: "この かみに なまえを [[書いて]] ください。",
    options: ["しょいて", "かいて", "きいて", "はいて"], answer: 1,
    exp: {
      pt: "Escreva o seu nome nesta folha, por favor.",
      parts: [["この", "este/esta"], ["かみ", "papel / folha"], ["に", "partícula: em (onde se escreve)"], ["なまえ", "nome"], ["を", "partícula de objeto direto"], ["書（か）いて", "forma て de 書く (escrever)"], ["ください", "por favor (pedido)"]],
      kanji: [{ k: "書", read: "か(く) (kun) ／ ショ (on)", mean: "escrever", ex: "辞書（じしょ）= dicionário" }],
      why: "書く lê-se かく. É verbo godan terminado em く: na forma て, く vira いて → 書いて = かいて. (A única exceção dessa regra é 行く → 行って.)",
      opts: ["しょいて — não existe; ショ é a leitura on de 書 (辞書 じしょ), não usada no verbo.", "かいて（書いて）= escreva ✔", "きいて（聞いて）= forma て de 聞く (ouvir / perguntar).", "はいて = forma て de はく (calçar / varrer) — outro verbo."]
    },
    tags: ["書く", "forma て"]
  },
  {
    id: "kr-c-006", type: "kanji_reading",
    q: "きのう [[読んだ]] ほんは とても おもしろかったです。",
    options: ["よんだ", "のんだ", "すんだ", "どくんだ"], answer: 0,
    exp: {
      pt: "O livro que eu li ontem foi muito interessante.",
      parts: [["きのう", "ontem"], ["読（よ）んだ", "li — forma た (passado simples) de 読む; aqui qualifica ほん"], ["ほん", "livro"], ["は", "partícula de tópico"], ["とても", "muito"], ["おもしろかったです", "era/foi interessante — passado de おもしろい"]],
      kanji: [{ k: "読", read: "よ(む) (kun) ／ ドク (on)", mean: "ler", ex: "読みます（よみます）= ler" }],
      why: "読む lê-se よむ. Verbos godan terminados em む fazem a forma た com んだ: 読む → 読んだ = よんだ. Aqui 「きのう 読んだ」 funciona como adjetivo de ほん: 「o livro que li ontem」.",
      opts: ["よんだ（読んだ）= li ✔", "のんだ（飲んだ）= bebi — kanji 飲.", "すんだ（住んだ）= morei — outro verbo, kanji 住.", "どくんだ — não existe; ドク é a leitura on de 読, usada só em compostos."]
    },
    tags: ["読む", "forma た"]
  },
  {
    id: "kr-c-007", type: "kanji_reading",
    q: "こうえんの ベンチで すこし [[話しましょう]]。",
    options: ["かえしましょう", "わしましょう", "はしましょう", "はなしましょう"], answer: 3,
    exp: {
      pt: "Vamos conversar um pouco no banco do parque.",
      parts: [["こうえんの", "do parque"], ["ベンチ", "banco (assento)"], ["で", "partícula de lugar da ação"], ["すこし", "um pouco"], ["話（はな）しましょう", "vamos conversar — forma ましょう (convite) de 話す"]],
      kanji: [{ k: "話", read: "はな(す)・はなし (kun) ／ ワ (on)", mean: "falar; conversa, história", ex: "電話（でんわ）= telefone" }],
      why: "話す (falar, conversar) lê-se はなす. Na forma ます: 話します; com ましょう (vamos ~) fica 話しましょう = はなしましょう. A leitura on ワ só aparece em compostos como 電話 (でんわ).",
      opts: ["かえしましょう（返しましょう）= vamos devolver — outro verbo.", "わしましょう — não existe; ワ é a leitura on (電話).", "はしましょう — não existe; falta o な (cuidado com はしりましょう = vamos correr).", "はなしましょう（話しましょう）= vamos conversar ✔"]
    },
    tags: ["話す", "ましょう"]
  },
  {
    id: "kr-c-008", type: "kanji_reading",
    q: "おなかが すきました。なにか [[食べたい]]です。",
    options: ["のべたい", "しょくべたい", "たべたい", "くべたい"], answer: 2,
    exp: {
      pt: "Estou com fome. Quero comer alguma coisa.",
      parts: [["おなかが すきました", "estou com fome (lit. a barriga ficou vazia)"], ["なにか", "alguma coisa"], ["食（た）べたい", "quero comer — radical de 食べる + たい (querer)"], ["です", "torna a frase educada"]],
      kanji: [{ k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer; comida", ex: "食堂（しょくどう）= refeitório" }],
      why: "食べる lê-se たべる. Para dizer 「quero ~」 usa-se o radical da forma ます + たい: 食べます → 食べたい = たべたい. A leitura on ショク aparece em compostos como 食堂 (しょくどう).",
      opts: ["のべたい — não é leitura de 食 (lembra 飲む のむ, beber).", "しょくべたい — não existe; ショク é on e não se usa com okurigana.", "たべたい（食べたい）= quero comer ✔", "くべたい — não existe; 食べる é sempre たべる."]
    },
    tags: ["食べる", "たい"]
  },
  {
    id: "kr-c-009", type: "kanji_reading",
    q: "わたしは コーヒーを [[飲みません]]。",
    options: ["のみません", "よみません", "やみません", "いんみません"], answer: 0,
    exp: {
      pt: "Eu não bebo café.",
      parts: [["わたし", "eu"], ["は", "partícula de tópico"], ["コーヒー", "café"], ["を", "partícula de objeto direto"], ["飲（の）みません", "não bebo — negativa educada de 飲む"]],
      kanji: [{ k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" }],
      why: "飲む (beber) lê-se のむ. Forma ます: 飲みます; negativa: 飲みません = のみません. O lado esquerdo do kanji (食) lembra 「comida/comer」 — beber também é ingerir algo.",
      opts: ["のみません（飲みません）= não bebo ✔", "よみません（読みません）= não leio — kanji 読.", "やみません = (a chuva) não para — outro verbo (止む).", "いんみません — não existe; イン é a leitura on, não usada no verbo."]
    },
    tags: ["飲む", "ません"]
  },
  {
    id: "kr-c-010", type: "kanji_reading",
    q: "デパートで あかい くつを [[買いました]]。",
    options: ["あいました", "かいました", "ばいました", "いいました"], answer: 1,
    exp: {
      pt: "Comprei sapatos vermelhos na loja de departamentos.",
      parts: [["デパート", "loja de departamentos"], ["で", "partícula de lugar da ação"], ["あかい", "vermelho"], ["くつ", "sapatos"], ["を", "partícula de objeto direto"], ["買（か）いました", "comprei — passado educado de 買う"]],
      kanji: [{ k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }],
      why: "買う (comprar) lê-se かう. Forma ます: 買います; passado: 買いました = かいました. Não confunda com 売る (うる, vender), cujo kanji 売 é parecido.",
      opts: ["あいました（会いました）= encontrei — kanji 会.", "かいました（買いました）= comprei ✔", "ばいました — não existe; バイ é a leitura on de 買.", "いいました（言いました）= disse — kanji 言."]
    },
    tags: ["買う", "verbo"]
  },
  {
    id: "kr-c-011", type: "kanji_reading",
    q: "かぜを ひいて、きのうは がっこうを [[休みました]]。",
    options: ["やみました", "きゅうみました", "よすみました", "やすみました"], answer: 3,
    exp: {
      pt: "Peguei um resfriado e ontem faltei à escola.",
      parts: [["かぜを ひいて", "peguei um resfriado, e… (forma て ligando causa)"], ["きのう", "ontem"], ["は", "partícula de tópico/contraste"], ["がっこう", "escola"], ["を", "partícula: ～を休む = faltar a ~"], ["休（やす）みました", "faltei / descansei — passado de 休む"]],
      kanji: [{ k: "休", read: "やす(む)・やす(み) (kun) ／ キュウ (on)", mean: "descansar; folga", ex: "休み（やすみ）= folga, férias" }],
      why: "休む lê-se やすむ e significa descansar ou faltar (escola/trabalho): がっこうを 休む = faltar à escola. Passado educado: 休みました = やすみました. O kanji é uma pessoa (亻) encostada numa árvore (木) — descansando.",
      opts: ["やみました = parou (de chover, 止みました) — falta o す.", "きゅうみました — não existe; キュウ é a leitura on.", "よすみました — não existe.", "やすみました（休みました）= faltei / descansei ✔"]
    },
    tags: ["休む", "verbo"]
  },
  {
    id: "kr-c-012", type: "kanji_reading",
    q: "どうぞ、へやに [[入って]] ください。",
    options: ["かえって", "いって", "はいって", "にゅうって"], answer: 2,
    exp: {
      pt: "Por favor, entre no quarto.",
      parts: [["どうぞ", "por favor / fique à vontade"], ["へや", "quarto, sala"], ["に", "partícula: para dentro de"], ["入（はい）って", "forma て de 入る (entrar)"], ["ください", "por favor (pedido)"]],
      kanji: [{ k: "入", read: "はい(る)・い(れる) (kun) ／ ニュウ (on)", mean: "entrar; colocar dentro", ex: "入口（いりぐち）= entrada" }],
      why: "入る (entrar) lê-se はいる. Apesar de terminar em -いる, é verbo godan: na forma て vira 入って (com っ) = はいって. Já 入れる (いれる, colocar dentro) é outro verbo, escrito com れ: 入れて.",
      opts: ["かえって（帰って）= forma て de 帰る (voltar para casa) — kanji 帰.", "いって — confunde com い(れる) de 入れる (cuja forma て é 入れて いれて); いって é 行って (ir) ou 言って (dizer).", "はいって（入って）= entre ✔", "にゅうって — não existe; ニュウ é a leitura on, usada em compostos."]
    },
    tags: ["入る", "forma て"]
  },
  {
    id: "kr-c-013", type: "kanji_reading",
    q: "にちようびは かぞくと [[出かけます]]。",
    options: ["だかけます", "でかけます", "しゅつかけます", "てかけます"], answer: 1,
    exp: {
      pt: "No domingo vou sair (passear) com a família.",
      parts: [["にちようび", "domingo"], ["は", "partícula de tópico"], ["かぞく", "família"], ["と", "partícula: com"], ["出（で）かけます", "saio / vou sair — forma educada de 出かける"]],
      kanji: [{ k: "出", read: "で(る)・だ(す) (kun) ／ シュツ (on)", mean: "sair; tirar, enviar", ex: "出口（でぐち）= saída" }],
      why: "出かける (sair de casa para algum lugar) lê-se でかける — usa a mesma leitura de 出る (でる, sair). A leitura だ é de 出す (だす, tirar/enviar). Forma educada: 出かけます = でかけます.",
      opts: ["だかけます — だ é a leitura de 出す (だす), não deste verbo.", "でかけます（出かけます）= saio, vou sair ✔", "しゅつかけます — não existe; シュツ é a leitura on.", "てかけます — não existe; falta o dakuten (で)."]
    },
    tags: ["出かける", "verbo"]
  },
  {
    id: "kr-c-014", type: "kanji_reading",
    q: "みなさん、いすから [[立って]] ください。",
    options: ["たって", "たちって", "りつって", "まって"], answer: 0,
    exp: {
      pt: "Pessoal, levantem-se das cadeiras, por favor.",
      parts: [["みなさん", "todos, pessoal"], ["いす", "cadeira"], ["から", "partícula: de (ponto de partida)"], ["立（た）って", "forma て de 立つ (ficar de pé, levantar-se)"], ["ください", "por favor (pedido)"]],
      kanji: [{ k: "立", read: "た(つ) (kun) ／ リツ (on)", mean: "ficar de pé, levantar-se", ex: "立ちます（たちます）= levantar-se" }],
      why: "立つ lê-se たつ. Verbos godan terminados em つ fazem a forma て com って: 立つ → 立って = たって (com っ pequeno). O kanji parece uma pessoa em pé sobre o chão.",
      opts: ["たって（立って）= levantem-se ✔", "たちって — conjugação errada; não se junta って ao radical たち.", "りつって — não existe; リツ é a leitura on.", "まって（待って）= espere — outro verbo, kanji 待."]
    },
    tags: ["立つ", "forma て"]
  },
  {
    id: "kr-c-015", type: "kanji_reading",
    q: "わたしの いもうとは きょねん [[生まれました]]。",
    options: ["いまれました", "せいまれました", "うまれました", "なまれました"], answer: 2,
    exp: {
      pt: "Minha irmã mais nova nasceu no ano passado.",
      parts: [["わたしの", "minha"], ["いもうと", "irmã mais nova"], ["は", "partícula de tópico"], ["きょねん", "ano passado"], ["生（う）まれました", "nasceu — passado educado de 生まれる"]],
      kanji: [{ k: "生", read: "う(まれる)・い(きる)・なま (kun) ／ セイ・ショウ (on)", mean: "nascer; viver; cru", ex: "先生（せんせい）= professor" }],
      why: "生まれる (nascer) lê-se うまれる. 生 é um dos kanji com mais leituras: う(まれる) = nascer, い(きる) = viver, なま = cru, セイ em 学生/先生. Com o okurigana まれる, a leitura é sempre う.",
      opts: ["いまれました — い é a leitura de 生きる (いきる, viver), não com まれる.", "せいまれました — não existe; セイ é on (学生 がくせい).", "うまれました（生まれました）= nasceu ✔", "なまれました — não existe; なま (cru) é substantivo, não verbo."]
    },
    tags: ["生まれる", "verbo"]
  },
  {
    id: "kr-c-016", type: "kanji_reading",
    q: "あの [[大きい]] たてものは びょういんです。",
    options: ["おきい", "だいきい", "たいきい", "おおきい"], answer: 3,
    exp: {
      pt: "Aquele prédio grande é um hospital.",
      parts: [["あの", "aquele (longe dos dois)"], ["大（おお）きい", "grande (adjetivo-い)"], ["たてもの", "prédio, construção"], ["は", "partícula de tópico"], ["びょういん", "hospital"], ["です", "é"]],
      kanji: [{ k: "大", read: "おお(きい) (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大学（だいがく）= universidade" }],
      why: "大きい lê-se おおきい, com vogal longa おお (escrita おお, não おう). Errar o alongamento (おきい) é a armadilha clássica. As leituras on ダイ/タイ aparecem em compostos: 大学 (だいがく), 大切 (たいせつ).",
      opts: ["おきい — falta a vogal longa; o correto é おおきい.", "だいきい — não existe; ダイ é on (大学).", "たいきい — não existe; タイ é on (大切 たいせつ).", "おおきい（大きい）= grande ✔"]
    },
    tags: ["大きい", "adjetivo-い"]
  },
  {
    id: "kr-c-017", type: "kanji_reading",
    q: "この くつは わたしには すこし [[小さい]]です。",
    options: ["ちさい", "ちいさい", "しょうさい", "こさい"], answer: 1,
    exp: {
      pt: "Estes sapatos são um pouco pequenos para mim.",
      parts: [["この", "este/estes"], ["くつ", "sapatos"], ["は", "partícula de tópico"], ["わたしには", "para mim (に + は de contraste)"], ["すこし", "um pouco"], ["小（ちい）さい", "pequeno (adjetivo-い)"], ["です", "é/são"]],
      kanji: [{ k: "小", read: "ちい(さい)・こ・お (kun) ／ ショウ (on)", mean: "pequeno", ex: "小学校（しょうがっこう）= escola primária" }],
      why: "小さい lê-se ちいさい, com ちい (vogal longa i). A leitura on ショウ aparece em compostos como 小学校 (しょうがっこう).",
      opts: ["ちさい — falta o い de ちい; o correto é ちいさい.", "ちいさい（小さい）= pequeno ✔", "しょうさい — não existe; ショウ é on (小学校).", "こさい — não existe; こ só aparece como prefixo em outras palavras."]
    },
    tags: ["小さい", "adjetivo-い"]
  },
  {
    id: "kr-c-018", type: "kanji_reading",
    q: "ふじさんは にほんで いちばん [[高い]] やまです。",
    options: ["たかい", "ながい", "ひくい", "こうい"], answer: 0,
    exp: {
      pt: "O Monte Fuji é a montanha mais alta do Japão.",
      parts: [["ふじさん", "Monte Fuji"], ["は", "partícula de tópico"], ["にほんで", "no Japão (で = dentro do grupo/âmbito)"], ["いちばん", "o mais (superlativo)"], ["高（たか）い", "alto (adjetivo-い)"], ["やま", "montanha"], ["です", "é"]],
      kanji: [{ k: "高", read: "たか(い) (kun) ／ コウ (on)", mean: "alto; caro", ex: "高校（こうこう）= ensino médio" }],
      why: "高い lê-se たかい e significa 「alto」 (altura) ou 「caro」 (preço). Aqui, com やま, é 「alto」. A leitura on コウ aparece em 高校 (こうこう).",
      opts: ["たかい（高い）= alto ✔", "ながい（長い）= comprido, longo — kanji 長.", "ひくい（低い）= baixo — o oposto de 高い.", "こうい — não existe; コウ é a leitura on (高校)."]
    },
    tags: ["高い", "adjetivo-い"]
  },
  {
    id: "kr-c-019", type: "kanji_reading",
    q: "この みせの くだものは [[安くて]] おいしいです。",
    options: ["あんくて", "やさくて", "やすくて", "やわくて"], answer: 2,
    exp: {
      pt: "As frutas desta loja são baratas e gostosas.",
      parts: [["この みせの", "desta loja"], ["くだもの", "fruta(s)"], ["は", "partícula de tópico"], ["安（やす）くて", "barato e… — forma て de 安い (い → くて)"], ["おいしいです", "são gostosas"]],
      kanji: [{ k: "安", read: "やす(い) (kun) ／ アン (on)", mean: "barato; tranquilo", ex: "安い（やすい）= barato" }],
      why: "安い (barato) lê-se やすい. Para ligar dois adjetivos-い, troca-se o い final por くて: 安い → 安くて = やすくて (「barato e…」).",
      opts: ["あんくて — não existe; アン é a leitura on (安心 あんしん, fora do N5).", "やさくて — não é leitura de 安 (lembra やさしい, fácil/gentil).", "やすくて（安くて）= barato e… ✔", "やわくて — não existe."]
    },
    tags: ["安い", "くて"]
  },
  {
    id: "kr-c-020", type: "kanji_reading",
    q: "きのう [[新しい]] かさを かいました。",
    options: ["あらたしい", "しんしい", "あたしい", "あたらしい"], answer: 3,
    exp: {
      pt: "Ontem comprei um guarda-chuva novo.",
      parts: [["きのう", "ontem"], ["新（あたら）しい", "novo (adjetivo-い)"], ["かさ", "guarda-chuva"], ["を", "partícula de objeto direto"], ["かいました", "comprei"]],
      kanji: [{ k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新聞（しんぶん）= jornal" }],
      why: "新しい lê-se あたらしい — atenção à ordem das sílabas: a-ta-ra-shi-i. A leitura on シン aparece em 新聞 (しんぶん, jornal).",
      opts: ["あらたしい — sílabas trocadas; o correto é あ・た・ら.", "しんしい — não existe; シン é on (新聞).", "あたしい — falta o ら.", "あたらしい（新しい）= novo ✔"]
    },
    tags: ["新しい", "adjetivo-い"]
  },
  {
    id: "kr-c-021", type: "kanji_reading",
    q: "この いえは とても [[古い]]です。",
    options: ["ふろい", "ふるい", "こい", "ふかい"], answer: 1,
    exp: {
      pt: "Esta casa é muito velha.",
      parts: [["この", "esta"], ["いえ", "casa"], ["は", "partícula de tópico"], ["とても", "muito"], ["古（ふる）い", "velho, antigo (adjetivo-い; para coisas)"], ["です", "é"]],
      kanji: [{ k: "古", read: "ふる(い) (kun) ／ コ (on)", mean: "velho, antigo", ex: "古い（ふるい）= velho" }],
      why: "古い lê-se ふるい e significa velho/antigo para COISAS (para pessoas usa-se としを とった). O oposto é 新しい (あたらしい).",
      opts: ["ふろい — não existe (lembra おふろ, banho).", "ふるい（古い）= velho ✔", "こい — コ é a leitura on; こい (濃い) significa 「forte, escuro」, outro kanji.", "ふかい（深い）= profundo — outro adjetivo."]
    },
    tags: ["古い", "adjetivo-い"]
  },
  {
    id: "kr-c-022", type: "kanji_reading",
    q: "いもうとの かみは とても [[長い]]です。",
    options: ["ながい", "なかい", "ちょうい", "ながしい"], answer: 0,
    exp: {
      pt: "O cabelo da minha irmã mais nova é muito comprido.",
      parts: [["いもうとの", "da irmã mais nova"], ["かみ", "cabelo"], ["は", "partícula de tópico"], ["とても", "muito"], ["長（なが）い", "comprido, longo (adjetivo-い)"], ["です", "é"]],
      kanji: [{ k: "長", read: "なが(い) (kun) ／ チョウ (on)", mean: "longo, comprido; chefe", ex: "社長（しゃちょう）= presidente da empresa" }],
      why: "長い lê-se ながい (com が, com dakuten). Serve para comprimento (かみ, かわ) e duração (長い じかん). O oposto é みじかい.",
      opts: ["ながい（長い）= comprido ✔", "なかい — falta o dakuten; o correto é なが.", "ちょうい — não existe; チョウ é a leitura on.", "ながしい — não existe; 長い não tem し."]
    },
    tags: ["長い", "adjetivo-い"]
  },
  {
    id: "kr-c-023", type: "kanji_reading",
    q: "[[白い]] シャツを かいたいです。",
    options: ["しらい", "くろい", "はくい", "しろい"], answer: 3,
    exp: {
      pt: "Quero comprar uma camisa branca.",
      parts: [["白（しろ）い", "branco (adjetivo-い)"], ["シャツ", "camisa"], ["を", "partícula de objeto direto"], ["かいたい", "quero comprar (かう + たい)"], ["です", "torna a frase educada"]],
      kanji: [{ k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "面白い（おもしろい）= interessante" }],
      why: "白い (branco) lê-se しろい. A mesma leitura しろ aparece em 面白い (おもしろい, interessante). O oposto de cor é 黒い (くろい, preto).",
      opts: ["しらい — não existe como adjetivo.", "くろい（黒い）= preto — cor oposta, kanji 黒.", "はくい — não existe; ハク é a leitura on.", "しろい（白い）= branco ✔"]
    },
    tags: ["白い", "adjetivo-い"]
  },
  {
    id: "kr-c-024", type: "kanji_reading",
    q: "ことしは あめが [[少ない]]です。",
    options: ["すこない", "しょうない", "すくない", "すけない"], answer: 2,
    exp: {
      pt: "Este ano chove pouco (há pouca chuva).",
      parts: [["ことし", "este ano"], ["は", "partícula de tópico"], ["あめ", "chuva"], ["が", "partícula de sujeito"], ["少（すく）ない", "pouco, escasso (adjetivo-い)"], ["です", "é"]],
      kanji: [{ k: "少", read: "すく(ない)・すこ(し) (kun) ／ ショウ (on)", mean: "pouco", ex: "少し（すこし）= um pouco" }],
      why: "少ない lê-se すくない. ARMADILHA: o advérbio 少し lê-se すこし (com こ), mas o adjetivo 少ない usa すく. O oposto é 多い (おおい).",
      opts: ["すこない — mistura com すこし; o adjetivo é すくない.", "しょうない — não existe; ショウ é a leitura on.", "すくない（少ない）= pouco ✔", "すけない — não existe."]
    },
    tags: ["少ない", "adjetivo-い"]
  },
  {
    id: "kr-c-025", type: "kanji_reading",
    q: "この だいがくには [[外国人]]の がくせいが たくさん います。",
    options: ["がいこくじん", "がいこくにん", "そとこくじん", "がいごくじん"], answer: 0,
    exp: {
      pt: "Nesta universidade há muitos estudantes estrangeiros.",
      parts: [["この だいがく", "esta universidade"], ["には", "em (に de lugar de existência + は)"], ["外国人（がいこくじん）の", "estrangeiro(s) (の liga ao substantivo seguinte)"], ["がくせい", "estudante(s)"], ["が", "partícula de sujeito"], ["たくさん", "muitos"], ["います", "há / existem (seres vivos)"]],
      kanji: [
        { k: "外", read: "そと (kun) ／ ガイ (on)", mean: "fora, exterior", ex: "外（そと）= lado de fora" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "国（くに）= país" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "日本人（にほんじん）= japonês" }
      ],
      why: "外国人 = 外 (ガイ) + 国 (コク) + 人 (ジン): todas leituras on. Quando 人 indica categoria/nacionalidade, lê-se じん (日本人, アメリカ人, 外国人); にん é usado para contar pessoas (三人 さんにん). Aqui não há rendaku: こく continua こく.",
      opts: ["がいこくじん（外国人）= estrangeiro ✔", "がいこくにん — にん é para contagem (三人); nacionalidade/categoria usa じん.", "そとこくじん — そと é a leitura kun de 外 sozinho; no composto é ガイ.", "がいごくじん — não há rendaku aqui; é こく, não ごく."]
    },
    tags: ["外国人", "composto"]
  },
  {
    id: "kr-c-026", type: "kanji_reading",
    q: "なつやすみに [[一週間]] りょこうしました。",
    options: ["いちしゅうかん", "いっしゅうかん", "いっしゅかん", "いちしゅかん"], answer: 1,
    exp: {
      pt: "Nas férias de verão, viajei por uma semana.",
      parts: [["なつやすみ", "férias de verão"], ["に", "partícula de tempo: em/durante"], ["一週間（いっしゅうかん）", "uma semana (duração)"], ["りょこうしました", "viajei"]],
      kanji: [
        { k: "一", read: "ひと(つ) (kun) ／ イチ (on)", mean: "um", ex: "一つ（ひとつ）= um (objeto)" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "来週（らいしゅう）= semana que vem" },
        { k: "間", read: "あいだ (kun) ／ カン・ケン (on)", mean: "intervalo; duração", ex: "時間（じかん）= tempo, horas" }
      ],
      why: "一 (イチ) + 週 (シュウ): antes de som da linha さ/し, いち vira いっ (sokuon) → いっしゅう. 週 tem vogal longa (しゅう). 間 (カン) indica duração: 一週間 = 「(por) uma semana」. Compare: 一年 いちねん, 一回 いっかい, 一週間 いっしゅうかん.",
      opts: ["いちしゅうかん — falta o sokuon: いち + しゅう vira いっしゅう.", "いっしゅうかん（一週間）= uma semana ✔", "いっしゅかん — falta a vogal longa: 週 é しゅう.", "いちしゅかん — sem sokuon e sem vogal longa."]
    },
    tags: ["一週間", "sokuon"]
  },
  {
    id: "kr-c-027", type: "kanji_reading",
    q: "わたしの [[学校]]は えきの ちかくに あります。",
    options: ["がくこう", "がくこ", "がっこ", "がっこう"], answer: 3,
    exp: {
      pt: "A minha escola fica perto da estação.",
      parts: [["わたしの", "meu/minha"], ["学校（がっこう）", "escola"], ["は", "partícula de tópico"], ["えきの ちかく", "perto da estação"], ["に", "partícula de lugar de existência"], ["あります", "fica, existe (para coisas)"]],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar, aprendizado", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "高校（こうこう）= ensino médio" }
      ],
      why: "学校 = 学 (ガク) + 校 (コウ). Quando く vem antes de som da linha か (como こう), acontece sokuon (っ): がく + こう → がっこう. Além disso, 校 tem vogal longa (こう).",
      opts: ["がくこう — falta o sokuon: がく + こう vira がっこう.", "がくこ — faltam o sokuon (っ) e a vogal longa (う).", "がっこ — falta a vogal longa no final: こう.", "がっこう（学校）= escola ✔"]
    },
    tags: ["学校", "sokuon"]
  },
  {
    id: "kr-c-028", type: "kanji_reading",
    q: "ちちは [[毎朝]] しんぶんを よみます。",
    options: ["ごとあさ", "めいあさ", "まいあさ", "まいばん"], answer: 2,
    exp: {
      pt: "Meu pai lê o jornal todas as manhãs.",
      parts: [["ちち", "(meu) pai"], ["は", "partícula de tópico"], ["毎朝（まいあさ）", "todas as manhãs"], ["しんぶん", "jornal"], ["を", "partícula de objeto direto"], ["よみます", "lê"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada, todo", ex: "毎日（まいにち）= todos os dias" },
        { k: "朝", read: "あさ (kun) ／ チョウ (on)", mean: "manhã", ex: "朝ご飯（あさごはん）= café da manhã" }
      ],
      why: "毎朝 = 毎 (マイ, on) + 朝 (あさ, kun) = まいあさ. Mistura on + kun, como 毎晩 (まいばん). Da mesma família: 毎日 まいにち, 毎週 まいしゅう, 毎月 まいつき, 毎年 まいとし.",
      opts: ["ごとあさ — não existe; 毎 aqui é マイ.", "めいあさ — não existe; 毎 é マイ, não メイ.", "まいあさ（毎朝）= todas as manhãs ✔", "まいばん（毎晩）= todas as noites — outro kanji (晩)."]
    },
    tags: ["毎朝", "composto"]
  },
  {
    id: "kr-c-029", type: "kanji_reading",
    q: "あとで ともだちに [[電話]]を かけます。",
    options: ["でんわ", "てんわ", "でんは", "でんはなし"], answer: 0,
    exp: {
      pt: "Depois vou ligar para um amigo.",
      parts: [["あとで", "depois"], ["ともだち", "amigo(a)"], ["に", "partícula: para (quem recebe a ligação)"], ["電話（でんわ）", "telefone"], ["を", "partícula de objeto direto"], ["かけます", "faço ligação (電話をかける = telefonar)"]],
      kanji: [
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電車（でんしゃ）= trem" },
        { k: "話", read: "はな(す)・はなし (kun) ／ ワ (on)", mean: "falar; conversa", ex: "話す（はなす）= falar" }
      ],
      why: "電話 = 電 (デン, com dakuten) + 話 (ワ, leitura on) = でんわ. A expressão 「電話をかける」 significa 「telefonar / ligar」.",
      opts: ["でんわ（電話）= telefone ✔", "てんわ — 電 tem dakuten: でん, não てん.", "でんは — a leitura on de 話 é わ, não は.", "でんはなし — はなし é a leitura kun de 話 (conversa); em 電話 usa-se a on ワ."]
    },
    tags: ["電話", "composto"]
  },
  {
    id: "kr-c-030", type: "kanji_reading",
    q: "えきの まえで [[新聞]]を かいました。",
    options: ["しんふん", "しんぶん", "じんぶん", "しんもん"], answer: 1,
    exp: {
      pt: "Comprei um jornal em frente à estação.",
      parts: [["えきの まえ", "em frente à estação"], ["で", "partícula de lugar da ação"], ["新聞（しんぶん）", "jornal"], ["を", "partícula de objeto direto"], ["かいました", "comprei (passado educado de かう)"]],
      kanji: [
        { k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新しい（あたらしい）= novo" },
        { k: "聞", read: "き(く) (kun) ／ ブン・モン (on)", mean: "ouvir; perguntar", ex: "聞く（きく）= ouvir" }
      ],
      why: "新聞 = 新 (シン) + 聞 (ブン) = しんぶん. O kanji 聞 tem duas leituras on (ブン e モン), mas em 新聞 usa-se ぶん (com dakuten).",
      opts: ["しんふん — 聞 aqui é ぶん (com dakuten), não ふん.", "しんぶん（新聞）= jornal ✔", "じんぶん — 新 não tem dakuten: é しん.", "しんもん — モン é outra leitura on de 聞; em 新聞 usa-se ぶん."]
    },
    tags: ["新聞", "composto"]
  },
  {
    id: "kr-c-031", type: "kanji_reading",
    q: "[[今日]]は とても あついですね。",
    options: ["きょ", "いまひ", "きょう", "きのう"], answer: 2,
    exp: {
      pt: "Hoje está muito quente, né?",
      parts: [["今日（きょう）", "hoje (leitura especial)"], ["は", "partícula de tópico"], ["とても", "muito"], ["あつい", "quente (adjetivo-い)"], ["ですね", "é/está, não é? (busca concordância)"]],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン・キン (on)", mean: "agora", ex: "今月（こんげつ）= este mês" },
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia; sol", ex: "毎日（まいにち）= todos os dias" }
      ],
      why: "今日 tem leitura especial (jukujikun): きょう, com vogal longa (きょう). A palavra inteira recebe uma leitura própria, sem usar as leituras isoladas de 今 e 日. Da mesma família: 明日 (あした), 昨日 (きのう), 今年 (ことし).",
      opts: ["きょ — falta a vogal longa: o correto é きょう.", "いまひ — junta as leituras kun de 今 (いま) e 日 (ひ); não existe.", "きょう（今日）= hoje ✔ (leitura especial)", "きのう（昨日）= ontem — outra palavra e outros kanji."]
    },
    tags: ["今日", "leitura especial"]
  },
  {
    id: "kr-c-032", type: "kanji_reading",
    q: "えいがかんの きっぷは [[大人]] ひとり 1800えんです。",
    options: ["おおにん", "おおひと", "だいじん", "おとな"], answer: 3,
    exp: {
      pt: "O ingresso do cinema custa 1.800 ienes por adulto.",
      parts: [["えいがかんの", "do cinema"], ["きっぷ", "ingresso, bilhete"], ["は", "partícula de tópico"], ["大人（おとな）", "adulto"], ["ひとり", "uma pessoa, por pessoa"], ["1800えんです", "são 1.800 ienes"]],
      kanji: [
        { k: "大", read: "おお(きい) (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大学（だいがく）= universidade" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "外国人（がいこくじん）= estrangeiro" }
      ],
      why: "大人 tem leitura ESPECIAL (jukujikun): おとな. A palavra inteira é lida de uma vez, sem seguir as leituras de cada kanji. Outras leituras especiais do N5: 今日 きょう, 明日 あした, 一人 ひとり, 二人 ふたり, 上手 じょうず, 時計 とけい. O oposto é 子ども (こども).",
      opts: ["おおにん — junta leituras de cada kanji; não existe.", "おおひと — junta leituras kun; não existe.", "だいじん（大臣）= ministro — outra palavra, outro kanji (臣).", "おとな（大人）= adulto ✔ (leitura especial)"]
    },
    tags: ["大人", "leitura especial"]
  },
  {
    id: "kr-c-033", type: "kanji_reading",
    q: "この [[時計]]は ちちに もらいました。",
    options: ["じけい", "とけい", "どけい", "ときけい"], answer: 1,
    exp: {
      pt: "Este relógio, eu ganhei do meu pai.",
      parts: [["この", "este"], ["時計（とけい）", "relógio"], ["は", "partícula de tópico"], ["ちちに", "do (meu) pai (に = de quem se recebe)"], ["もらいました", "recebi, ganhei"]],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "tempo, hora", ex: "時間（じかん）= tempo, horas" },
        { k: "計", read: "はか(る) (kun) ／ ケイ (on)", mean: "medir (kanji fora da lista N5)", ex: "時計（とけい）= relógio" }
      ],
      why: "時計 tem leitura especial: とけい. Não é じけい (como em 時間 じかん) nem ときけい. É uma das leituras irregulares que caem muito no N5 — memorize a palavra inteira.",
      opts: ["じけい — usa a leitura on ジ, mas 時計 tem leitura especial.", "とけい（時計）= relógio ✔ (leitura especial)", "どけい — não há dakuten; é と.", "ときけい — junta とき + けい; não existe."]
    },
    tags: ["時計", "leitura especial"]
  },
  {
    id: "kr-c-034", type: "kanji_reading",
    q: "マリアさんは ピアノが とても [[上手]]です。",
    options: ["じょうず", "うえて", "じょうて", "しょうず"], answer: 0,
    exp: {
      pt: "A Maria toca piano muito bem (é muito boa no piano).",
      parts: [["マリアさん", "Maria"], ["は", "partícula de tópico"], ["ピアノ", "piano"], ["が", "partícula: marca aquilo em que se é bom (～が上手)"], ["とても", "muito"], ["上手（じょうず）", "habilidoso, bom em (adjetivo-な)"], ["です", "é"]],
      kanji: [
        { k: "上", read: "うえ・あ(がる) (kun) ／ ジョウ (on)", mean: "em cima, acima", ex: "上（うえ）= em cima" },
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "手紙（てがみ）= carta" }
      ],
      why: "上手 lê-se じょうず (leitura especial: 手 vira ず). É adjetivo-な e usa a estrutura 「(pessoa)は (coisa)が 上手です」. O oposto é 下手 (へた), também com leitura especial.",
      opts: ["じょうず（上手）= habilidoso, bom em ✔", "うえて — junta as leituras kun de cada kanji; não existe.", "じょうて — 手 aqui tem a leitura especial ず, não て.", "しょうず — falta o dakuten; o correto é じょう."]
    },
    tags: ["上手", "leitura especial"]
  }
);

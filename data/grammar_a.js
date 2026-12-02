window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "gr-a-001",
    type: "grammar",
    q: "{毎朝|まいあさ} {新聞|しんぶん}（　）{読|よ}みます。",
    options: ["に", "で", "を", "が"],
    answer: 2,
    exp: {
      pt: "Todas as manhãs eu leio o jornal.",
      parts: [
        ["毎朝（まいあさ）", "todas as manhãs"],
        ["新聞（しんぶん）", "jornal"],
        ["を", "partícula de objeto direto"],
        ["読みます（よみます）", "leio (forma educada de 読む)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎日（まいにち）= todos os dias" },
        { k: "朝", read: "あさ (kun) ／ チョウ (on)", mean: "manhã", ex: "朝ごはん（あさごはん）= café da manhã" },
        { k: "新", read: "あたら-しい (kun) ／ シン (on)", mean: "novo", ex: "新しい（あたらしい）= novo" },
        { k: "聞", read: "き-く (kun) ／ ブン・モン (on)", mean: "ouvir / perguntar", ex: "聞く（きく）= ouvir" },
        { k: "読", read: "よ-む (kun) ／ ドク (on)", mean: "ler", ex: "本を読む（ほんをよむ）= ler um livro" }
      ],
      why: "O verbo transitivo 読みます（よみます, ler） exige a partícula を para marcar o objeto direto da ação (o que é lido).",
      opts: [
        "に: marca tempo, destino ou alvo, não o objeto direto de 読む.",
        "で: marca local de ação ou meio/instrumento, não o objeto direto.",
        "を: marca o objeto direto do verbo 読みます (ler o jornal). ✔",
        "が: marca o sujeito; aqui o jornal não é quem lê, mas o que é lido."
      ]
    },
    tags: ["を", "objeto direto"]
  },
  {
    id: "gr-a-002",
    type: "grammar",
    q: "つくえの {上|うえ}（　）じしょが あります。",
    options: ["に", "で", "を", "へ"],
    answer: 0,
    exp: {
      pt: "Há um dicionário em cima da escrivaninha.",
      parts: [
        ["つくえ", "escrivaninha / mesa de estudo"],
        ["の", "partícula de ligação (de)"],
        ["上（うえ）", "em cima / parte superior"],
        ["に", "partícula de lugar de existência"],
        ["じしょ", "dicionário"],
        ["が", "partícula de sujeito (com あります)"],
        ["あります", "há / existe (para coisas inanimadas)"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima / subir", ex: "上着（うわぎ）= casaco / jaqueta" }
      ],
      why: "Com os verbos de existência あります (coisas) e います (seres vivos), o local onde algo existe é sempre marcado pela partícula に — nunca で.",
      opts: [
        "に: marca o lugar onde algo existe com o verbo あります. ✔",
        "で: marca o local onde uma ação acontece, não de existência com あります.",
        "を: marca objeto direto ou espaço percorrido, não lugar de existência.",
        "へ: indica direção de movimento (para), incompatível com あります."
      ]
    },
    tags: ["に", "lugar de existência", "あります"]
  },
  {
    id: "gr-a-003",
    type: "grammar",
    q: "きのう としょかん（　）べんきょうしました。",
    options: ["に", "を", "へ", "で"],
    answer: 3,
    exp: {
      pt: "Ontem eu estudei na biblioteca.",
      parts: [
        ["きのう", "ontem"],
        ["としょかん", "biblioteca"],
        ["で", "partícula de local de ação"],
        ["べんきょうしました", "estudei (passado educado de べんきょうする)"]
      ],
      kanji: [],
      why: "Para indicar o lugar onde uma ação ativa ocorre (estudar, comer, trabalhar, ler), usa-se a partícula で (contraste clássico com に, usada para existência).",
      opts: [
        "に: indica lugar de existência (ある/いる) ou destino, não o palco de uma ação.",
        "を: marcaria o objeto direto, não o local onde se estudou.",
        "へ: indica direção de deslocamento (ir para), não local de estudo.",
        "で: marca o local onde a ação de estudar aconteceu. ✔"
      ]
    },
    tags: ["で", "local de ação"]
  },
  {
    id: "gr-a-004",
    type: "grammar",
    q: "A「ねこは どこ（　）いますか。」\nB「にわ（　）あそんで います。」",
    options: ["で／に", "に／で", "に／に", "で／で"],
    answer: 1,
    exp: {
      pt: "A: Onde está o gato?\nB: Está brincando no jardim.",
      parts: [
        ["ねこ", "gato"],
        ["は", "partícula de tópico"],
        ["どこ", "onde"],
        ["に", "local de existência (com います)"],
        ["いますか", "está? (seres vivos)"],
        ["にわ", "jardim / quintal"],
        ["で", "local de ação (com あそんでいます)"],
        ["あそんでいます", "está brincando (forma て + います)"]
      ],
      kanji: [],
      why: "Contraste clássico に × で: na primeira lacuna, います indica apenas existência/localização (usa に); na segunda, あそんでいます indica uma ação em andamento no local (usa で).",
      opts: [
        "で／に: invertido — います pede に e あそんでいます pede で.",
        "に／で: に com います (existência) e で com あそんでいます (local da ação). ✔",
        "に／に: a segunda lacuna exige で, pois 'brincar' é uma ação ativa.",
        "で／で: a primeira lacuna exige に, pois います expressa existência."
      ]
    },
    tags: ["に", "で", "dupla", "contraste に×で"]
  },
  {
    id: "gr-a-005",
    type: "grammar",
    q: "つくえの {上|うえ}（　）かばんを おいて、いす（　）すわりました。",
    options: ["に／に", "で／に", "に／で", "で／で"],
    answer: 0,
    exp: {
      pt: "Coloquei a bolsa em cima da mesa e me sentei na cadeira.",
      parts: [
        ["つくえの上（うえ）", "em cima da escrivaninha"],
        ["に", "ponto onde algo é colocado (com おく)"],
        ["かばん", "bolsa / pasta"],
        ["を", "partícula de objeto direto"],
        ["おいて", "coloquei e… (forma て de おく)"],
        ["いす", "cadeira"],
        ["に", "ponto onde se senta (com すわる)"],
        ["すわりました", "sentei-me (passado educado de すわる)"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima", ex: "机の上（つくえのうえ）= em cima da mesa" }
      ],
      why: "Verbos que indicam o ponto final onde algo ou alguém fica posicionado — como おく (colocar) e すわる (sentar-se) — usam a partícula に, e não で.",
      opts: [
        "に／に: tanto おく (colocar em) quanto すわる (sentar em) exigem に. ✔",
        "で／に: おく marca o ponto de destino do objeto com に, não で.",
        "に／で: すわる marca o assento de destino com に, não で.",
        "で／で: ambos os verbos pedem に para o ponto onde o objeto/corpo fica."
      ]
    },
    tags: ["に", "dupla", "おく", "すわる"]
  },
  {
    id: "gr-a-006",
    type: "grammar",
    q: "{私|わたし}は まいばん 11{時|じ}（　）ねます。",
    options: ["で", "を", "に", "が"],
    answer: 2,
    exp: {
      pt: "Eu vou dormir às 11 horas todas as noites.",
      parts: [
        ["私（わたし）", "eu"],
        ["は", "partícula de tópico"],
        ["まいばん", "todas as noites"],
        ["11時（じゅういちじ）", "11 horas"],
        ["に", "partícula de ponto específico no tempo"],
        ["ねます", "durmo / vou dormir (forma educada de ねる)"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu / privado", ex: "私たち（わたしたち）= nós" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora / tempo", ex: "時間（じかん）= tempo / hora" }
      ],
      why: "Expressões de tempo específico com número (horas, dias da semana, datas) usam に para marcar o momento exato da ação. Palavras relativas como まいばん não levam に.",
      opts: [
        "で: não marca horário específico de uma ação.",
        "を: marca objeto direto, não horário.",
        "に: marca o ponto específico no tempo (às 11 horas). ✔",
        "が: marca sujeito, não horário."
      ]
    },
    tags: ["に", "tempo específico"]
  },
  {
    id: "gr-a-007",
    type: "grammar",
    q: "{家|いえ}から {駅|えき}まで あるいて 15{分|ふん}（　）かかります。",
    options: ["ぐらい", "ごろ", "まで", "を"],
    answer: 0,
    exp: {
      pt: "De casa até a estação leva cerca de 15 minutos a pé.",
      parts: [
        ["家（いえ）", "casa"],
        ["から", "desde / de (ponto inicial)"],
        ["駅（えき）", "estação"],
        ["まで", "até (ponto final)"],
        ["あるいて", "andando / a pé (forma て de あるく)"],
        ["15分（じゅうごふん）", "15 minutos (duração)"],
        ["ぐらい", "aproximadamente (para duração ou quantidade)"],
        ["かかります", "leva / demora (tempo ou dinheiro)"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa / família", ex: "家族（かぞく）= família" },
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= em frente à estação" },
        { k: "分", read: "わ-かる (kun) ／ フン・プン・ブン (on)", mean: "minuto / parte", ex: "半分（はんぶん）= metade" }
      ],
      why: "Usa-se ぐらい (ou くらい) para quantidade ou duração aproximada (15 minutos). Já ごろ só pode ser usado com pontos no relógio/calendário (ex.: 3時ごろ), nunca com duração.",
      opts: [
        "ぐらい: indica aproximação de duração ou quantidade (cerca de 15 minutos). ✔",
        "ごろ: só indica ponto aproximado no tempo (como 'por volta das 3h'), nunca duração.",
        "まで: significa 'até', mas a frase indica duração total com かかります.",
        "を: かかります é intransitivo e não recebe objeto direto com を."
      ]
    },
    tags: ["ぐらい", "ごろ", "duração"]
  },
  {
    id: "gr-a-008",
    type: "grammar",
    q: "あした 3{時|じ}（　）あなたの {家|いえ}へ {行|い}きます。",
    options: ["で", "を", "ごろ", "と"],
    answer: 2,
    exp: {
      pt: "Amanhã irei à sua casa por volta das 3 horas.",
      parts: [
        ["あした", "amanhã"],
        ["3時（さんじ）", "3 horas"],
        ["ごろ", "por volta de (horário aproximado)"],
        ["あなたの家（いえ）", "sua casa"],
        ["へ", "partícula de direção (para)"],
        ["行きます（いきます）", "irei (forma educada de 行く)"]
      ],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora / tempo", ex: "何時（なんじ）= que horas" },
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家に帰る（いえにかえる）= voltar para casa" },
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "旅行（りょこう）= viagem" }
      ],
      why: "ごろ liga-se a um ponto específico no tempo (como 3時, 10月, 日曜日) para expressar 'por volta de'. Ao contrário de ぐらい (duração/quantidade), ごろ marca um momento aproximado.",
      opts: [
        "で: não expressa horário aproximado.",
        "を: marca objeto direto, não horário.",
        "ごろ: expressa momento aproximado ('por volta das 3 horas'). ✔",
        "と: significa 'com' ou 'e', sem sentido após um horário."
      ]
    },
    tags: ["ごろ", "tempo aproximado"]
  },
  {
    id: "gr-a-009",
    type: "grammar",
    q: "{毎日|まいにち} {電車|でんしゃ}（　）{会社|かいしゃ}へ {行|い}きます。",
    options: ["に", "を", "が", "で"],
    answer: 3,
    exp: {
      pt: "Todos os dias vou para a empresa de trem.",
      parts: [
        ["毎日（まいにち）", "todos os dias"],
        ["電車（でんしゃ）", "trem"],
        ["で", "partícula de meio de transporte"],
        ["会社（かいしゃ）", "empresa"],
        ["へ", "partícula de direção (para)"],
        ["行きます（いきます）", "vou"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia / sol", ex: "日曜日（にちようび）= domingo" },
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電話（でんわ）= telefone" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro / veículo", ex: "自転車（じてんしゃ）= bicicleta" },
        { k: "会", read: "あ-う (kun) ／ カイ (on)", mean: "encontrar / reunião", ex: "会う（あう）= encontrar" },
        { k: "社", read: "シャ (on)", mean: "empresa / sociedade", ex: "会社員（かいしゃいん）= funcionário de empresa" },
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "旅行（りょこう）= viagem" }
      ],
      why: "A partícula で indica o meio de transporte usado para se deslocar com verbos como 行きます, 来ます e 帰ります (ex.: 電車で = de trem).",
      opts: [
        "に: usaria-se com のります (subir no trem), não como meio de transporte com 行きます.",
        "を: usaria-se com おります (descer do trem), não com 行きます.",
        "が: marca sujeito, não meio de transporte.",
        "で: marca o meio de transporte ('de trem'). ✔"
      ]
    },
    tags: ["で", "meio de transporte"]
  },
  {
    id: "gr-a-010",
    type: "grammar",
    q: "{駅|えき}で ちかてつ（　）のりました。",
    options: ["を", "に", "で", "と"],
    answer: 1,
    exp: {
      pt: "Peguei o metrô na estação.",
      parts: [
        ["駅（えき）", "estação"],
        ["で", "local onde a ação aconteceu"],
        ["ちかてつ", "metrô"],
        ["に", "partícula exigida pelo verbo のる (embarcar)"],
        ["のりました", "embarquei / peguei (passado educado de のる)"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "東京駅（とうきょうえき）= Estação de Tóquio" }
      ],
      why: "O verbo のります (embarcar/subir em um veículo) exige a partícula に para indicar o transporte — contraste clássico com おります (descer), que exige を.",
      opts: [
        "を: usa-se com おります (descer do transporte), não com のります.",
        "に: partícula correta para embarcar em um veículo com のります. ✔",
        "で: indica meio de transporte com 行く/来る, mas のります pede に.",
        "と: significa 'com', não indica o veículo em que se embarca."
      ]
    },
    tags: ["に", "のる", "contraste に×を"]
  },
  {
    id: "gr-a-011",
    type: "grammar",
    q: "びょういんの {前|まえ}で バス（　）おります。",
    options: ["を", "に", "で", "へ"],
    answer: 0,
    exp: {
      pt: "Vou descer do ônibus em frente ao hospital.",
      parts: [
        ["びょういん", "hospital"],
        ["の前（まえ）", "em frente a"],
        ["で", "local onde a ação acontece"],
        ["バス", "ônibus"],
        ["を", "partícula de ponto de saída/desembarque (com おりる)"],
        ["おります", "desço (forma educada de おりる)"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente / antes", ex: "午前（ごぜん）= manhã (a.m.)" }
      ],
      why: "Com verbos de saída ou separação de um lugar/veículo, como おります (descer de) e 出ます (sair de), usa-se a partícula を — ao contrário de のります e 入ります, que usam に.",
      opts: [
        "を: marca o veículo do qual se desce com o verbo おります. ✔",
        "に: usa-se com のります (embarcar), não com おります (descer).",
        "で: marca o local da ação (já usado em びょういんの前で), não o veículo de desembarque.",
        "へ: indica direção de chegada, oposto ao sentido de descer."
      ]
    },
    tags: ["を", "おりる", "contraste に×を"]
  },
  {
    id: "gr-a-012",
    type: "grammar",
    q: "いつも この はし（　）わたって {学校|がっこう}へ {行|い}きます。",
    options: ["に", "で", "へ", "を"],
    answer: 3,
    exp: {
      pt: "Eu sempre atravesso esta ponte para ir à escola.",
      parts: [
        ["いつも", "sempre"],
        ["この", "esta"],
        ["はし", "ponte"],
        ["を", "partícula de espaço atravessado/percorrido"],
        ["わたって", "atravessando (forma て de わたる)"],
        ["学校（がっこう）", "escola"],
        ["へ", "partícula de direção"],
        ["行きます（いきます）", "vou"]
      ],
      kanji: [
        { k: "学", read: "まな-ぶ (kun) ／ ガク (on)", mean: "estudar / ciência", ex: "大学（だいがく）= universidade" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "高校（こうこう）= ensino médio" },
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "銀行（ぎんこう）= banco" }
      ],
      why: "Com verbos de deslocamento através de um espaço — como わたる (atravessar), あるく (caminhar por), さんぽする (passear por), まがる (virar em) — usa-se を para o local percorrido.",
      opts: [
        "に: indica destino final, não o caminho que se atravessa.",
        "で: não se usa com わたる para indicar a ponte atravessada.",
        "へ: indica direção de movimento, não funciona com わたる.",
        "を: marca o espaço atravessado pelo verbo de movimento わたる. ✔"
      ]
    },
    tags: ["を", "movimento", "わたる"]
  },
  {
    id: "gr-a-013",
    type: "grammar",
    q: "{電気|でんき}を けしてから、へや（　）{出|で}て ください。",
    options: ["に", "を", "で", "と"],
    answer: 1,
    exp: {
      pt: "Depois de apagar a luz, por favor saia do quarto.",
      parts: [
        ["電気（でんき）", "luz / eletricidade"],
        ["を", "objeto direto"],
        ["けしてから", "depois de apagar (forma て de けす + から)"],
        ["へや", "quarto / sala"],
        ["を", "ponto de partida/saída (com 出る)"],
        ["出てください（でてください）", "por favor, saia"]
      ],
      kanji: [
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電車（でんしゃ）= trem" },
        { k: "気", read: "キ・ケ (on)", mean: "espírito / ar / energia", ex: "元気（げんき）= bem / saudável" },
        { k: "出", read: "で-る・だ-す (kun) ／ シュツ (on)", mean: "sair / tirar", ex: "出口（でぐち）= saída" }
      ],
      why: "O verbo 出ます（でます, sair） usa a partícula を para marcar o lugar de onde se sai (ex.: 家を出る, へやを出る).",
      opts: [
        "に: indicaria o destino para onde se sai (ex.: 外に出る = sair para fora), não o quarto que se deixa.",
        "を: marca o lugar de saída com o verbo 出ます (sair do quarto). ✔",
        "で: marca local onde uma ação ocorre, não o ponto de partida de 出る.",
        "と: significa 'com', sem sentido aqui."
      ]
    },
    tags: ["を", "出る", "ponto de partida"]
  },
  {
    id: "gr-a-014",
    type: "grammar",
    q: "よる 9{時|じ}ごろ おふろ（　）{入|はい}ります。",
    options: ["を", "で", "に", "が"],
    answer: 2,
    exp: {
      pt: "À noite, por volta das 9 horas, eu tomo banho de banheira.",
      parts: [
        ["よる", "noite"],
        ["9時ごろ（くじごろ）", "por volta das 9 horas"],
        ["おふろ", "banho / banheira"],
        ["に", "destino/entrada (com 入る)"],
        ["入ります（はいります）", "entro (おふろに入る = tomar banho)"]
      ],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora", ex: "一時（いちじ）= 1 hora" },
        { k: "入", read: "はい-る・い-れる (kun) ／ ニュウ (on)", mean: "entrar / colocar", ex: "入口（いりぐち）= entrada" }
      ],
      why: "O verbo 入ります（はいります, entrar） é intransitivo e exige a partícula に para indicar o local onde se entra (ex.: おふろに入る, へやに入る).",
      opts: [
        "を: usa-se com 出ます (sair), não com 入ります (entrar).",
        "で: marca local de ação, mas 入ります pede o destino da entrada com に.",
        "に: marca o lugar onde se entra com 入ります. ✔",
        "が: marca o sujeito; aqui おふろ é o lugar em que se entra."
      ]
    },
    tags: ["に", "入る", "contraste に×を"]
  },
  {
    id: "gr-a-015",
    type: "grammar",
    q: "{来年|らいねん} {国|くに}（　）{帰|かえ}ります。",
    options: ["を", "で", "へ", "が"],
    answer: 2,
    exp: {
      pt: "No ano que vem vou voltar para o meu país.",
      parts: [
        ["来年（らいねん）", "ano que vem"],
        ["国（くに）", "país (terra natal)"],
        ["へ", "partícula de direção (para)"],
        ["帰ります（かえります）", "volto (para casa / país de origem)"]
      ],
      kanji: [
        { k: "来", read: "く-る (kun) ／ ライ (on)", mean: "vir / próximo", ex: "来週（らいしゅう）= semana que vem" },
        { k: "年", read: "とし (kun) ／ ネン (on)", mean: "ano", ex: "今年（ことし）= este ano" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "外国（がいこく）= país estrangeiro" },
        { k: "帰", read: "かえ-る (kun) ／ キ (on)", mean: "voltar para casa", ex: "帰る（かえる）= voltar" }
      ],
      why: "Com verbos de deslocamento (行く, 来る, 帰る), a direção do movimento é marcada por へ (lida 'e') ou に. Entre as opções, apenas へ indica direção.",
      opts: [
        "を: indica saída ou espaço percorrido, não o destino de 帰ります.",
        "で: indica local de ação ou meio de transporte, não destino.",
        "へ: indica a direção do deslocamento com 帰ります (voltar para o país). ✔",
        "が: marca sujeito, não direção."
      ]
    },
    tags: ["へ", "direção", "帰る"]
  },
  {
    id: "gr-a-016",
    type: "grammar",
    q: "きのう {駅|えき}の {前|まえ}で {先生|せんせい}（　）{会|あ}いました。",
    options: ["に", "を", "で", "へ"],
    answer: 0,
    exp: {
      pt: "Ontem encontrei o professor em frente à estação.",
      parts: [
        ["きのう", "ontem"],
        ["駅の前（えきのまえ）", "em frente à estação"],
        ["で", "local onde a ação ocorreu"],
        ["先生（せんせい）", "professor(a)"],
        ["に", "alvo do verbo 会う (encontrar alguém)"],
        ["会いました（あいました）", "encontrei (passado educado de 会う)"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= em frente à estação" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente / antes", ex: "午前（ごぜん）= manhã (a.m.)" },
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "antes / anterior", ex: "先週（せんしゅう）= semana passada" },
        { k: "生", read: "い-きる・う-まれる (kun) ／ セイ (on)", mean: "vida / nascer", ex: "学生（がくせい）= estudante" },
        { k: "会", read: "あ-う (kun) ／ カイ (on)", mean: "encontrar", ex: "会社（かいしゃ）= empresa" }
      ],
      why: "Embora em português 'encontrar alguém' seja objeto direto, em japonês o verbo 会います（あいます） exige a partícula に para a pessoa encontrada — nunca を.",
      opts: [
        "に: partícula exigida pelo verbo 会います para indicar quem foi encontrado. ✔",
        "を: erro muito comum por influência do português; 会います não aceita を.",
        "で: marca local ou meio, não a pessoa que se encontra.",
        "へ: indica direção de deslocamento ('para'), não funciona com 会います."
      ]
    },
    tags: ["に", "会う", "contraste に×を"]
  },
  {
    id: "gr-a-017",
    type: "grammar",
    q: "たんじょうびに いもうと（　）とけいを あげました。",
    options: ["を", "で", "から", "に"],
    answer: 3,
    exp: {
      pt: "No aniversário, dei um relógio para a minha irmã mais nova.",
      parts: [
        ["たんじょうび", "aniversário"],
        ["に", "tempo específico (no dia do aniversário)"],
        ["いもうと", "irmã mais nova"],
        ["に", "destinatário da ação (para quem)"],
        ["とけい", "relógio"],
        ["を", "objeto direto (o que foi dado)"],
        ["あげました", "dei (passado educado de あげる)"]
      ],
      kanji: [],
      why: "Com verbos de transferência direcionados a outra pessoa — como あげる (dar), かす (emprestar), おしえる (ensinar) — o destinatário é marcado pela partícula に.",
      opts: [
        "を: já marca o objeto dado (とけいを); não pode marcar o destinatário.",
        "で: indica local ou instrumento, não quem recebe o presente.",
        "から: indica origem ('de alguém'), usado com もらいました (receber), não com あげました (dar).",
        "に: marca o destinatário do verbo あげました ('para a irmã mais nova'). ✔"
      ]
    },
    tags: ["に", "destinatário", "あげる"]
  },
  {
    id: "gr-a-018",
    type: "grammar",
    q: "この カメラは おじいさん（　）もらいました。",
    options: ["を", "から", "で", "へ"],
    answer: 1,
    exp: {
      pt: "Ganhei esta câmera do meu avô.",
      parts: [
        ["この カメラ", "esta câmera"],
        ["は", "partícula de tópico"],
        ["おじいさん", "avô"],
        ["から", "de (origem / quem deu)"],
        ["もらいました", "recebi / ganhei (passado educado de もらう)"]
      ],
      kanji: [],
      why: "Com verbos de recebimento — como もらう (receber/ganhar), かりる (pegar emprestado) e ならう (aprender com) — a pessoa de quem se recebe é marcada por から (ou に).",
      opts: [
        "を: marca o objeto recebido, não a pessoa de quem se recebeu.",
        "から: marca a origem / pessoa de quem se recebeu algo com もらいました. ✔",
        "で: indica local ou meio, não o remetente/doador.",
        "へ: indica direção ('para'), sentido oposto a 'receber de'."
      ]
    },
    tags: ["から", "origem", "もらう"]
  },
  {
    id: "gr-a-019",
    type: "grammar",
    q: "ぎんこうは 9{時|じ}（　）3{時|じ}（　）です。",
    options: ["まで／から", "に／で", "から／まで", "で／に"],
    answer: 2,
    exp: {
      pt: "O banco funciona das 9 horas até as 3 horas.",
      parts: [
        ["ぎんこう", "banco (instituição financeira)"],
        ["は", "partícula de tópico"],
        ["9時（くじ）", "9 horas"],
        ["から", "a partir de / das (início)"],
        ["3時（さんじ）", "3 horas"],
        ["まで", "até (término)"],
        ["です", "é (cópula educada)"]
      ],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora / tempo", ex: "三時（さんじ）= 3 horas" }
      ],
      why: "O par から…まで expressa intervalo de tempo ou espaço: から marca o ponto inicial ('das 9h') e まで marca o ponto final ('até as 3h').",
      opts: [
        "まで／から: ordem invertida ('até 9h desde 3h' não faz sentido aqui).",
        "に／で: に e で não formam intervalo de horário de funcionamento.",
        "から／まで: par clássico para início e término ('das 9h até as 3h'). ✔",
        "で／に: inadequado para indicar horário de abertura e fechamento."
      ]
    },
    tags: ["から", "まで", "dupla"]
  },
  {
    id: "gr-a-020",
    type: "grammar",
    q: "{家|いえ}から {学校|がっこう}（　）じてんしゃで 20{分|ぷん}です。",
    options: ["まで", "から", "で", "に"],
    answer: 0,
    exp: {
      pt: "De casa até a escola são 20 minutos de bicicleta.",
      parts: [
        ["家（いえ）", "casa"],
        ["から", "de / a partir de (ponto de partida)"],
        ["学校（がっこう）", "escola"],
        ["まで", "até (ponto de chegada)"],
        ["じてんしゃで", "de bicicleta (meio de transporte)"],
        ["20分（にじゅっぷん）", "20 minutos"],
        ["です", "é / são"]
      ],
      kanji: [
        { k: "家", read: "いえ (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" },
        { k: "学", read: "まな-ぶ (kun) ／ ガク (on)", mean: "estudar", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" },
        { k: "分", read: "フン・プン (on)", mean: "minuto", ex: "十分（じゅっぷん）= 10 minutos" }
      ],
      why: "Para expressar distância ou tempo de percurso entre dois lugares, usa-se o par Aから Bまで ('de A até B'). Note a leitura com sokuon: 20分 = にじゅっぷん.",
      opts: [
        "まで: fecha o par com から, indicando o destino final do trajeto ('até a escola'). ✔",
        "から: repetiria o ponto de partida sem indicar o ponto final.",
        "で: indica meio ou local de ação, não o limite final do percurso.",
        "に: não forma o par de distância/percurso com から…20分です."
      ]
    },
    tags: ["まで", "から", "espaço"]
  },
  {
    id: "gr-a-021",
    type: "grammar",
    q: "リーさんは ギター（　）とても {上手|じょうず}です。",
    options: ["を", "が", "に", "で"],
    answer: 1,
    exp: {
      pt: "O(A) Sr.(a) Lee toca violão muito bem.",
      parts: [
        ["リーさん", "Sr./Sra. Lee"],
        ["は", "partícula de tópico"],
        ["ギター", "violão / guitarra"],
        ["が", "partícula de objeto de habilidade (com 上手)"],
        ["とても", "muito"],
        ["上手です（じょうずです）", "é bom / habilidoso (adjetivo-な)"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "acima / superior", ex: "上手（じょうず）= habilidoso (leitura especial)" },
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "下手（へた）= sem jeito / ruim em algo" }
      ],
      why: "Adjetivos e verbos de habilidade ou preferência — como 上手（じょうず）, 下手（へた）, 好き（すき）, わかる, できる — marcam seu objeto com が, nunca を.",
      opts: [
        "を: não se usa com adjetivos como 上手です.",
        "が: marca a habilidade em que a pessoa é boa com 上手です. ✔",
        "に: não se usa para ligar o objeto de habilidade a 上手です.",
        "で: não marca o objeto de 上手です."
      ]
    },
    tags: ["が", "上手", "contraste が×を"]
  },
  {
    id: "gr-a-022",
    type: "grammar",
    q: "{新|あたら}しい セーター（　）ほしいです。",
    options: ["を", "に", "が", "で"],
    answer: 2,
    exp: {
      pt: "Eu quero um suéter novo.",
      parts: [
        ["新しい（あたらしい）", "novo (adjetivo-い)"],
        ["セーター", "suéter / blusa de frio"],
        ["が", "partícula que marca o objeto desejado com ほしい"],
        ["ほしいです", "quero / desejo (adjetivo-い)"]
      ],
      kanji: [
        { k: "新", read: "あたら-しい (kun) ／ シン (on)", mean: "novo", ex: "新聞（しんぶん）= jornal" }
      ],
      why: "O adjetivo-い ほしい (querer um objeto) exige a partícula が para indicar a coisa desejada — nunca を.",
      opts: [
        "を: ほしい é um adjetivo-い, não um verbo transitivo, portanto não aceita を.",
        "に: indica tempo, lugar ou alvo, não o objeto desejado com ほしい.",
        "が: marca corretamente o objeto desejado com ほしいです. ✔",
        "で: indica meio ou local de ação, incompatível com ほしい."
      ]
    },
    tags: ["が", "ほしい", "contraste が×を"]
  },
  {
    id: "gr-a-023",
    type: "grammar",
    q: "A「だれ（　）この ケーキを つくりましたか。」\nB「あねが つくりました。」",
    options: ["が", "は", "を", "に"],
    answer: 0,
    exp: {
      pt: "A: Quem fez este bolo?\nB: Minha irmã mais velha fez.",
      parts: [
        ["だれ", "quem (pronome interrogativo)"],
        ["が", "partícula de sujeito (obrigatória após interrogativo)"],
        ["この ケーキ", "este bolo"],
        ["を", "objeto direto"],
        ["つくりましたか", "fez? (passado educado de つくる)"],
        ["あね", "minha irmã mais velha"],
        ["が", "sujeito (identificando a resposta)"]
      ],
      kanji: [],
      why: "Regra fundamental do contraste は × が: palavras interrogativas (だれ, なに, どれ, どの人) como sujeito NUNCA recebem は; elas exigem sempre が (e a resposta também usa が).",
      opts: [
        "が: obrigatória após pronomes interrogativos como sujeito (だれが). ✔",
        "は: agramatical após palavra interrogativa como sujeito (não existe だれは).",
        "を: o objeto direto já é ケーキを; だれ é quem realizou a ação.",
        "に: não marca o agente que fez o bolo."
      ]
    },
    tags: ["が", "contraste が×は", "interrogativo"]
  },
  {
    id: "gr-a-024",
    type: "grammar",
    q: "にくは {食|た}べますが、{魚|さかな}（　）{食|た}べません。",
    options: ["が", "に", "で", "は"],
    answer: 3,
    exp: {
      pt: "Carne eu como, mas peixe não como.",
      parts: [
        ["にく", "carne"],
        ["は", "partícula de contraste (substituindo を)"],
        ["食べます（たべます）", "como"],
        ["が", "mas (conjunção adversativa)"],
        ["魚（さかな）", "peixe"],
        ["は", "partícula de contraste (substituindo を)"],
        ["食べません（たべません）", "não como"]
      ],
      kanji: [
        { k: "食", read: "た-べる (kun) ／ ショク (on)", mean: "comer", ex: "食べ物（たべもの）= comida" },
        { k: "魚", read: "さかな (kun) ／ ギョ (on)", mean: "peixe", ex: "金魚（きんぎょ）= peixinho dourado" }
      ],
      why: "Quando contrastamos dois elementos ('como X, mas não como Y'), a partícula は substitui を em ambos os itens (にくは…, 魚は…), destacando o contraste.",
      opts: [
        "が: não substitui を no objeto direto de 食べません.",
        "に: não marca o alimento consumido.",
        "で: indica meio ou local, não o alimento.",
        "は: partícula de contraste em paralelo com にくは (substituindo を). ✔"
      ]
    },
    tags: ["は", "contraste", "contraste が×は"]
  },
  {
    id: "gr-a-025",
    type: "grammar",
    q: "この まち（　）{人|ひと}（　）{多|おお}いです。",
    options: ["が／は", "は／が", "を／が", "に／を"],
    answer: 1,
    exp: {
      pt: "Esta cidade tem muita gente (lit.: quanto a esta cidade, há muitas pessoas).",
      parts: [
        ["この まち", "esta cidade"],
        ["は", "tópico principal da frase"],
        ["人（ひと）", "pessoas / gente"],
        ["が", "sujeito do adjetivo 多い"],
        ["多いです（おおいです）", "são muitos / há muitos (adjetivo-い)"]
      ],
      kanji: [
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "日本人（にほんじん）= japonês" },
        { k: "多", read: "おお-い (kun) ／ タ (on)", mean: "muito / numeroso", ex: "多い（おおい）= numeroso" }
      ],
      why: "Estrutura clássica 「Aは Bが + adjetivo」 (como ぞうは はなが 長いです): は apresenta o tópico amplo (このまち) e が marca o elemento específico descrito pelo adjetivo (人が多い).",
      opts: [
        "が／は: inverte tópico e sujeito do atributo, soando não natural sem contexto especial.",
        "は／が: padrão clássico de tópico (このまちは) + sujeito do adjetivo (人が多い). ✔",
        "を／が: を não pode marcar o tópico 'esta cidade'.",
        "に／を: 多い é um adjetivo-い e não aceita objeto direto com を."
      ]
    },
    tags: ["は", "が", "dupla", "contraste が×は"]
  },
  {
    id: "gr-a-026",
    type: "grammar",
    q: "この レストランは ちょっと {高|たか}いです（　）、とても おいしいです。",
    options: ["から", "か", "が", "と"],
    answer: 2,
    exp: {
      pt: "Este restaurante é um pouco caro, mas é muito gostoso.",
      parts: [
        ["この レストラン", "este restaurante"],
        ["は", "partícula de tópico"],
        ["ちょっと", "um pouco"],
        ["高いです（たかいです）", "é caro"],
        ["が", "mas / porém (conjunção entre orações)"],
        ["とても", "muito"],
        ["おいしいです", "é gostoso"]
      ],
      kanji: [
        { k: "高", read: "たか-い (kun) ／ コウ (on)", mean: "alto / caro", ex: "高い山（たかいやま）= montanha alta" }
      ],
      why: "No fim de uma oração (antes da vírgula), が funciona como conjunção adversativa ('mas', 'porém'), ligando duas ideias contrastantes: ser caro × ser gostoso.",
      opts: [
        "から: indica causa ('porque'), o que quebraria o contraste ('porque é caro, é gostoso').",
        "か: marca pergunta ou alternativa, não conecta duas frases contrastantes assim.",
        "が: conecta duas orações com ideia de contraste ('é um pouco caro, mas é muito gostoso'). ✔",
        "と: conecta substantivos ('e' / 'com'), não segue です como conjunção adversativa."
      ]
    },
    tags: ["が", "conjunção adversativa"]
  },
  {
    id: "gr-a-027",
    type: "grammar",
    q: "あたまが いたいです（　）、{今日|きょう}は はやく {帰|かえ}ります。",
    options: ["から", "が", "まで", "より"],
    answer: 0,
    exp: {
      pt: "Porque estou com dor de cabeça, hoje vou voltar cedo para casa.",
      parts: [
        ["あたま", "cabeça"],
        ["が", "sujeito da sensação física"],
        ["いたいです", "dói / está doendo (adjetivo-い)"],
        ["から", "porque / por isso (conjunção causal)"],
        ["今日（きょう）", "hoje"],
        ["は", "tópico/contraste (hoje, diferente dos outros dias)"],
        ["はやく", "cedo (advérbio de はやい)"],
        ["帰ります（かえります）", "volto para casa"]
      ],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今月（こんげつ）= este mês" },
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia", ex: "今日（きょう）= hoje (leitura especial)" },
        { k: "帰", read: "かえ-る (kun) ／ キ (on)", mean: "voltar para casa", ex: "家に帰る（いえにかえる）= ir para casa" }
      ],
      why: "Após uma oração terminada em です/ます (ou forma simples), から funciona como conjunção causal: 「[motivo]から、[consequência]」 ('como estou com dor de cabeça, volto cedo').",
      opts: [
        "から: indica o motivo/causa da segunda oração ('porque dói a cabeça, volto cedo'). ✔",
        "が: indica contraste ('mas'), contradizendo a relação lógica de causa e efeito.",
        "まで: indica limite ('até'), não une motivo e consequência após です.",
        "より: indica comparação ('mais que'), não conecta orações causais."
      ]
    },
    tags: ["から", "conjunção causal"]
  },
  {
    id: "gr-a-028",
    type: "grammar",
    q: "この かみに ボールペン（　）{名前|なまえ}を {書|か}いて ください。",
    options: ["を", "に", "が", "で"],
    answer: 3,
    exp: {
      pt: "Por favor, escreva seu nome neste papel com caneta esferográfica.",
      parts: [
        ["この かみ", "este papel"],
        ["に", "superfície onde se escreve"],
        ["ボールペン", "caneta esferográfica"],
        ["で", "partícula de instrumento / ferramenta"],
        ["名前（なまえ）", "nome"],
        ["を", "objeto direto"],
        ["書いてください（かいてください）", "por favor, escreva (forma て de 書く + ください)"]
      ],
      kanji: [
        { k: "名", read: "な (kun) ／ メイ (on)", mean: "nome", ex: "有名（ゆうめい）= famoso" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente / antes", ex: "名前（なまえ）= nome" },
        { k: "書", read: "か-く (kun) ／ ショ (on)", mean: "escrever", ex: "辞書（じしょ）= dicionário" }
      ],
      why: "A partícula で indica o instrumento, ferramenta ou meio (incluindo idiomas, como 日本語で) utilizado para realizar uma ação (ex.: ボールペンで書く, はしで食べる).",
      opts: [
        "を: o objeto direto já é 名前を; ボールペン é a ferramenta, não o que é escrito.",
        "に: marca a superfície onde se escreve (かみに), não a ferramenta.",
        "が: marca sujeito, não ferramenta.",
        "で: marca o instrumento usado para escrever ('com caneta'). ✔"
      ]
    },
    tags: ["で", "instrumento"]
  },
  {
    id: "gr-a-029",
    type: "grammar",
    q: "スポーツの {中|なか}（　）サッカーが いちばん たのしいです。",
    options: ["に", "で", "を", "と"],
    answer: 1,
    exp: {
      pt: "Entre os esportes, o futebol é o mais divertido.",
      parts: [
        ["スポーツ", "esportes"],
        ["の中（なか）", "dentro / entre (o grupo)"],
        ["で", "partícula de escopo/conjunto do superlativo"],
        ["サッカー", "futebol"],
        ["が", "sujeito destacado no superlativo"],
        ["いちばん", "o mais (superlativo)"],
        ["たのしいです", "é divertido (adjetivo-い)"]
      ],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro / meio", ex: "中国（ちゅうごく）= China" }
      ],
      why: "Em frases superlativas com いちばん ('o mais'), o grupo ou categoria de referência é sempre marcado por で (ex.: クラスで いちばん, スポーツの中で いちばん).",
      opts: [
        "に: marca localização física de existência, não o escopo de comparação com いちばん.",
        "で: marca o conjunto dentro do qual se faz o superlativo ('entre os esportes'). ✔",
        "を: marca objeto direto, incompatível com 中 e いちばん.",
        "と: significa 'e' / 'com', não indica o grupo de referência do superlativo."
      ]
    },
    tags: ["で", "superlativo", "いちばん"]
  },
  {
    id: "gr-a-030",
    type: "grammar",
    q: "この りんごは 3つ（　）500{円|えん}です。",
    options: ["で", "に", "を", "が"],
    answer: 0,
    exp: {
      pt: "Estas maçãs custam 500 ienes por 3 unidades.",
      parts: [
        ["この りんご", "estas maçãs"],
        ["は", "partícula de tópico"],
        ["3つ（みっつ）", "3 unidades (contador geral 〜つ)"],
        ["で", "partícula de conjunto / total (por 3 unidades)"],
        ["500円（ごひゃくえん）", "500 ienes"],
        ["です", "é / custa"]
      ],
      kanji: [
        { k: "円", read: "エン (on)", mean: "iene / círculo", ex: "百円（ひゃくえん）= 100 ienes" }
      ],
      why: "A partícula で também indica quantidade agrupada ou total para preço, tempo ou pessoas (ex.: 3つで500円 = 3 por 500 ienes; みんなで = todos juntos; 一人で = sozinho).",
      opts: [
        "で: indica o preço pelo conjunto de 3 unidades ('3 por 500 ienes'). ✔",
        "に: não se usa para agrupar quantidade e preço dessa forma.",
        "を: não existe verbo transitivo na frase.",
        "が: não liga a quantidade ao preço total."
      ]
    },
    tags: ["で", "quantidade", "preço"]
  },
  {
    id: "gr-a-031",
    type: "grammar",
    q: "{来週|らいしゅう} ともだち（　）うみへ {行|い}きます。",
    options: ["を", "に", "で", "と"],
    answer: 3,
    exp: {
      pt: "Na semana que vem vou à praia com um amigo.",
      parts: [
        ["来週（らいしゅう）", "semana que vem"],
        ["ともだち", "amigo(a)"],
        ["と", "com (partícula de companhia)"],
        ["うみ", "mar / praia"],
        ["へ", "partícula de direção (para)"],
        ["行きます（いきます）", "vou"]
      ],
      kanji: [
        { k: "来", read: "く-る (kun) ／ ライ (on)", mean: "vir / próximo", ex: "来月（らいげつ）= mês que vem" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "毎週（まいしゅう）= toda semana" },
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "A partícula と ligada a uma pessoa indica companhia ('junto com alguém').",
      opts: [
        "を: marca objeto direto, não companhia.",
        "に: marca destino ou alvo (como 会う), não companhia em 行きます.",
        "で: marca meio de transporte ou local de ação, não companhia com uma pessoa.",
        "と: indica companhia ('com um amigo'). ✔"
      ]
    },
    tags: ["と", "companhia"]
  },
  {
    id: "gr-a-032",
    type: "grammar",
    q: "なつ（　）ふゆと どちらが {好|す}きですか。",
    options: ["や", "と", "か", "も"],
    answer: 1,
    exp: {
      pt: "Entre o verão e o inverno, de qual você gosta mais?",
      parts: [
        ["なつ", "verão"],
        ["と", "e (ligando as duas opções de comparação)"],
        ["ふゆ", "inverno"],
        ["と", "partícula de fechamento da comparação (opcional após o 2º item)"],
        ["どちら", "qual dos dois"],
        ["が", "sujeito/objeto de 好き (obrigatória após interrogativo)"],
        ["好きですか（すきですか）", "gosta?"]
      ],
      kanji: [
        { k: "好", read: "す-き (kun) ／ コウ (on)", mean: "gostar / preferir", ex: "大好き（だいすき）= adorar" }
      ],
      why: "Para perguntar qual de dois itens se prefere, usa-se a estrutura fixa 「Aと B(と) どちらが〜ですか」. Apenas と conecta os dois elementos comparados.",
      opts: [
        "や: enumera exemplos de uma lista aberta ('como A, B etc.'), incompatível com どちら (dois itens exatos).",
        "と: conecta os dois itens exatos na estrutura 「Aと Bと どちらが〜」. ✔",
        "か: indica 'ou' / dúvida, não forma a estrutura com どちら.",
        "も: significa 'também', não liga os dois itens em 「Aと Bと どちらが」."
      ]
    },
    tags: ["と", "comparação", "どちら"]
  },
  {
    id: "gr-a-033",
    type: "grammar",
    q: "スーパーで やさい（　）たまご（　）を {買|か}いました。",
    options: ["と／まで", "も／から", "や／など", "が／など"],
    answer: 2,
    exp: {
      pt: "Comprei legumes, ovos e outras coisas no supermercado.",
      parts: [
        ["スーパー", "supermercado"],
        ["で", "local onde a ação ocorreu"],
        ["やさい", "legumes / verduras"],
        ["や", "e (enumeração exemplificativa, lista aberta)"],
        ["たまご", "ovos"],
        ["など", "etc. / entre outras coisas"],
        ["を", "partícula de objeto direto"],
        ["買いました（かいました）", "comprei (passado educado de 買う)"]
      ],
      kanji: [
        { k: "買", read: "か-う (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "Contraste clássico と × や: と lista todos os itens de forma fechada; já や cita apenas exemplos de uma lista maior e costuma vir em par com など ('A, B, etc.').",
      opts: [
        "と／まで: まで não combina com を neste contexto ('até ovos' + を é agramatical).",
        "も／から: não enumera objetos diretos antes de を.",
        "や／など: par clássico de enumeração não-exaustiva ('legumes, ovos etc.'). ✔",
        "が／など: が não conecta dois substantivos numa enumeração."
      ]
    },
    tags: ["や", "など", "dupla", "contraste と×や"]
  },
  {
    id: "gr-a-034",
    type: "grammar",
    q: "やまださんは {学生|がくせい}です。たなかさん（　）{学生|がくせい}です。",
    options: ["も", "を", "に", "で"],
    answer: 0,
    exp: {
      pt: "O(A) Sr.(a) Yamada é estudante. O(A) Sr.(a) Tanaka também é estudante.",
      parts: [
        ["やまださん", "Sr./Sra. Yamada"],
        ["は", "tópico"],
        ["学生です（がくせいです）", "é estudante"],
        ["たなかさん", "Sr./Sra. Tanaka"],
        ["も", "também (substitui は)"],
        ["学生です（がくせいです）", "é estudante"]
      ],
      kanji: [
        { k: "学", read: "まな-ぶ (kun) ／ ガク (on)", mean: "estudar", ex: "学校（がっこう）= escola" },
        { k: "生", read: "い-きる (kun) ／ セイ (on)", mean: "vida / aluno", ex: "先生（せんせい）= professor" }
      ],
      why: "Quando o mesmo predicado se aplica a outro elemento ('também'), a partícula も substitui は (ou が / を).",
      opts: [
        "も: significa 'também', substituindo は quando o predicado é o mesmo. ✔",
        "を: não existe verbo transitivo na frase.",
        "に: não marca o sujeito/tópico 'Tanaka'.",
        "で: não marca o sujeito/tópico 'Tanaka'."
      ]
    },
    tags: ["も", "adição"]
  },
  {
    id: "gr-a-035",
    type: "grammar",
    q: "おなかが いたいですから、{何|なに}（　）{食|た}べたくありません。",
    options: ["を", "か", "が", "も"],
    answer: 3,
    exp: {
      pt: "Como estou com dor de barriga, não quero comer nada.",
      parts: [
        ["おなか", "barriga / estômago"],
        ["が", "sujeito da sensação"],
        ["いたいですから", "porque está doendo"],
        ["何（なに）", "o quê (interrogativo)"],
        ["も", "partícula de negação total (何も + negativo = nada)"],
        ["食べたくありません（たべたくありません）", "não quero comer (negativo de 食べたい)"]
      ],
      kanji: [
        { k: "何", read: "なに・なん (kun)", mean: "o quê / quanto", ex: "何人（なんにん）= quantas pessoas" },
        { k: "食", read: "た-べる (kun) ／ ショク (on)", mean: "comer", ex: "食事（しょくじ）= refeição" }
      ],
      why: "Palavra interrogativa + も + verbo negativo expressa negação total: 何も〜ません (nada), だれも〜ません (ninguém). Note que も substitui を e が.",
      opts: [
        "を: 何を exige pergunta ('o quê?'), não serve para 'nada' com verbo negativo.",
        "か: 何か significa 'alguma coisa' e não se usa para negação total ('nada').",
        "が: 何が é usado em perguntas, não em frase negativa declarativa.",
        "も: forma 何も + negativo ('não quero comer nada'). ✔"
      ]
    },
    tags: ["も", "何も", "negação total"]
  },
  {
    id: "gr-a-036",
    type: "grammar",
    q: "にちようびは つかれて いましたから、どこ（　）（　）{行|い}きませんでした。",
    options: ["に／か", "を／も", "へ／も", "で／か"],
    answer: 2,
    exp: {
      pt: "No domingo eu estava cansado, então não fui a lugar nenhum.",
      parts: [
        ["にちようび", "domingo"],
        ["は", "tópico"],
        ["つかれていましたから", "porque estava cansado"],
        ["どこ", "onde (interrogativo)"],
        ["へ", "partícula de direção (para)"],
        ["も", "negação total (どこへも + negativo = a lugar nenhum)"],
        ["行きませんでした（いきませんでした）", "não fui (passado negativo de 行く)"]
      ],
      kanji: [
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "行きます（いきます）= vou" }
      ],
      why: "Diferente de は/が/を (que desaparecem diante de も), as partículas へ e に permanecem ANTES de も: どこへも（ou どこにも）+ negativo = 'a lugar nenhum'.",
      opts: [
        "に／か: どこか significa 'algum lugar' (afirmativo/pergunta), e か viria antes de に.",
        "を／も: 行く não usa を para destino; usa へ ou に.",
        "へ／も: forma どこへも + 行きませんでした ('não fui a lugar nenhum'). ✔",
        "で／か: で não marca destino de 行く e か não forma negação total."
      ]
    },
    tags: ["へ", "も", "どこへも", "dupla", "negação total"]
  },
  {
    id: "gr-a-037",
    type: "grammar",
    q: "のどが かわきましたね。{何|なに}（　）つめたい ものを {飲|の}みませんか。",
    options: ["も", "か", "を", "が"],
    answer: 1,
    exp: {
      pt: "Deu sede, né? Vamos beber alguma coisa gelada?",
      parts: [
        ["のどが かわきましたね", "deu sede, né? (expressão fixa)"],
        ["何（なに）", "o quê"],
        ["か", "partícula de indefinição (何か = alguma coisa)"],
        ["つめたい もの", "coisa gelada"],
        ["を", "objeto direto"],
        ["飲みませんか（のみませんか）", "não quer beber? / vamos beber? (convite)"]
      ],
      kanji: [
        { k: "何", read: "なに・なん (kun)", mean: "o quê", ex: "何か（なにか）= alguma coisa" },
        { k: "飲", read: "の-む (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" }
      ],
      why: "Palavra interrogativa + か cria um pronome indefinido: 何か (alguma coisa), だれか (alguém), どこか (algum lugar), いつか (algum dia). Mesmo com o convite 飲みませんか, o sentido é positivo ('alguma coisa').",
      opts: [
        "も: 何も significa 'nada' e exige negação real, incompatível com um convite.",
        "か: forma 何か ('alguma coisa gelada'). ✔",
        "を: を já aparece após つめたい もの; não se usa 何を antes de adjetivo + もの.",
        "が: 何が não forma o pronome indefinido 'alguma coisa'."
      ]
    },
    tags: ["か", "何か", "indefinido"]
  },
  {
    id: "gr-a-038",
    type: "grammar",
    q: "タクシー（　）バス（　）ほうが {安|やす}いです。",
    options: ["の／より", "から／の", "より／が", "より／の"],
    answer: 3,
    exp: {
      pt: "O ônibus é mais barato do que o táxi.",
      parts: [
        ["タクシー", "táxi"],
        ["より", "do que (termo de referência da comparação)"],
        ["バス", "ônibus"],
        ["の", "liga o substantivo バス a ほう"],
        ["ほう", "lado / opção (バスのほう = o ônibus, mais)"],
        ["が", "sujeito da comparação"],
        ["安いです（やすいです）", "é barato (adjetivo-い)"]
      ],
      kanji: [
        { k: "安", read: "やす-い (kun) ／ アン (on)", mean: "barato / seguro", ex: "安心（あんしん）= alívio" }
      ],
      why: "Padrão clássico de comparação no N5: 「Aより Bのほうが + adjetivo」 ('B é mais [adj.] do que A'). より marca o termo comparado (menos) e の liga o substantivo B a ほう.",
      opts: [
        "の／より: ordem invertida; より não pode vir antes de ほうが.",
        "から／の: から significa 'desde/porque', não 'do que' em comparações.",
        "より／が: antes do substantivo ほう é obrigatório usar の, nunca が.",
        "より／の: completa exatamente o padrão 「Aより Bのほうが〜」. ✔"
      ]
    },
    tags: ["より", "の", "ほうが", "dupla", "comparação"]
  },
  {
    id: "gr-a-039",
    type: "grammar",
    q: "これは {中国|ちゅうごく}（　）おちゃです。",
    options: ["に", "の", "を", "で"],
    answer: 1,
    exp: {
      pt: "Este é chá da China (chá chinês).",
      parts: [
        ["これ", "isto / este"],
        ["は", "partícula de tópico"],
        ["中国（ちゅうごく）", "China"],
        ["の", "partícula que liga dois substantivos (posse / origem / atributo)"],
        ["おちゃ", "chá"],
        ["です", "é"]
      ],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "meio / centro", ex: "一日中（いちにちじゅう）= o dia todo" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "外国（がいこく）= país estrangeiro" }
      ],
      why: "A partícula の conecta dois substantivos 「N1 の N2」, em que N1 modifica ou especifica N2 (posse, origem, conteúdo, categoria: 中国のおちゃ = chá da China).",
      opts: [
        "に: não conecta diretamente dois substantivos para indicar origem.",
        "の: liga corretamente os substantivos 中国 e おちゃ ('chá da China'). ✔",
        "を: exige um verbo transitivo, não liga substantivo a substantivo.",
        "で: não liga substantivo a substantivo sem verbo."
      ]
    },
    tags: ["の", "modificação nominal"]
  },
  {
    id: "gr-a-040",
    type: "grammar",
    q: "A「どの かさが あなたのですか。」\nB「あの {白|しろ}い（　）です。」",
    options: ["こと", "が", "の", "に"],
    answer: 2,
    exp: {
      pt: "A: Qual guarda-chuva é o seu?\nB: É aquele branco.",
      parts: [
        ["どの かさ", "qual guarda-chuva"],
        ["が", "sujeito (após interrogativo どの)"],
        ["あなたのですか", "é o seu?"],
        ["あの", "aquele"],
        ["白い（しろい）", "branco (adjetivo-い)"],
        ["の", "pronome nominal (substitui かさ = 'o [guarda-chuva]')"],
        ["です", "é"]
      ],
      kanji: [
        { k: "白", read: "しろ-い (kun) ／ ハク (on)", mean: "branco", ex: "白い紙（しろいかみ）= papel branco" }
      ],
      why: "Depois de um adjetivo (白い, 大きい, きれいな), の funciona como pronome que substitui um substantivo já mencionado na conversa (aqui かさ), evitando repetição: 白いの = 'o branco'.",
      opts: [
        "こと: refere-se a fatos/assuntos abstratos, não substitui objetos concretos como かさ.",
        "が: partícula de sujeito; não pode vir antes de です no lugar de um substantivo.",
        "の: substitui o substantivo かさ ('aquele branco'). ✔",
        "に: partícula de lugar/tempo, não substitui um substantivo antes de です."
      ]
    },
    tags: ["の", "pronome nominal"]
  },
  {
    id: "gr-a-041",
    type: "grammar",
    q: "{明日|あした} デパートへ くつを {買|か}い（　）{行|い}きます。",
    options: ["に", "を", "で", "と"],
    answer: 0,
    exp: {
      pt: "Amanhã vou à loja de departamentos para comprar sapatos.",
      parts: [
        ["明日（あした）", "amanhã"],
        ["デパートへ", "para a loja de departamentos"],
        ["くつを", "sapatos (objeto direto de 買う)"],
        ["買い（かい）", "radical ます de 買います (comprar)"],
        ["に", "partícula de propósito ('para ir comprar')"],
        ["行きます（いきます）", "vou"]
      ],
      kanji: [
        { k: "明", read: "あか-るい (kun) ／ メイ (on)", mean: "claro / próximo", ex: "明日（あした）= amanhã (leitura especial)" },
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia / sol", ex: "毎日（まいにち）= todos os dias" },
        { k: "買", read: "か-う (kun) ／ バイ (on)", mean: "comprar", ex: "買う（かう）= comprar" },
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "旅行（りょこう）= viagem" }
      ],
      why: "A estrutura 「[radical ます do verbo] + に + 行く / 来る / 帰る」 expressa o propósito do deslocamento ('ir para fazer algo'): 買いに行きます = ir comprar.",
      opts: [
        "に: indica o propósito do deslocamento após o radical ます (買いに行きます). ✔",
        "を: não conecta o radical ます a 行きます para indicar finalidade.",
        "で: não se usa após radical ます para indicar propósito de ir.",
        "と: não expressa propósito com verbos de movimento."
      ]
    },
    tags: ["に", "propósito", "〜に行く"]
  },
  {
    id: "gr-a-042",
    type: "grammar",
    q: "{一週間|いっしゅうかん}（　）2かい プールで およぎます。",
    options: ["へ", "を", "が", "に"],
    answer: 3,
    exp: {
      pt: "Eu nado na piscina duas vezes por semana.",
      parts: [
        ["一週間（いっしゅうかん）", "uma semana"],
        ["に", "partícula de frequência ('por semana')"],
        ["2かい（にかい）", "duas vezes"],
        ["プールで", "na piscina (local da ação)"],
        ["およぎます", "nado (forma educada de およぐ)"]
      ],
      kanji: [
        { k: "一", read: "ひと-つ (kun) ／ イチ (on)", mean: "um", ex: "一日（ついたち／いちにち）= dia 1 / um dia" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "今週（こんしゅう）= esta semana" },
        { k: "間", read: "あいだ・ま (kun) ／ カン (on)", mean: "intervalo / entre", ex: "時間（じかん）= tempo" }
      ],
      why: "Para indicar frequência em um período ('X vezes por dia/semana/mês'), usa-se 「[período] + に + [quantidade]」 (ex.: 一週間に 2かい = 2 vezes por semana).",
      opts: [
        "へ: indica direção de movimento, nunca frequência.",
        "を: marca objeto direto, não período de frequência.",
        "が: marca sujeito, não proporção/frequência.",
        "に: marca o período de referência da frequência ('duas vezes por semana'). ✔"
      ]
    },
    tags: ["に", "frequência"]
  },
  {
    id: "gr-a-043",
    type: "grammar",
    q: "おかねが ありませんでしたから、パンを 1つ（　）{買|か}いました。",
    options: ["ごろ", "だけ", "より", "から"],
    answer: 1,
    exp: {
      pt: "Como eu não tinha dinheiro, comprei apenas um pão.",
      parts: [
        ["おかねが ありませんでしたから", "porque eu não tinha dinheiro"],
        ["パン", "pão"],
        ["を", "objeto direto"],
        ["1つ（ひとつ）", "uma unidade"],
        ["だけ", "apenas / somente"],
        ["買いました（かいました）", "comprei"]
      ],
      kanji: [
        { k: "買", read: "か-う (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "A partícula だけ indica limitação ('somente', 'apenas') e é usada com verbos na forma afirmativa (1つだけ 買いました = comprei apenas um).",
      opts: [
        "ごろ: indica ponto aproximado no tempo (como 3時ごろ), nunca quantidade de itens.",
        "だけ: indica limitação ('apenas um pão'), coerente com 'não tinha dinheiro'. ✔",
        "より: indica comparação ('mais que'), sem sentido após 1つ.",
        "から: significa 'a partir de / desde', incompatível com o sentido de 'apenas um'."
      ]
    },
    tags: ["だけ", "limitação"]
  },
  {
    id: "gr-a-044",
    type: "grammar",
    q: "A「{今日|きょう}は いい {天気|てんき}です（　）。」\nB「ええ、ほんとうに そうですね。」",
    options: ["ね", "よ", "を", "で"],
    answer: 0,
    exp: {
      pt: "A: Hoje o tempo está bom, né?\nB: Sim, realmente está.",
      parts: [
        ["今日（きょう）", "hoje"],
        ["は", "tópico"],
        ["いい 天気（てんき）", "tempo bom"],
        ["です", "é / está"],
        ["ね", "partícula final de confirmação / busca de concordância ('né?')"],
        ["ええ、ほんとうに そうですね", "sim, realmente é verdade"]
      ],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今月（こんげつ）= este mês" },
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia / sol", ex: "今日（きょう）= hoje (leitura especial)" },
        { k: "天", read: "テン (on)", mean: "céu", ex: "天気（てんき）= tempo / clima" },
        { k: "気", read: "キ・ケ (on)", mean: "ar / espírito", ex: "電気（でんき）= eletricidade" }
      ],
      why: "A partícula final ね expressa empatia ou busca concordância sobre algo que ambos os falantes percebem ou compartilham (como o clima). A resposta 「ほんとうに そうですね」 confirma esse uso.",
      opts: [
        "ね: partícula final que busca concordância sobre algo compartilhado ('está um bom tempo, né?'). ✔",
        "よ: transmite informação nova que o ouvinte desconhece; não combina com comentar o tempo visível aos dois.",
        "を: partícula de objeto direto, não pode encerrar uma frase após です.",
        "で: partícula de lugar/meio, não pode encerrar a frase após です."
      ]
    },
    tags: ["ね", "partícula final"]
  },
  {
    id: "gr-a-045",
    type: "grammar",
    q: "A「すみません、ぎんこうは どこですか。」\nB「あの {大|おお}きい ビルの となりです（　）。」",
    options: ["ね", "か", "の", "よ"],
    answer: 3,
    exp: {
      pt: "A: Com licença, onde fica o banco?\nB: Fica ao lado daquele prédio grande!",
      parts: [
        ["すみません", "com licença / desculpe"],
        ["ぎんこう", "banco"],
        ["は どこですか", "onde fica?"],
        ["あの 大きい（おおきい） ビル", "aquele prédio grande"],
        ["の となり", "ao lado de"],
        ["です", "é / fica"],
        ["よ", "partícula final de informação nova / ênfase"]
      ],
      kanji: [
        { k: "大", read: "おお-きい (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大学（だいがく）= universidade" }
      ],
      why: "A partícula final よ é usada quando o falante transmite uma informação nova que o ouvinte ainda não sabe (aqui, A perguntou onde fica o banco e B informa).",
      opts: [
        "ね: pressupõe que o ouvinte já sabe ou concorda, mas A acabou de perguntar porque não sabe.",
        "か: transforma a frase em pergunta, inadequado na resposta de B.",
        "の: não se usa após です nesse estilo educado padrão.",
        "よ: marca informação nova fornecida ao ouvinte ('fica ao lado daquele prédio grande'). ✔"
      ]
    },
    tags: ["よ", "partícula final"]
  }
);

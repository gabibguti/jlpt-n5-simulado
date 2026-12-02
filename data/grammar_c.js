window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "gr-c-001",
    type: "grammar",
    q: "A「これは （　）の {本|ほん}ですか。」\nB「りょうりの {本|ほん}です。」",
    options: ["なに", "なん", "だれ", "いつ"],
    answer: 1,
    exp: {
      pt: "A: \"Este livro é de quê?\" B: \"É um livro de culinária.\"",
      parts: [
        ["これ", "isto (perto de quem fala)"],
        ["は", "partícula de tópico"],
        ["なんの", "de quê / sobre o quê (何 antes de の lê-se なん)"],
        ["本（ほん）", "livro"],
        ["ですか", "é…? (pergunta educada)"],
        ["りょうり", "culinária / comida"],
        ["の", "partícula de ligação entre substantivos"]
      ],
      kanji: [
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "日本語（にほんご）= língua japonesa" }
      ],
      why: "A resposta B indica o tema do livro (culinária), portanto precisamos de 何（なに／なん）. Antes de の, だ, です, で e と (sons t/d/n), 何 é obrigatoriamente lido なん: なんの 本ですか.",
      opts: [
        "なに = \"o quê\", mas antes de の a leitura muda para なん (なにの é incorreto)",
        "なん = \"o quê\" (leitura correta de 何 antes de の → なんの 本) ✔",
        "だれ = \"quem\" (pediria um dono, como やまださんの 本, não \"culinária\")",
        "いつ = \"quando\" (pediria uma época, como きのうの, não um tema)"
      ]
    },
    tags: ["なん", "なに", "疑問詞"]
  },
  {
    id: "gr-c-002",
    type: "grammar",
    q: "A「きのう （　）と えいがを {見|み}ましたか。」\nB「ともだちと {見|み}ました。」",
    options: ["だれ", "どこ", "いつ", "なに"],
    answer: 0,
    exp: {
      pt: "A: \"Com quem você assistiu ao filme ontem?\" B: \"Assisti com um amigo.\"",
      parts: [
        ["きのう", "ontem"],
        ["だれ", "quem"],
        ["と", "partícula \"com\" (companhia)"],
        ["えいが", "filme"],
        ["を", "partícula de objeto direto"],
        ["見ましたか（みましたか）", "assistiu? (passado educado de 見る + か)"],
        ["ともだち", "amigo(a)"]
      ],
      kanji: [
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver, assistir", ex: "見せる（みせる）= mostrar" }
      ],
      why: "Como B responde ともだちと (com um amigo), a pergunta precisa saber a pessoa com quem a ação foi feita: だれと (com quem).",
      opts: [
        "だれ = \"quem\" (だれと = com quem) ✔",
        "どこ = \"onde\" (pergunta lugar, não companhia)",
        "いつ = \"quando\" (pergunta tempo; e já há きのう na frase)",
        "なに = \"o quê\" (pergunta coisa, não pessoa)"
      ]
    },
    tags: ["だれ", "疑問詞"]
  },
  {
    id: "gr-c-003",
    type: "grammar",
    q: "A「すみません、トイレは （　）ですか。」\nB「あの かいだんの となりです。」",
    options: ["だれ", "いつ", "どこ", "どれ"],
    answer: 2,
    exp: {
      pt: "A: \"Com licença, onde fica o banheiro?\" B: \"Fica ao lado daquela escada.\"",
      parts: [
        ["すみません", "com licença"],
        ["トイレ", "banheiro"],
        ["は", "partícula de tópico"],
        ["どこ", "onde"],
        ["ですか", "é / fica…?"],
        ["あの", "aquele(a) (longe de ambos)"],
        ["かいだん", "escada"],
        ["の となり", "ao lado de"]
      ],
      kanji: [],
      why: "B indica um lugar (あの かいだんの となり = ao lado daquela escada). Para perguntar a localização de algo, usa-se どこ (onde).",
      opts: [
        "だれ = \"quem\" (usado para pessoas)",
        "いつ = \"quando\" (usado para tempo)",
        "どこ = \"onde\" (pergunta a localização) ✔",
        "どれ = \"qual\" (escolher entre 3 ou mais itens)"
      ]
    },
    tags: ["どこ", "疑問詞"]
  },
  {
    id: "gr-c-004",
    type: "grammar",
    q: "A「たんじょうびは （　）ですか。」\nB「{十月|じゅうがつ}{五日|いつか}です。」",
    options: ["どこ", "なに", "だれ", "いつ"],
    answer: 3,
    exp: {
      pt: "A: \"Quando é o seu aniversário?\" B: \"É dia 5 de outubro.\"",
      parts: [
        ["たんじょうび", "aniversário"],
        ["は", "partícula de tópico"],
        ["いつ", "quando"],
        ["ですか", "é…?"],
        ["十月（じゅうがつ）", "outubro (10º mês)"],
        ["五日（いつか）", "dia 5 (leitura especial de dias do mês)"]
      ],
      kanji: [
        { k: "十", read: "とお (kun) ／ ジュウ (on)", mean: "dez", ex: "十分（じゅっぷん）= dez minutos" },
        { k: "月", read: "つき (kun) ／ ガツ・ゲツ (on)", mean: "mês, lua", ex: "来月（らいげつ）= mês que vem" },
        { k: "五", read: "いつ(つ) (kun) ／ ゴ (on)", mean: "cinco", ex: "五人（ごにん）= cinco pessoas" },
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia, sol", ex: "毎日（まいにち）= todos os dias" }
      ],
      why: "B informa uma data (十月五日 = 5 de outubro). O interrogativo usado para perguntar datas ou momentos no tempo é いつ (quando).",
      opts: [
        "どこ = \"onde\" (pergunta lugar)",
        "なに = \"o quê\" (pergunta coisa)",
        "だれ = \"quem\" (pergunta pessoa)",
        "いつ = \"quando\" (pergunta data/tempo) ✔"
      ]
    },
    tags: ["いつ", "疑問詞"]
  },
  {
    id: "gr-c-005",
    type: "grammar",
    q: "（{店|みせ}で）\nA「この りんごは {一|ひと}つ （　）ですか。」\nB「120{円|えん}です。」",
    options: ["いくつ", "いくら", "いつ", "いかが"],
    answer: 1,
    exp: {
      pt: "(Na loja) A: \"Quanto custa uma maçã destas?\" B: \"São 120 ienes.\"",
      parts: [
        ["店（みせ）で", "na loja (で indica local da ação)"],
        ["この", "este(a)"],
        ["りんご", "maçã"],
        ["は", "partícula de tópico"],
        ["一つ（ひとつ）", "uma unidade (contador geral つ)"],
        ["いくら", "quanto (preço)"],
        ["120円（ひゃくにじゅうえん）", "120 ienes"]
      ],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja", ex: "お店（おみせ）= loja" },
        { k: "一", read: "ひと(つ) (kun) ／ イチ (on)", mean: "um", ex: "一人（ひとり）= uma pessoa" },
        { k: "円", read: "まる(い) (kun) ／ エン (on)", mean: "iene, círculo", ex: "百円（ひゃくえん）= 100 ienes" }
      ],
      why: "Como B responde com um preço (120円), devemos usar いくら (quanto custa). Cuidado para não confundir com いくつ, que pergunta quantidade ou idade.",
      opts: [
        "いくつ = \"quantos\" ou \"quantos anos\" (quantidade/idade, não preço)",
        "いくら = \"quanto custa\" (preço) ✔",
        "いつ = \"quando\" (tempo)",
        "いかが = \"que tal / como\" (forma polida de どう)"
      ]
    },
    tags: ["いくら", "疑問詞"]
  },
  {
    id: "gr-c-006",
    type: "grammar",
    q: "A「みかんを （　） {買|か}いましたか。」\nB「{五|いつ}つ {買|か}いました。」",
    options: ["いくつ", "いくら", "いつ", "どこ"],
    answer: 0,
    exp: {
      pt: "A: \"Quantas mexericas você comprou?\" B: \"Comprei cinco.\"",
      parts: [
        ["みかん", "mexerica / tangerina"],
        ["を", "partícula de objeto direto"],
        ["いくつ", "quantos (usado com o contador geral つ)"],
        ["買いましたか（かいましたか）", "comprou? (passado educado de 買う + か)"],
        ["五つ（いつつ）", "cinco unidades"]
      ],
      kanji: [
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" },
        { k: "五", read: "いつ(つ) (kun) ／ ゴ (on)", mean: "cinco", ex: "五時（ごじ）= cinco horas" }
      ],
      why: "B responde com a quantidade usando o contador geral つ (五つ = cinco unidades). O interrogativo correspondente a 一つ, 二つ, 三つ… é いくつ (quantos).",
      opts: [
        "いくつ = \"quantos\" (combina com 五つ) ✔",
        "いくら = \"quanto custa\" (pediria um preço em 円)",
        "いつ = \"quando\" (pediria um momento, como きのう)",
        "どこ = \"onde\" (exigiria partícula で para lugar da compra)"
      ]
    },
    tags: ["いくつ", "疑問詞"]
  },
  {
    id: "gr-c-007",
    type: "grammar",
    q: "A「{日本語|にほんご}の べんきょうは （　）ですか。」\nB「すこし むずかしいですが、おもしろいです。」",
    options: ["どんな", "どれ", "どう", "どこ"],
    answer: 2,
    exp: {
      pt: "A: \"Como estão os estudos de japonês?\" B: \"São um pouco difíceis, mas interessantes.\"",
      parts: [
        ["日本語（にほんご）", "língua japonesa"],
        ["の", "de (liga dois substantivos)"],
        ["べんきょう", "estudo"],
        ["は", "partícula de tópico"],
        ["どう", "como / que tal"],
        ["すこし", "um pouco"],
        ["むずかしいですが", "é difícil, mas… (が liga ideias contrastantes)"],
        ["おもしろいです", "é interessante"]
      ],
      kanji: [
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia, sol", ex: "日本（にほん）= Japão" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "本屋（ほんや）= livraria" },
        { k: "語", read: "かた(る) (kun) ／ ゴ (on)", mean: "língua, palavra", ex: "英語（えいご）= inglês" }
      ],
      why: "Para perguntar uma impressão ou avaliação diretamente antes de ですか, usa-se どう (como é / que tal). Atenção: どんな precisa vir obrigatoriamente antes de um substantivo (ex.: どんな べんきょう), nunca sozinho antes de ですか.",
      opts: [
        "どんな = \"que tipo de\" (precisa de um substantivo logo depois; どんなですか é incorreto)",
        "どれ = \"qual\" (escolha entre 3 ou mais coisas)",
        "どう = \"como / que tal\" (vai direto antes de ですか) ✔",
        "どこ = \"onde\" (pergunta lugar)"
      ]
    },
    tags: ["どう", "疑問詞"]
  },
  {
    id: "gr-c-008",
    type: "grammar",
    q: "A「きのう （　） {学校|がっこう}を {休|やす}みましたか。」\nB「かぜを ひきましたから。」",
    options: ["どう", "どんな", "どちら", "どうして"],
    answer: 3,
    exp: {
      pt: "A: \"Por que você faltou à escola ontem?\" B: \"Porque peguei um resfriado.\"",
      parts: [
        ["きのう", "ontem"],
        ["どうして", "por quê"],
        ["学校（がっこう）", "escola"],
        ["を 休みましたか（やすみましたか）", "faltou a / descansou de…?"],
        ["かぜを ひきました", "pegou resfriado (expressão fixa かぜを ひく)"],
        ["から", "porque (indica motivo/razão)"]
      ],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar, aprender", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "小学校（しょうがっこう）= escola primária" },
        { k: "休", read: "やす(む) (kun) ／ キュウ (on)", mean: "descansar, faltar", ex: "休み（やすみ）= folga, férias" }
      ],
      why: "A resposta termina com から (porque), explicando o motivo de ter faltado. A palavra interrogativa que pede o motivo ou a causa é どうして (por quê).",
      opts: [
        "どう = \"como\" (pergunta impressão ou modo, não motivo)",
        "どんな = \"que tipo de\" (precisa modificar um substantivo)",
        "どちら = \"qual dos dois / para que lado\"",
        "どうして = \"por quê\" (combina com a resposta terminada em から) ✔"
      ]
    },
    tags: ["どうして", "疑問詞"]
  },
  {
    id: "gr-c-009",
    type: "grammar",
    q: "A「ここに かさが {三|みっ}つ あります。たなかさんのは （　）ですか。」\nB「あの {白|しろ}いのです。」",
    options: ["どの", "どれ", "どちら", "どんな"],
    answer: 1,
    exp: {
      pt: "A: \"Há três guarda-chuvas aqui. Qual é o do Tanaka?\" B: \"É aquele branco.\"",
      parts: [
        ["ここに", "aqui (に indica local de existência)"],
        ["かさ", "guarda-chuva"],
        ["が 三つ（みっつ）あります", "há três (unidades; あります para objetos)"],
        ["たなかさんの", "o do Tanaka (の substitui かさ)"],
        ["どれ", "qual (entre 3 ou mais itens)"],
        ["あの 白いの（しろいの）", "aquele branco (の retoma かさ)"]
      ],
      kanji: [
        { k: "三", read: "みっ(つ) (kun) ／ サン (on)", mean: "três", ex: "三日（みっか）= dia 3" },
        { k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "白い シャツ = camisa branca" }
      ],
      why: "Há três guarda-chuvas (三つ = 3 ou mais itens) e a lacuna vem diretamente antes de ですか, sem substantivo depois. Por isso, usa-se どれ (qual entre 3 ou mais).",
      opts: [
        "どの = \"qual\" + substantivo (não pode ficar sozinho antes de ですか)",
        "どれ = \"qual\" (usado sozinho para 3 ou mais opções) ✔",
        "どちら = \"qual dos dois\" (usado quando há apenas 2 opções, não 3)",
        "どんな = \"que tipo de\" + substantivo (também exige substantivo depois)"
      ]
    },
    tags: ["どれ", "疑問詞"]
  },
  {
    id: "gr-c-010",
    type: "grammar",
    q: "A「（　） くるまが やまださんのですか。」\nB「あの {黒|くろ}い くるまです。」",
    options: ["どの", "どれ", "どこ", "どう"],
    answer: 0,
    exp: {
      pt: "A: \"Qual carro é o do Yamada?\" B: \"É aquele carro preto.\"",
      parts: [
        ["どの", "qual (+ substantivo)"],
        ["くるま", "carro"],
        ["が", "partícula de sujeito (usada após interrogativos)"],
        ["やまださんの", "o do Yamada"],
        ["あの 黒い（くろい）くるま", "aquele carro preto"]
      ],
      kanji: [
        { k: "黒", read: "くろ(い) (kun) ／ コク (on)", mean: "preto", ex: "黒いかばん = bolsa preta" }
      ],
      why: "Logo após a lacuna há o substantivo くるま (carro). Da série こ・そ・あ・ど, apenas os determinantes この・その・あの・どの podem modificar diretamente um substantivo. Portanto, どの くるま (qual carro).",
      opts: [
        "どの = \"qual\" (modifica diretamente o substantivo くるま) ✔",
        "どれ = \"qual\" (pronome independente; não pode vir antes de くるま)",
        "どこ = \"onde\" (advérbio de lugar; não modifica くるま diretamente)",
        "どう = \"como\" (advérbio; não modifica substantivos diretamente)"
      ]
    },
    tags: ["どの", "疑問詞"]
  },
  {
    id: "gr-c-011",
    type: "grammar",
    q: "A「コーヒーと こうちゃと （　）が {好|す}きですか。」\nB「コーヒーの ほうが {好|す}きです。」",
    options: ["どれ", "どの", "どちら", "なに"],
    answer: 2,
    exp: {
      pt: "A: \"Entre café e chá preto, de qual você gosta mais?\" B: \"Gosto mais de café.\"",
      parts: [
        ["コーヒー", "café"],
        ["と … と", "entre … e … (estrutura de comparação entre dois itens)"],
        ["こうちゃ", "chá preto"],
        ["どちら", "qual dos dois"],
        ["が 好き（すき）ですか", "gosta? (好き pede a partícula が)"],
        ["〜の ほうが", "o lado de ~ / mais ~ (resposta típica a どちら)"]
      ],
      kanji: [
        { k: "好", read: "す(き) (kun) ／ コウ (on)", mean: "gostar", ex: "大好き（だいすき）= gostar muito" }
      ],
      why: "Na estrutura fixa de comparação entre dois itens (Aと Bと どちらが 〜ですか), usa-se sempre どちら (qual dos dois). B confirma isso respondendo com 〜の ほうが.",
      opts: [
        "どれ = \"qual\" entre 3 ou mais itens (aqui há apenas 2: café e chá preto)",
        "どの = exige um substantivo logo depois (não pode vir antes de が)",
        "どちら = \"qual dos dois\" (padrão fixo com Aと Bと e resposta 〜の ほうが) ✔",
        "なに = \"o quê\" (não se usa para escolher entre duas opções com Aと Bと)"
      ]
    },
    tags: ["どちら", "疑問詞"]
  },
  {
    id: "gr-c-012",
    type: "grammar",
    q: "A「マリアさんは （　） おんがくが {好|す}きですか。」\nB「しずかな おんがくが {好|す}きです。」",
    options: ["どう", "どれ", "だれ", "どんな"],
    answer: 3,
    exp: {
      pt: "A: \"De que tipo de música a Maria gosta?\" B: \"Gosto de música calma.\"",
      parts: [
        ["マリアさんは", "quanto à Maria (tópico)"],
        ["どんな", "que tipo de / como é (+ substantivo)"],
        ["おんがく", "música"],
        ["が 好き（すき）ですか", "gosta?"],
        ["しずかな", "calma / tranquila (adjetivo-な modificando substantivo)"]
      ],
      kanji: [
        { k: "好", read: "す(き) (kun) ／ コウ (on)", mean: "gostar", ex: "好きな 食べ物（たべもの）= comida favorita" }
      ],
      why: "B descreve a qualidade/tipo de música com um adjetivo (しずかな = calma), e a lacuna está imediatamente antes do substantivo おんがく. Para perguntar \"que tipo de + substantivo\", usa-se どんな.",
      opts: [
        "どう = \"como\" (não pode ficar diretamente antes de um substantivo)",
        "どれ = \"qual\" (pronome independente; não modifica おんがく)",
        "だれ = \"quem\" (precisaria de の para ligar a um substantivo e pediria um artista)",
        "どんな = \"que tipo de\" (modifica おんがく e pede descrição com adjetivo) ✔"
      ]
    },
    tags: ["どんな", "疑問詞"]
  },
  {
    id: "gr-c-013",
    type: "grammar",
    q: "A「{毎日|まいにち} （　） {学校|がっこう}へ {行|い}きますか。」\nB「じてんしゃで {行|い}きます。」",
    options: ["なにが", "なんで", "なにに", "なにを"],
    answer: 1,
    exp: {
      pt: "A: \"De quê (com que meio de transporte) você vai à escola todos os dias?\" B: \"Vou de bicicleta.\"",
      parts: [
        ["毎日（まいにち）", "todos os dias"],
        ["なんで（何で）", "de quê / por que meio (何 + partícula で de meio)"],
        ["学校（がっこう）へ", "para a escola (へ indica direção)"],
        ["行きますか（いきますか）", "vai?"],
        ["じてんしゃで", "de bicicleta (で indica meio de transporte)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo, cada", ex: "毎朝（まいあさ）= toda manhã" },
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia, sol", ex: "日曜日（にちようび）= domingo" },
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar, aprender", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "高校（こうこう）= ensino médio" },
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "銀行（ぎんこう）= banco" }
      ],
      why: "B responde com o meio de transporte usando a partícula で (じてんしゃで = de bicicleta). Logo, a pergunta usa 何 + で. Lembre-se da regra de leitura: antes de で, 何 lê-se なん → なんで (de quê / por que meio).",
      opts: [
        "なにが = \"o que\" como sujeito (não indica meio de transporte)",
        "なんで = \"de quê / por que meio\" (何 + で, lido なん antes de で) ✔",
        "なにに = \"em quê / para quê\" (partícula に não indica meio de transporte)",
        "なにを = \"o quê\" como objeto direto (行く é verbo intransitivo, não usa を para transporte)"
      ]
    },
    tags: ["なんで", "疑問詞"]
  },
  {
    id: "gr-c-014",
    type: "grammar",
    q: "A「つめたい おちゃは （　）ですか。」\nB「ありがとうございます。いただきます。」",
    options: ["いかが", "いくら", "いくつ", "いつ"],
    answer: 0,
    exp: {
      pt: "A: \"Aceita um chá gelado? (Que tal um chá gelado?)\" B: \"Obrigado. Vou aceitar.\"",
      parts: [
        ["つめたい", "gelado / frio (ao toque ou bebidas)"],
        ["おちゃ", "chá"],
        ["は", "partícula de tópico"],
        ["いかがですか", "que tal? / aceita…? (forma educada de どうですか)"],
        ["ありがとうございます", "muito obrigado(a)"],
        ["いただきます", "expressão antes de comer/beber ou ao aceitar algo"]
      ],
      kanji: [],
      why: "いかがですか é a forma polida de どうですか, muito usada para oferecer comida ou bebida a alguém (〜は いかがですか = \"Aceita ~?\"). B confirma aceitando com ありがとうございます。いただきます.",
      opts: [
        "いかが = \"que tal / aceita\" (forma polida de どう, usada para oferecer algo) ✔",
        "いくら = \"quanto custa\" (não combina com いただきます)",
        "いくつ = \"quantos / quantos anos\" (não faz sentido ao oferecer chá)",
        "いつ = \"quando\" (pergunta tempo, não oferece bebida)"
      ]
    },
    tags: ["いかが", "疑問詞"]
  },
  {
    id: "gr-c-015",
    type: "grammar",
    q: "A「{駅|えき}から {会社|かいしゃ}まで （　） かかりますか。」\nB「バスで 20{分|ぷん}ぐらい かかります。」",
    options: ["どこ", "どの", "どのぐらい", "どんな"],
    answer: 2,
    exp: {
      pt: "A: \"Quanto tempo leva da estação até a empresa?\" B: \"Leva cerca de 20 minutos de ônibus.\"",
      parts: [
        ["駅（えき）から", "da estação (から = ponto de partida)"],
        ["会社（かいしゃ）まで", "até a empresa (まで = ponto de chegada)"],
        ["どのぐらい", "quanto (tempo, distância, quantidade aproximada)"],
        ["かかりますか", "leva / custa? (かかる para tempo ou dinheiro)"],
        ["バスで", "de ônibus (で indica meio de transporte)"],
        ["20分（にじゅっぷん）ぐらい", "cerca de 20 minutos"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= em frente à estação" },
        { k: "会", read: "あ(う) (kun) ／ カイ (on)", mean: "encontrar, reunir", ex: "会う（あう）= encontrar-se" },
        { k: "社", read: "シャ (on)", mean: "empresa, sociedade", ex: "会社員（かいしゃいん）= funcionário de empresa" },
        { k: "分", read: "わ(かる) (kun) ／ フン・プン・ブン (on)", mean: "minuto, entender, parte", ex: "半分（はんぶん）= metade" }
      ],
      why: "B responde com uma duração aproximada (20分ぐらい = cerca de 20 minutos) com o verbo かかる (levar tempo). Para perguntar \"quanto tempo / quanto mais ou menos\", usa-se どのぐらい.",
      opts: [
        "どこ = \"onde\" (pergunta lugar, não duração)",
        "どの = \"qual\" + substantivo (não pode ficar antes de verbo)",
        "どのぐらい = \"quanto (tempo/distância/quantidade)\" ✔",
        "どんな = \"que tipo de\" + substantivo (não pode ficar antes de verbo)"
      ]
    },
    tags: ["どのぐらい", "疑問詞"]
  },
  {
    id: "gr-c-016",
    type: "grammar",
    q: "A「これは {何|なん}ですか。」\nB「（　）は {日本|にほん}の おかしです。」",
    options: ["これ", "それ", "あれ", "どれ"],
    answer: 1,
    exp: {
      pt: "A: \"O que é isto?\" B: \"Isso é um doce japonês.\"",
      parts: [
        ["これ", "isto (objeto perto do falante A)"],
        ["何（なん）ですか", "o que é?"],
        ["それ", "isso (objeto perto do ouvinte A, visto por B)"],
        ["日本（にほん）の", "do Japão / japonês"],
        ["おかし", "doce / petisco"]
      ],
      kanji: [
        { k: "何", read: "なに・なん (kun) ／ カ (on)", mean: "o quê", ex: "何人（なんにん）= quantas pessoas" },
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia, sol", ex: "日曜日（にちようび）= domingo" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "日本（にほん）= Japão" }
      ],
      why: "No sistema demonstrativo こ・そ・あ, quando A pergunta sobre algo que está consigo usando これ (isto), esse mesmo objeto está perto do ouvinte quando B responde. Portanto, B deve responder usando それ (isso).",
      opts: [
        "これ = \"isto\" (perto de quem fala; mas o objeto está perto de A, não de B)",
        "それ = \"isso\" (perto do ouvinte — resposta natural a これ) ✔",
        "あれ = \"aquilo\" (longe de ambos; mas A está segurando/perto do objeto)",
        "どれ = \"qual\" (palavra interrogativa, não resposta afirmativa)"
      ]
    },
    tags: ["それ", "こそあど"]
  },
  {
    id: "gr-c-017",
    type: "grammar",
    q: "A「あそこに {大|おお}きい たてものが {見|み}えますね。（　）は {何|なん}ですか。」\nB「としょかんです。」",
    options: ["これ", "それ", "あれ", "あの"],
    answer: 2,
    exp: {
      pt: "A: \"Dá para ver um prédio grande lá longe, né? O que é aquilo?\" B: \"É uma biblioteca.\"",
      parts: [
        ["あそこに", "lá longe (lugar distante tanto de A quanto de B)"],
        ["大きい（おおきい）", "grande"],
        ["たてもの", "prédio / edifício"],
        ["が 見えます（みえます）ね", "é visível / dá para ver, né?"],
        ["あれ", "aquilo (longe de ambos)"],
        ["としょかん", "biblioteca"]
      ],
      kanji: [
        { k: "大", read: "おお(きい) (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大学（だいがく）= universidade" },
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver", ex: "見える（みえる）= ser visível" },
        { k: "何", read: "なに・なん (kun) ／ カ (on)", mean: "o quê", ex: "何時（なんじ）= que horas" }
      ],
      why: "A própria frase diz あそこに (lá longe, distante de quem fala e de quem ouve). Para retomar o prédio antes da partícula は sem repetir o substantivo, usamos o pronome da série あ: あれ (aquilo).",
      opts: [
        "これ = \"isto\" (perto de quem fala; contradiz あそこに)",
        "それ = \"isso\" (perto do ouvinte; contradiz あそこに)",
        "あれ = \"aquilo\" (longe de ambos, usado sozinho antes de は) ✔",
        "あの = \"aquele\" (precisa de um substantivo logo depois, ex.: あの たてもの)"
      ]
    },
    tags: ["あれ", "こそあど"]
  },
  {
    id: "gr-c-018",
    type: "grammar",
    q: "A「すみません、{駅|えき}は （　）から ちかいですか。」\nB「はい、あるいて 5{分|ふん}ぐらいです。」",
    options: ["これ", "この", "どれ", "ここ"],
    answer: 3,
    exp: {
      pt: "A: \"Com licença, a estação é perto daqui?\" B: \"Sim, fica a cerca de 5 minutos a pé.\"",
      parts: [
        ["すみません", "com licença"],
        ["駅（えき）は", "quanto à estação"],
        ["ここから", "daqui (ここ = este lugar + から = a partir de)"],
        ["ちかいですか", "é perto? (adjetivo-い ちかい)"],
        ["あるいて", "a pé (forma て de あるく)"],
        ["5分（ごふん）ぐらい", "cerca de 5 minutos"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "東京駅（とうきょうえき）= Estação de Tóquio" },
        { k: "分", read: "わ(かる) (kun) ／ フン・プン (on)", mean: "minuto, dividir", ex: "五分（ごふん）= cinco minutos" }
      ],
      why: "Para indicar o ponto de partida espacial (\"daqui / a partir deste lugar\"), usamos o demonstrativo de lugar ここ seguido de から: ここから ちかいですか.",
      opts: [
        "これ = \"isto\" (coisa; これから significa \"daqui em diante / a partir de agora\", no tempo)",
        "この = \"este\" (precisa de substantivo; このから é agramatical)",
        "どれ = \"qual\" (coisa, além de ser interrogativo)",
        "ここ = \"aqui\" (lugar; ここから = daqui) ✔"
      ]
    },
    tags: ["ここ", "こそあど"]
  },
  {
    id: "gr-c-019",
    type: "grammar",
    q: "A「ぎんこうは どこですか。」\nB「ほら、{白|しろ}い ビルの となりに {見|み}えますよ。（　）です。」",
    options: ["あそこ", "ここ", "そこ", "どこ"],
    answer: 0,
    exp: {
      pt: "A: \"Onde fica o banco?\" B: \"Olha, dá para ver ao lado do prédio branco. É bem ali (lá).\"",
      parts: [
        ["ぎんこう", "banco"],
        ["どこですか", "onde fica?"],
        ["ほら", "olha / veja (chama a atenção visual)"],
        ["白い（しろい）ビル", "prédio branco"],
        ["の となりに", "ao lado de"],
        ["見えます（みえます）よ", "dá para ver! (よ = informação nova)"],
        ["あそこです", "é lá (lugar distante de ambos)"]
      ],
      kanji: [
        { k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "白い 花（はな）= flor branca" },
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver", ex: "見る（みる）= olhar, ver" }
      ],
      why: "B aponta para um lugar visível à distância de ambos os falantes (ほら、白い ビルの となりに 見えますよ). O demonstrativo de lugar para algo longe tanto do falante quanto do ouvinte é あそこ.",
      opts: [
        "あそこ = \"lá / ali longe\" (lugar distante de ambos os falantes) ✔",
        "ここ = \"aqui\" (perto de quem fala; não combina com \"dá para ver ao lado do prédio\")",
        "そこ = \"aí\" (perto apenas do ouvinte, não ao longe)",
        "どこ = \"onde\" (palavra interrogativa; B está respondendo, não perguntando)"
      ]
    },
    tags: ["あそこ", "こそあど"]
  },
  {
    id: "gr-c-020",
    type: "grammar",
    q: "A「きのう いい じしょを {買|か}いました。」\nB「いいですね。（　） じしょを ちょっと {見|み}せて ください。」",
    options: ["それ", "その", "そこ", "あの"],
    answer: 1,
    exp: {
      pt: "A: \"Ontem comprei um bom dicionário.\" B: \"Que legal! Por favor, me mostre esse dicionário um pouquinho.\"",
      parts: [
        ["きのう", "ontem"],
        ["いい じしょ", "um bom dicionário"],
        ["を 買いました（かいました）", "comprei"],
        ["いいですね", "que bom / que legal"],
        ["その じしょ", "esse dicionário (que pertence a A / recém-mencionado por A)"],
        ["ちょっと", "um pouco (suaviza o pedido)"],
        ["見せて（みせて）ください", "por favor, mostre"]
      ],
      kanji: [
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買う（かう）= comprar" },
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver", ex: "見せる（みせる）= mostrar" }
      ],
      why: "Como o substantivo じしょ vem logo após a lacuna, precisamos de um determinante (この／その／あの). O dicionário é de A (o ouvinte) e acabou de ser mencionado por A — por isso usa-se その.",
      opts: [
        "それ = \"isso\" (pronome independente; não pode vir diretamente antes de じしょ)",
        "その = \"esse\" (modifica じしょ e refere-se ao que está com o ouvinte ou foi dito por ele) ✔",
        "そこ = \"aí\" (advérbio de lugar; não modifica substantivos diretamente)",
        "あの = \"aquele\" (usado para algo longe de ambos ou já conhecido por ambos no passado)"
      ]
    },
    tags: ["その", "こそあど"]
  },
  {
    id: "gr-c-021",
    type: "grammar",
    q: "A「やまださん、（　）は ともだちの リーさんです。」\nB「はじめまして、やまだです。」",
    options: ["これ", "ここ", "こちら", "この"],
    answer: 2,
    exp: {
      pt: "A: \"Yamada, este(a) é o(a) meu(minha) amigo(a) Lee.\" B: \"Prazer em conhecê-lo(a), sou Yamada.\"",
      parts: [
        ["やまださん", "Sr./Sra. Yamada"],
        ["こちらは", "esta pessoa (forma polida para apresentar alguém)"],
        ["ともだちの リーさん", "Lee, que é meu amigo / minha amiga"],
        ["はじめまして", "prazer em conhecê-lo(a) (ao se apresentar pela primeira vez)"]
      ],
      kanji: [],
      why: "Ao apresentar uma pessoa que está perto de você, usa-se sempre こちら (nunca これ, que serve apenas para objetos e seria muito rude para pessoas). こちら também serve como forma polida de ここ (aqui) e para indicar direção.",
      opts: [
        "これ = \"isto\" (apenas para coisas/objetos; nunca usado para apresentar pessoas)",
        "ここ = \"aqui\" (usado apenas para lugares)",
        "こちら = \"esta pessoa / por aqui\" (forma polida obrigatória para apresentar alguém) ✔",
        "この = \"este\" (precisa de substantivo logo depois; このは é agramatical)"
      ]
    },
    tags: ["こちら", "こそあど"]
  },
  {
    id: "gr-c-022",
    type: "grammar",
    q: "A「もう ひるごはんを {食|た}べましたか。」\nB「いいえ、（　）です。これから {食|た}べます。」",
    options: ["もう", "まだ", "また", "すぐ"],
    answer: 1,
    exp: {
      pt: "A: \"Você já almoçou?\" B: \"Não, ainda não. Vou comer agora.\"",
      parts: [
        ["もう", "já (em perguntas no passado: もう〜ましたか)"],
        ["ひるごはん", "almoço"],
        ["を 食べましたか（たべましたか）", "comeu?"],
        ["いいえ、まだです", "não, ainda não (resposta negativa padrão a もう〜ましたか)"],
        ["これから", "agora / a partir de agora"],
        ["食べます（たべます）", "vou comer"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer, refeição", ex: "食べ物（たべもの）= comida" }
      ],
      why: "Na pergunta もう〜ましたか (Você já…?), a resposta negativa padrão em japonês é いいえ、まだです (Não, ainda não) ou いいえ、まだ〜ていません. A frase seguinte (これから 食べます = vou comer agora) confirma que a ação ainda não ocorreu.",
      opts: [
        "もう = \"já\" (usado em respostas afirmativas: はい、もう 食べました)",
        "まだ = \"ainda não\" (いいえ、まだです é a resposta fixa negativa para もう) ✔",
        "また = \"de novo / novamente\" (não se usa com いいえ、〜です)",
        "すぐ = \"logo / imediatamente\" (não se usa como いいえ、すぐです)"
      ]
    },
    tags: ["まだ", "もう", "副詞"]
  },
  {
    id: "gr-c-023",
    type: "grammar",
    q: "{私|わたし}は にちようびに （　） こうえんへ {行|い}きます。",
    options: ["あまり", "ぜんぜん", "よく", "とても"],
    answer: 2,
    exp: {
      pt: "Aos domingos, eu frequentemente vou ao parque.",
      parts: [
        ["私（わたし）は", "eu (tópico)"],
        ["にちようびに", "aos domingos (に marca tempo específico)"],
        ["よく", "frequentemente / muitas vezes"],
        ["こうえんへ", "para o parque"],
        ["行きます（いきます）", "vou (presente habitual afirmativo)"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu, privado", ex: "私の 本（ほん）= meu livro" },
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "旅行（りょこう）= viagem" }
      ],
      why: "O verbo 行きます está na forma afirmativa e expressa um hábito (aos domingos). O advérbio de frequência que acompanha verbos de ação na afirmativa é よく (frequentemente).",
      opts: [
        "あまり = \"não muito\" (exige verbo na negativa: あまり 行きません)",
        "ぜんぜん = \"nem um pouco\" (exige verbo na negativa: ぜんぜん 行きません)",
        "よく = \"frequentemente / muitas vezes\" (combina com verbo de ação afirmativo) ✔",
        "とても = \"muito\" (modifica adjetivos como とても 大きい, não verbos de movimento como 行く)"
      ]
    },
    tags: ["よく", "副詞"]
  },
  {
    id: "gr-c-024",
    type: "grammar",
    q: "{私|わたし}は コーヒーを （　） {飲|の}みません。ときどき {飲|の}みます。",
    options: ["とても", "よく", "ぜんぜん", "あまり"],
    answer: 3,
    exp: {
      pt: "Eu não bebo muito café. Bebo de vez em quando.",
      parts: [
        ["私（わたし）は", "eu (tópico)"],
        ["コーヒーを", "café (objeto direto)"],
        ["あまり 〜ません", "não ~ muito / quase não ~"],
        ["飲みません（のみません）", "não bebo"],
        ["ときどき", "às vezes / de vez em quando"],
        ["飲みます（のみます）", "bebo"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私たち（わたしたち）= nós" },
        { k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" }
      ],
      why: "A frase tem verbo negativo (飲みません) e logo depois acrescenta ときどき 飲みます (bebo às vezes). Como a pessoa bebe um pouco (não zero), o advérbio correto é あまり (não muito), e não ぜんぜん (nunca / de jeito nenhum).",
      opts: [
        "とても = \"muito\" (usa-se com adjetivos afirmativos, não com 飲みません)",
        "よく = \"frequentemente\" (usa-se na afirmativa e contradiz ときどき)",
        "ぜんぜん = \"nada / nunca\" (indica 0%, contradizendo ときどき 飲みます)",
        "あまり = \"não muito\" (combina com 飲みません e com ときどき 飲みます) ✔"
      ]
    },
    tags: ["あまり〜ない", "副詞"]
  },
  {
    id: "gr-c-025",
    type: "grammar",
    q: "けさは おなかが いたかったですから、あさごはんを （　） {食|た}べませんでした。",
    options: ["ぜんぜん", "とても", "よく", "もっと"],
    answer: 0,
    exp: {
      pt: "Como hoje de manhã eu estava com dor de barriga, não comi nada no café da manhã.",
      parts: [
        ["けさ", "hoje de manhã"],
        ["おなかが いたかったです", "estava com dor de barriga (passado de いたい)"],
        ["から", "porque / como (motivo)"],
        ["あさごはんを", "café da manhã (objeto direto)"],
        ["ぜんぜん 〜ませんでした", "não ~ nada / nem um pouco"],
        ["食べませんでした（たべませんでした）", "não comi"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べる（たべる）= comer" }
      ],
      why: "O verbo está no passado negativo (食べませんでした). Entre as alternativas, apenas ぜんぜん (nada / nem um pouco) se constrói obrigatoriamente com frases negativas: ぜんぜん 食べませんでした.",
      opts: [
        "ぜんぜん = \"nada / nem um pouco\" (combina com a negativa 食べませんでした) ✔",
        "とても = \"muito\" (não se usa para negar ação com 食べませんでした)",
        "よく = \"frequentemente / bem\" (usa-se na afirmativa)",
        "もっと = \"mais\" (usa-se em comparações ou pedidos afirmativos, não com 食べませんでした)"
      ]
    },
    tags: ["ぜんぜん〜ない", "副詞"]
  },
  {
    id: "gr-c-026",
    type: "grammar",
    q: "この ケーキは （　） おいしいです。",
    options: ["あまり", "ぜんぜん", "すぐ", "とても"],
    answer: 3,
    exp: {
      pt: "Este bolo é muito gostoso.",
      parts: [
        ["この", "este(a)"],
        ["ケーキ", "bolo"],
        ["は", "partícula de tópico"],
        ["とても", "muito (intensificador de adjetivos)"],
        ["おいしいです", "é gostoso / delicioso"]
      ],
      kanji: [],
      why: "おいしいです é um adjetivo-い na forma afirmativa. Para intensificar um adjetivo na afirmativa (\"muito gostoso\"), usamos とても.",
      opts: [
        "あまり = \"não muito\" (exige negativa: あまり おいしくないです)",
        "ぜんぜん = \"nem um pouco\" (exige negativa: ぜんぜん おいしくないです)",
        "すぐ = \"imediatamente / logo\" (modifica verbos de ação, não o adjetivo おいしい)",
        "とても = \"muito\" (intensificador padrão de adjetivos na afirmativa) ✔"
      ]
    },
    tags: ["とても", "副詞"]
  },
  {
    id: "gr-c-027",
    type: "grammar",
    q: "A「すみません、（　） まって ください。」\nB「はい、いいですよ。」",
    options: ["ちょっと", "とても", "あまり", "ぜんぜん"],
    answer: 0,
    exp: {
      pt: "A: \"Com licença, espere um pouquinho, por favor.\" B: \"Sim, tudo bem.\"",
      parts: [
        ["すみません", "com licença / desculpe"],
        ["ちょっと", "um pouco / um instante"],
        ["まって ください", "por favor, espere (forma て de まつ + ください)"],
        ["はい、いいですよ", "sim, tudo bem / claro"]
      ],
      kanji: [],
      why: "ちょっと まって ください (\"Espere um pouco, por favor\") é uma expressão fundamental do dia a dia. ちょっと indica uma pequena quantidade de tempo e também suaviza pedidos educados.",
      opts: [
        "ちょっと = \"um pouco / um instante\" (combina perfeitamente com まって ください) ✔",
        "とても = \"muito\" (não modifica o pedido まって ください)",
        "あまり = \"não muito\" (exige forma negativa)",
        "ぜんぜん = \"nem um pouco\" (exige forma negativa)"
      ]
    },
    tags: ["ちょっと", "副詞"]
  },
  {
    id: "gr-c-028",
    type: "grammar",
    q: "{私|わたし}は くだものの {中|なか}で りんごが （　） {好|す}きです。",
    options: ["よく", "いちばん", "あまり", "ぜんぜん"],
    answer: 1,
    exp: {
      pt: "Entre as frutas, maçã é a que eu mais gosto.",
      parts: [
        ["私（わたし）は", "eu (tópico)"],
        ["くだものの 中（なか）で", "entre as frutas (grupo de comparação)"],
        ["りんごが", "maçã (sujeito de 好き)"],
        ["いちばん", "o mais / em primeiro lugar (superlativo)"],
        ["好き（すき）です", "gosto"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私（わたし）= eu" },
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro, meio", ex: "一日中（いちにちじゅう）= o dia todo" },
        { k: "好", read: "す(き) (kun) ／ コウ (on)", mean: "gostar", ex: "好き（すき）= gostar" }
      ],
      why: "A estrutura 「Aの 中で Bが いちばん 〜」 (Entre A, B é o mais ~) é o padrão do superlativo no JLPT N5. Além disso, 好きです está na afirmativa, eliminando あまり e ぜんぜん.",
      opts: [
        "よく = \"frequentemente / bem\" (não forma superlativo e não se usa antes de 好きです)",
        "いちばん = \"o mais / número 1\" (padrão fixo com 〜の 中で) ✔",
        "あまり = \"não muito\" (exige negativa: あまり 好きじゃないです)",
        "ぜんぜん = \"nem um pouco\" (exige negativa: ぜんぜん 好きじゃないです)"
      ]
    },
    tags: ["いちばん", "副詞"]
  },
  {
    id: "gr-c-029",
    type: "grammar",
    q: "A「きょうは とても たのしかったです。ありがとうございました。」\nB「いいえ、（　） あそびに {来|き}て くださいね。」",
    options: ["まだ", "もう", "あまり", "また"],
    answer: 3,
    exp: {
      pt: "A: \"Hoje foi muito divertido. Muito obrigado.\" B: \"Imagina, venha nos visitar de novo, tá?\"",
      parts: [
        ["きょうは", "hoje (tópico)"],
        ["とても たのしかったです", "foi muito divertido (passado de たのしい)"],
        ["ありがとうございました", "muito obrigado (no passado, por algo que acabou)"],
        ["いいえ", "de nada / imagina"],
        ["また", "novamente / de novo"],
        ["あそびに 来て（きて）くださいね", "venha passear/visitar, por favor, tá? (ね busca empatia)"]
      ],
      kanji: [
        { k: "来", read: "く(る)・き(て) (kun) ／ ライ (on)", mean: "vir", ex: "来週（らいしゅう）= semana que vem" }
      ],
      why: "A despede-se agradecendo pelo encontro de hoje, e B convida A a vir visitar novamente. O advérbio para \"de novo / mais uma vez\" é また (ex.: また 来て ください, また あした).",
      opts: [
        "まだ = \"ainda\" (não faz sentido em convite de despedida)",
        "もう = \"já\" (não combina com o convite あそびに 来て ください)",
        "あまり = \"não muito\" (exige negativa)",
        "また = \"novamente / de novo\" (convite clássico: また あそびに 来て ください) ✔"
      ]
    },
    tags: ["また", "副詞"]
  },
  {
    id: "gr-c-030",
    type: "grammar",
    q: "{時間|じかん}が ありませんから、（　） {出|で}かけましょう。",
    options: ["すぐ", "まだ", "あまり", "よく"],
    answer: 0,
    exp: {
      pt: "Como não temos tempo, vamos sair imediatamente!",
      parts: [
        ["時間（じかん）が ありません", "não há tempo"],
        ["から", "porque / como"],
        ["すぐ", "imediatamente / logo / já"],
        ["出かけましょう（でかけましょう）", "vamos sair! (forma ましょう de 出かける)"]
      ],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "tempo, hora", ex: "三時（さんじ）= três horas" },
        { k: "間", read: "あいだ・ま (kun) ／ カン (on)", mean: "intervalo, entre", ex: "一時間（いちじかん）= uma hora" },
        { k: "出", read: "で(る)・だ(す) (kun) ／ シュツ (on)", mean: "sair, tirar", ex: "出口（でぐち）= saída" }
      ],
      why: "Como \"não há tempo\" (時間が ありませんから), a ação precisa acontecer sem demora. O advérbio すぐ significa \"imediatamente / sem demora\".",
      opts: [
        "すぐ = \"imediatamente / logo\" (combina com a urgência de 時間が ありません) ✔",
        "まだ = \"ainda\" (não faz sentido com ましょう nessa situação de pressa)",
        "あまり = \"não muito\" (exige forma negativa)",
        "よく = \"frequentemente\" (não expressa urgência imediata)"
      ]
    },
    tags: ["すぐ", "副詞"]
  },
  {
    id: "gr-c-031",
    type: "grammar",
    q: "はるに なって、（　） あたたかく なりました。",
    options: ["あまり", "だんだん", "ぜんぜん", "まだ"],
    answer: 1,
    exp: {
      pt: "A primavera chegou e foi ficando quente aos poucos.",
      parts: [
        ["はるに なって", "tendo chegado a primavera (はる + に なる na forma て)"],
        ["だんだん", "aos poucos / gradualmente"],
        ["あたたかく", "quente / ameno (forma adverbial く de あたたかい)"],
        ["なりました", "ficou / tornou-se (passado de なる)"]
      ],
      kanji: [],
      why: "だんだん (gradualmente / aos poucos) acompanha com muita frequência verbos de mudança como 〜く なる / 〜に なる para indicar uma transformação progressiva, como a mudança de temperatura entre as estações.",
      opts: [
        "あまり = \"não muito\" (exige negativa: あたたかく なりませんでした)",
        "だんだん = \"aos poucos / gradualmente\" (combina com 〜く なりました) ✔",
        "ぜんぜん = \"nem um pouco\" (exige negativa)",
        "まだ = \"ainda\" (não combina com なりました no passado afirmativo; exigiria なって いません)"
      ]
    },
    tags: ["だんだん", "副詞"]
  },
  {
    id: "gr-c-032",
    type: "grammar",
    q: "{私|わたし}は よく わかりませんから、（　） ゆっくり {話|はな}して ください。",
    options: ["あまり", "ぜんぜん", "もっと", "まだ"],
    answer: 2,
    exp: {
      pt: "Como eu não entendo bem, por favor fale mais devagar.",
      parts: [
        ["私（わたし）は", "eu (tópico)"],
        ["よく わかりません", "não entendo bem"],
        ["から", "porque / como"],
        ["もっと", "mais (em maior grau)"],
        ["ゆっくり", "devagar / calmamente"],
        ["話して（はなして）ください", "por favor, fale (forma て de 話す + ください)"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私（わたし）= eu" },
        { k: "話", read: "はな(す)・はなし (kun) ／ ワ (on)", mean: "falar, conversa", ex: "電話（でんわ）= telefone" }
      ],
      why: "Para pedir que alguém aumente o grau de uma ação ou característica (\"mais devagar\", \"mais alto\", \"mais uma vez\"), usamos もっと antes do advérbio ou adjetivo: もっと ゆっくり 話して ください.",
      opts: [
        "あまり = \"não muito\" (exige forma negativa, não combina com 話して ください)",
        "ぜんぜん = \"nem um pouco\" (exige forma negativa)",
        "もっと = \"mais\" (aumenta o grau: もっと ゆっくり = mais devagar) ✔",
        "まだ = \"ainda\" (não faz sentido em pedido de falar mais devagar)"
      ]
    },
    tags: ["もっと", "副詞"]
  },
  {
    id: "gr-c-033",
    type: "grammar",
    q: "（{家|いえ}で）\n{母|はは}「ばんごはんが できましたよ。さあ、{食|た}べましょう。」\n{子|こ}「わあ、カレーですね。（　）。」",
    options: ["ごちそうさまでした", "おやすみなさい", "いってきます", "いただきます"],
    answer: 3,
    exp: {
      pt: "(Em casa) Mãe: \"O jantar ficou pronto! Vamos comer.\" Filho(a): \"Uau, é curry! Obrigado(a) pela comida (bom apetite).\"",
      parts: [
        ["家（いえ）で", "em casa"],
        ["母（はは）", "mãe"],
        ["ばんごはん", "jantar"],
        ["が できましたよ", "ficou pronto!"],
        ["さあ、食べましょう（たべましょう）", "vamos lá, vamos comer"],
        ["子（こ）", "filho(a) / criança"],
        ["カレーですね", "é curry, né!"],
        ["いただきます", "expressão dita antes de comer"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" },
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe", ex: "お母さん（おかあさん）= mamãe" },
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食事（しょくじ）= refeição" },
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança, filho", ex: "子ども（こども）= criança" }
      ],
      why: "Antes de começar uma refeição, diz-se sempre いただきます em sinal de gratidão pelo alimento e por quem o preparou.",
      opts: [
        "ごちそうさまでした = dito DEPOIS de terminar a refeição",
        "おやすみなさい = \"boa noite\" (ao ir dormir)",
        "いってきます = \"estou saindo\" (ao sair de casa)",
        "いただきます = expressão fixa dita ANTES de comer ✔"
      ]
    },
    tags: ["いただきます", "あいさつ"]
  },
  {
    id: "gr-c-034",
    type: "grammar",
    q: "（レストランで {食|た}べた あとで）\nA「とても おいしかったです。（　）。」\nB「ありがとうございました。また どうぞ。」",
    options: ["いただきます", "ごちそうさまでした", "おかえりなさい", "はじめまして"],
    answer: 1,
    exp: {
      pt: "(Depois de comer no restaurante) A: \"Estava muito gostoso. Obrigado pela refeição.\" B: \"Muito obrigado. Volte sempre.\"",
      parts: [
        ["レストランで", "no restaurante"],
        ["食べた（たべた）あとで", "depois de comer (forma た + あとで)"],
        ["とても おいしかったです", "estava muito gostoso"],
        ["ごちそうさまでした", "expressão de agradecimento após a refeição"],
        ["また どうぞ", "volte sempre / por favor, venha de novo"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べる（たべる）= comer" }
      ],
      why: "O contexto indica 食べた あとで (depois de comer) e A elogia no passado (おいしかったです). Ao terminar uma refeição, usa-se ごちそうさまでした.",
      opts: [
        "いただきます = dito ANTES de começar a comer",
        "ごちそうさまでした = expressão fixa dita DEPOIS de comer ✔",
        "おかえりなさい = \"bem-vindo de volta\" (a quem chega em casa)",
        "はじめまして = \"prazer em conhecê-lo\" (no primeiro encontro)"
      ]
    },
    tags: ["ごちそうさまでした", "あいさつ"]
  },
  {
    id: "gr-c-035",
    type: "grammar",
    q: "（あさ {家|いえ}を {出|で}るとき）\nA「（　）。」\nB「いってらっしゃい。」",
    options: ["いってきます", "ただいま", "おかえりなさい", "おやすみなさい"],
    answer: 0,
    exp: {
      pt: "(De manhã, ao sair de casa) A: \"Estou indo (já volto).\" B: \"Vá com cuidado (até mais).\"",
      parts: [
        ["あさ", "de manhã"],
        ["家（いえ）を 出る（でる）とき", "quando sai de casa (を marca o ponto de saída)"],
        ["いってきます", "estou indo (literalmente: vou e volto)"],
        ["いってらっしゃい", "vá bem / até mais (resposta de quem fica em casa)"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" },
        { k: "出", read: "で(る) (kun) ／ シュツ (on)", mean: "sair", ex: "出る（でる）= sair" }
      ],
      why: "Ao sair de casa, quem parte diz いってきます (\"vou e volto\") e quem fica responde いってらっしゃい. É um par fixo muito cobrado no N5.",
      opts: [
        "いってきます = dito por quem sai de casa (forma par com いってらっしゃい) ✔",
        "ただいま = dito por quem VOLTA para casa",
        "おかえりなさい = resposta dada a quem volta para casa (par de ただいま)",
        "おやすみなさい = \"boa noite\" ao ir dormir"
      ]
    },
    tags: ["いってきます", "いってらっしゃい", "あいさつ"]
  },
  {
    id: "gr-c-036",
    type: "grammar",
    q: "（ゆうがた {家|いえ}で）\nA「ただいま。」\nB「（　）。ごはんが できて いますよ。」",
    options: ["いってらっしゃい", "いらっしゃいませ", "おかえりなさい", "おやすみなさい"],
    answer: 2,
    exp: {
      pt: "(À tarde/noite, em casa) A: \"Cheguei!\" B: \"Bem-vindo(a) de volta! A comida já está pronta.\"",
      parts: [
        ["ゆうがた", "fim de tarde / começo da noite"],
        ["家（いえ）で", "em casa"],
        ["ただいま", "cheguei (dito ao retornar para casa)"],
        ["おかえりなさい", "bem-vindo(a) de volta (resposta a ただいま)"],
        ["ごはんが できて いますよ", "a comida já está pronta!"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家族（かぞく）= família" }
      ],
      why: "Quando alguém chega em casa e diz ただいま (\"cheguei\"), quem já está em casa responde com o par fixo おかえりなさい (\"bem-vindo de volta\").",
      opts: [
        "いってらっしゃい = dito a quem está SAINDO de casa (par de いってきます)",
        "いらっしゃいませ = \"bem-vindo\" dito por atendentes em lojas/restaurantes a clientes",
        "おかえりなさい = \"bem-vindo de volta\" (resposta fixa a ただいま em casa) ✔",
        "おやすみなさい = \"boa noite\" ao ir dormir"
      ]
    },
    tags: ["ただいま", "おかえりなさい", "あいさつ"]
  },
  {
    id: "gr-c-037",
    type: "grammar",
    q: "（{先生|せんせい}の へやに {入|はい}るとき）\nA「（　）。たなかです。」\nB「はい、どうぞ {入|はい}って ください。」",
    options: ["どういたしまして", "おやすみなさい", "ごちそうさまでした", "しつれいします"],
    answer: 3,
    exp: {
      pt: "(Ao entrar na sala do professor) A: \"Com licença. Sou Tanaka.\" B: \"Sim, por favor, pode entrar.\"",
      parts: [
        ["先生（せんせい）の へや", "sala do professor"],
        ["に 入る（はいる）とき", "ao entrar em (に marca destino do verbo 入る)"],
        ["しつれいします", "com licença (ao entrar na sala de alguém ou ao se retirar)"],
        ["どうぞ 入って（はいって）ください", "por favor, pode entrar"]
      ],
      kanji: [
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "antes, à frente", ex: "先週（せんしゅう）= semana passada" },
        { k: "生", read: "い(きる)・う(まれる) (kun) ／ セイ (on)", mean: "vida, nascer", ex: "学生（がくせい）= estudante" },
        { k: "入", read: "はい(る)・い(れる) (kun) ／ ニュウ (on)", mean: "entrar, colocar", ex: "入口（いりぐち）= entrada" }
      ],
      why: "Ao entrar na sala de um professor, escritório ou sala de aula (ou ao se retirar antes dos outros), usa-se a expressão educada しつれいします (\"com licença [pelo incômodo]\").",
      opts: [
        "どういたしまして = \"de nada\" (resposta a agradecimento)",
        "おやすみなさい = \"boa noite\" (ao ir dormir)",
        "ごちそうさまでした = \"obrigado pela refeição\" (após comer)",
        "しつれいします = \"com licença\" (expressão polida ao entrar/sair de uma sala) ✔"
      ]
    },
    tags: ["しつれいします", "あいさつ"]
  },
  {
    id: "gr-c-038",
    type: "grammar",
    q: "（みちで）\nA「（　）、ポストは どこですか。」\nB「あの かどを {左|ひだり}へ まがって ください。」",
    options: ["すみません", "ありがとう", "さようなら", "どういたしまして"],
    answer: 0,
    exp: {
      pt: "(Na rua) A: \"Com licença, onde fica a caixa de correio?\" B: \"Vire à esquerda naquela esquina, por favor.\"",
      parts: [
        ["みちで", "na rua / no caminho"],
        ["すみません", "com licença (para abordar alguém e fazer uma pergunta)"],
        ["ポスト", "caixa de correio"],
        ["どこですか", "onde fica?"],
        ["あの かどを", "naquela esquina (を marca ponto de passagem/curva)"],
        ["左（ひだり）へ まがって ください", "vire à esquerda, por favor"]
      ],
      kanji: [
        { k: "左", read: "ひだり (kun) ／ サ (on)", mean: "esquerda", ex: "左手（ひだりて）= mão esquerda" }
      ],
      why: "すみません serve tanto para pedir desculpas quanto para chamar educadamente a atenção de alguém desconhecido antes de perguntar algo (\"Com licença, …\").",
      opts: [
        "すみません = \"com licença / desculpe\" (usado para abordar alguém na rua) ✔",
        "ありがとう = \"obrigado\" (usado após receber ajuda, não antes de perguntar)",
        "さようなら = \"adeus / tchau\" (despedida)",
        "どういたしまして = \"de nada\" (resposta a agradecimento)"
      ]
    },
    tags: ["すみません", "あいさつ"]
  },
  {
    id: "gr-c-039",
    type: "grammar",
    q: "A「たなかさん、きのうは ほんとうに ありがとうございました。」\nB「いいえ、（　）。」",
    options: ["おねがいします", "どういたしまして", "しつれいします", "はじめまして"],
    answer: 1,
    exp: {
      pt: "A: \"Tanaka, muito obrigado mesmo por ontem.\" B: \"Imagina, de nada.\"",
      parts: [
        ["きのうは", "quanto a ontem"],
        ["ほんとうに", "realmente / verdadeiramente"],
        ["ありがとうございました", "muito obrigado(a)"],
        ["いいえ", "não / imagina (modéstia ao receber agradecimento)"],
        ["どういたしまして", "de nada / não há de quê"]
      ],
      kanji: [],
      why: "Em resposta a um agradecimento (ありがとうございました), usa-se いいえ、どういたしまして (\"Imagina, de nada\").",
      opts: [
        "おねがいします = \"por favor\" (usado para pedir algo)",
        "どういたしまして = \"de nada\" (resposta padrão a ありがとうございます) ✔",
        "しつれいします = \"com licença\" (ao entrar/sair de um local)",
        "はじめまして = \"prazer em conhecê-lo\" (no primeiro encontro)"
      ]
    },
    tags: ["どういたしまして", "あいさつ"]
  },
  {
    id: "gr-c-040",
    type: "grammar",
    q: "（タクシーで）\nA「どちらまで {行|い}きますか。」\nB「{駅|えき}まで （　）。」",
    options: ["いただきます", "どういたしまして", "おねがいします", "ごちそうさまでした"],
    answer: 2,
    exp: {
      pt: "(No táxi) A: \"Até onde o(a) senhor(a) vai?\" B: \"Até a estação, por favor.\"",
      parts: [
        ["タクシーで", "no táxi"],
        ["どちらまで", "até onde (forma polida de どこまで)"],
        ["行きますか（いきますか）", "vai?"],
        ["駅（えき）まで", "até a estação"],
        ["おねがいします", "por favor (ao solicitar um serviço ou favor)"]
      ],
      kanji: [
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" },
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅（えき）= estação" }
      ],
      why: "Para solicitar um serviço (como dizer o destino ao taxista, fazer um pedido ou entregar um documento), usa-se 〜おねがいします (\"~, por favor\").",
      opts: [
        "いただきます = expressão antes de comer/beber",
        "どういたしまして = \"de nada\" (resposta a agradecimento)",
        "おねがいします = \"por favor\" (usado para pedir um serviço: 駅まで おねがいします) ✔",
        "ごちそうさまでした = expressão depois de comer"
      ]
    },
    tags: ["おねがいします", "あいさつ"]
  },
  {
    id: "gr-c-041",
    type: "grammar",
    q: "（{会社|かいしゃ}で）\nA「（　）。キムです。どうぞ よろしく おねがいします。」\nB「やまだです。こちらこそ よろしく おねがいします。」",
    options: ["ただいま", "おやすみなさい", "いってきます", "はじめまして"],
    answer: 3,
    exp: {
      pt: "(Na empresa) A: \"Prazer em conhecê-lo. Sou Kim. Muito prazer (conto com você).\" B: \"Sou Yamada. O prazer é todo meu.\"",
      parts: [
        ["会社（かいしゃ）で", "na empresa"],
        ["はじめまして", "prazer em conhecê-lo(a) (saudação de apresentação)"],
        ["キムです", "sou Kim"],
        ["どうぞ よろしく おねがいします", "muito prazer / conto com sua consideração"],
        ["こちらこそ", "eu é que agradeço / igualmente"]
      ],
      kanji: [
        { k: "会", read: "あ(う) (kun) ／ カイ (on)", mean: "encontrar, reunir", ex: "会社（かいしゃ）= empresa" },
        { k: "社", read: "シャ (on)", mean: "empresa, sociedade", ex: "社長（しゃちょう）= presidente de empresa" }
      ],
      why: "A está se apresentando pela primeira vez (dizendo seu nome e どうぞ よろしく おねがいします). A saudação de abertura em qualquer apresentação inicial é はじめまして.",
      opts: [
        "ただいま = \"cheguei\" (ao voltar para casa)",
        "おやすみなさい = \"boa noite\" (ao ir dormir)",
        "いってきます = \"estou saindo\" (ao sair de casa)",
        "はじめまして = \"prazer em conhecê-lo\" (abertura de apresentação) ✔"
      ]
    },
    tags: ["はじめまして", "あいさつ"]
  },
  {
    id: "gr-c-042",
    type: "grammar",
    q: "（よる {家|いえ}で）\nA「もう 11{時|じ}ですね。{私|わたし}は ねます。（　）。」\nB「はい、また あした。」",
    options: ["おやすみなさい", "おはよう ございます", "こんにちは", "いってらっしゃい"],
    answer: 0,
    exp: {
      pt: "(À noite, em casa) A: \"Já são 11 horas, né? Eu vou dormir. Boa noite.\" B: \"Certo, até amanhã.\"",
      parts: [
        ["よる", "à noite"],
        ["家（いえ）で", "em casa"],
        ["もう 11時（じゅういちじ）ですね", "já são 11 horas, né?"],
        ["私（わたし）は ねます", "eu vou dormir"],
        ["おやすみなさい", "boa noite (antes de dormir)"],
        ["また あした", "até amanhã"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora, tempo", ex: "何時（なんじ）= que horas" },
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私（わたし）= eu" }
      ],
      why: "É noite (よる), já são 11 horas e A diz 私は ねます (vou dormir). A saudação usada antes de dormir é おやすみなさい (boa noite / durma bem).",
      opts: [
        "おやすみなさい = \"boa noite\" (dito antes de ir dormir) ✔",
        "おはよう ございます = \"bom dia\" (saudação da manhã)",
        "こんにちは = \"olá / boa tarde\" (saudação durante o dia)",
        "いってらっしゃい = dito a quem está saindo de casa"
      ]
    },
    tags: ["おやすみなさい", "あいさつ"]
  },
  {
    id: "gr-c-043",
    type: "grammar",
    q: "（{店|みせ}で）\nA「（　）。」\nB「すみません、{白|しろ}い シャツは ありますか。」",
    options: ["おかえりなさい", "いらっしゃいませ", "いただきます", "しつれいします"],
    answer: 1,
    exp: {
      pt: "(Na loja) A: \"Bem-vindo(a)!\" B: \"Com licença, vocês têm camisa branca?\"",
      parts: [
        ["店（みせ）で", "na loja"],
        ["いらっしゃいませ", "bem-vindo(a) (saudação de lojas e restaurantes aos clientes)"],
        ["すみません", "com licença"],
        ["白い（しろい）シャツ", "camisa branca"],
        ["は ありますか", "há / vocês têm?"]
      ],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja", ex: "店員（てんいん）= atendente de loja" },
        { k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "白い（しろい）= branco" }
      ],
      why: "O diálogo se passa em uma loja (店で), onde o atendente A recebe o cliente B, que em seguida pergunta por uma camisa branca. A saudação usada por funcionários para dar boas-vindas a clientes é いらっしゃいませ.",
      opts: [
        "おかえりなさい = \"bem-vindo de volta\" (usado em casa para a família)",
        "いらっしゃいませ = \"bem-vindo(a)\" (usado em lojas e restaurantes para clientes) ✔",
        "いただきます = dito antes de comer",
        "しつれいします = \"com licença\" (ao entrar na sala de alguém)"
      ]
    },
    tags: ["いらっしゃいませ", "あいさつ"]
  },
  {
    id: "gr-c-044",
    type: "grammar",
    q: "（きっさてんで）\nA「{何|なに}に しますか。」\nB「コーヒーと ケーキ（　）。」",
    options: ["が います", "に あります", "を ください", "を どうぞ"],
    answer: 2,
    exp: {
      pt: "(Na cafeteria) A: \"O que vai pedir (escolher)?\" B: \"Um café e um bolo, por favor.\"",
      parts: [
        ["きっさてんで", "na cafeteria"],
        ["何（なに）に しますか", "o que vai escolher/pedir? (〜に する = decidir por)"],
        ["コーヒーと ケーキ", "café e bolo"],
        ["を ください", "por favor, me dê (pedido educado de um item)"]
      ],
      kanji: [
        { k: "何", read: "なに・なん (kun) ／ カ (on)", mean: "o quê", ex: "何を（なにを）= o quê (objeto)" }
      ],
      why: "Para pedir comida, bebida ou um produto em uma loja ou cafeteria, usa-se a estrutura 「[substantivo] を ください」 (\"Me dê ~, por favor\").",
      opts: [
        "が います = \"há / existe\" (usado apenas para seres vivos)",
        "に あります = \"está em\" (expressa existência/localização, não faz pedido)",
        "を ください = \"por favor, me dê\" (estrutura padrão para fazer pedidos) ✔",
        "を どうぞ = どうぞ é dito por quem OFERECE algo, não por quem pede"
      ]
    },
    tags: ["をください", "あいさつ"]
  },
  {
    id: "gr-c-045",
    type: "grammar",
    q: "（びょういんで）\nA「すみません、ここに すわっても いいですか。」\nB「はい、（　）。」",
    options: ["ください", "すみません", "ありがとう", "どうぞ"],
    answer: 3,
    exp: {
      pt: "(No hospital) A: \"Com licença, posso me sentar aqui?\" B: \"Sim, fique à vontade (por favor).\"",
      parts: [
        ["びょういんで", "no hospital"],
        ["すみません", "com licença"],
        ["ここに", "aqui (に indica o ponto onde se senta)"],
        ["すわっても いいですか", "posso sentar? (forma て + も いいですか = permissão)"],
        ["はい、どうぞ", "sim, por favor / fique à vontade"]
      ],
      kanji: [],
      why: "Quando alguém pede permissão (〜ても いいですか = posso…?) ou quando oferecemos algo (assento, bebida, passagem), respondemos convidando educadamente com どうぞ (\"por favor / fique à vontade\").",
      opts: [
        "ください = \"me dê / por favor faça\" (usado para pedir algo para si, não para conceder permissão)",
        "すみません = \"desculpe / com licença\" (não concede permissão)",
        "ありがとう = \"obrigado\" (não faz sentido ao dar permissão para alguém sentar)",
        "どうぞ = \"por favor / fique à vontade\" (resposta natural para conceder permissão ou oferecer algo) ✔"
      ]
    },
    tags: ["どうぞ", "あいさつ"]
  }
);

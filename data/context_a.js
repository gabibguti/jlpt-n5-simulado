window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  // ===== OBJETOS DO COTIDIANO (cx-a-001 ~ cx-a-005) =====
  {
    id: "cx-a-001",
    type: "context",
    q: "おかねを （　）の なかに いれました。",
    options: ["かさ", "さいふ", "めがね", "とけい"],
    answer: 1,
    exp: {
      pt: "Coloquei o dinheiro dentro da carteira.",
      parts: [
        ["おかね（お金）", "dinheiro"],
        ["を", "partícula de objeto direto"],
        ["さいふ（財布）", "carteira"],
        ["の なかに", "dentro de"],
        ["いれました（入れました）", "coloquei (passado educado de いれる)"]
      ],
      kanji: [
        { k: "金", read: "かね (kun) ／ キン (on)", mean: "dinheiro, ouro", ex: "お金（おかね）= dinheiro" },
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro, meio", ex: "中（なか）= dentro" },
        { k: "入", read: "い・れる／はい・る (kun) ／ ニュウ (on)", mean: "colocar, entrar", ex: "入れる（いれる）= colocar dentro" }
      ],
      why: "O verbo いれる (colocar dentro) junto com おかね (dinheiro) pede さいふ (carteira). Os outros objetos não servem para guardar dinheiro dentro.",
      opts: [
        "かさ（傘）= guarda-chuva — não se guarda dinheiro dentro de um guarda-chuva",
        "さいふ（財布）= carteira — lugar onde se guarda dinheiro ✔",
        "めがね（眼鏡）= óculos — acessório para os olhos, sem espaço interno para dinheiro",
        "とけい（時計）= relógio — serve para ver as horas"
      ]
    },
    tags: ["さいふ"]
  },
  {
    id: "cx-a-002",
    type: "context",
    q: "かんじの いみが わかりませんから、（　）を みます。",
    options: ["じしょ", "ちず", "きっぷ", "はがき"],
    answer: 0,
    exp: {
      pt: "Como não sei o significado do kanji, vou olhar no dicionário.",
      parts: [
        ["かんじ（漢字）", "kanji"],
        ["の", "partícula de posse/ligação ('de')"],
        ["いみ（意味）", "significado"],
        ["が", "partícula de sujeito (usada com わかる)"],
        ["わかりませんから", "porque não sei / não entendo"],
        ["じしょ（辞書）", "dicionário"],
        ["を みます（見ます）", "olho, consulto"]
      ],
      kanji: [
        { k: "見", read: "み・る (kun) ／ ケン (on)", mean: "ver, olhar", ex: "見る（みる）= ver, olhar" },
        { k: "書", read: "か・く (kun) ／ ショ (on)", mean: "escrever, livro", ex: "辞書（じしょ）= dicionário" }
      ],
      why: "Quando não sabemos o significado (いみ) de um kanji ou palavra, consultamos um じしょ (dicionário).",
      opts: [
        "じしょ（辞書）= dicionário — usado para consultar significados e leituras ✔",
        "ちず（地図）= mapa — usado para ver ruas e lugares",
        "きっぷ（切符）= bilhete, passagem — usado para andar de trem ou entrar em locais",
        "はがき（葉書）= cartão-postal — enviado pelo correio"
      ]
    },
    tags: ["じしょ"]
  },
  {
    id: "cx-a-003",
    type: "context",
    q: "あめが ふって いますから、（　）を もって いきます。",
    options: ["かぎ", "はこ", "かさ", "さら"],
    answer: 2,
    exp: {
      pt: "Como está chovendo, vou levar um guarda-chuva.",
      parts: [
        ["あめ（雨）", "chuva"],
        ["が", "partícula de sujeito"],
        ["ふって います（降っています）", "está caindo / está chovendo"],
        ["から", "porque, como (causa)"],
        ["かさ（傘）", "guarda-chuva"],
        ["を もって いきます（持って行きます）", "vou levar (segurar e ir)"]
      ],
      kanji: [
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "雨（あめ）= chuva" },
        { k: "行", read: "い・く (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "A expressão あめが ふって います (está chovendo) indica que é preciso levar um かさ (guarda-chuva).",
      opts: [
        "かぎ（鍵）= chave — serve para abrir e trancar portas",
        "はこ（箱）= caixa — recipiente para guardar coisas",
        "かさ（傘）= guarda-chuva — usado quando está chovendo ✔",
        "さら（皿）= prato — utensílio para servir comida"
      ]
    },
    tags: ["かさ"]
  },
  {
    id: "cx-a-004",
    type: "context",
    q: "てがみを だしますから、ゆうびんきょくで （　）を かいます。",
    options: ["きっぷ", "しゃしん", "かばん", "きって"],
    answer: 3,
    exp: {
      pt: "Como vou enviar uma carta, vou comprar selos nos correios.",
      parts: [
        ["てがみ（手紙）", "carta"],
        ["を だします（出します）", "envio, posto"],
        ["から", "porque"],
        ["ゆうびんきょく（郵便局）", "correios"],
        ["で", "partícula de local da ação"],
        ["きって（切手）", "selo postal"],
        ["を かいます（買います）", "compro"]
      ],
      kanji: [
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "手紙（てがみ）= carta" },
        { k: "出", read: "だ・す／で・る (kun) ／ シュツ (on)", mean: "enviar, sair", ex: "出す（だす）= enviar, tirar" },
        { k: "買", read: "か・う (kun) ／ バイ (on)", mean: "comprar", ex: "買う（かう）= comprar" }
      ],
      why: "Para enviar uma carta (てがみを だす) nos correios (ゆうびんきょく), compra-se きって (selo postal). Atenção para não confundir きって com きっぷ (passagem/bilhete), uma pegadinha clássica do N5.",
      opts: [
        "きっぷ（切符）= bilhete/passagem — compra-se na estação para andar de trem",
        "しゃしん（写真）= fotografia — não é necessário para postar uma carta",
        "かばん（鞄）= bolsa, pasta — não é o item comprado nos correios para enviar cartas",
        "きって（切手）= selo postal — comprado nos correios para enviar cartas ✔"
      ]
    },
    tags: ["きって"]
  },
  {
    id: "cx-a-005",
    type: "context",
    q: "（　）が ありませんから、ドアを あける ことが できません。",
    options: ["かぎ", "はし", "かみ", "えんぴつ"],
    answer: 0,
    exp: {
      pt: "Como não tenho a chave, não consigo abrir a porta.",
      parts: [
        ["かぎ（鍵）", "chave"],
        ["が ありませんから", "porque não há / não tenho"],
        ["ドア", "porta"],
        ["を あける ことが できません", "não consigo abrir (〜ことができる = poder/conseguir)"]
      ],
      kanji: [
        { k: "開", read: "あ・ける／あ・く (kun) ／ カイ (on)", mean: "abrir", ex: "開ける（あける）= abrir" }
      ],
      why: "Para abrir uma porta trancada (ドアを あける) é necessário ter a chave (かぎ).",
      opts: [
        "かぎ（鍵）= chave — necessária para abrir portas trancadas ✔",
        "はし（箸／橋）= hashis (palitinhos) ou ponte — não serve para abrir portas",
        "かみ（紙）= papel — não serve para abrir portas",
        "えんぴつ（鉛筆）= lápis — usado para escrever"
      ]
    },
    tags: ["かぎ"]
  },

  // ===== COMIDA E BEBIDA (cx-a-006 ~ cx-a-009) =====
  {
    id: "cx-a-006",
    type: "context",
    q: "あまい コーヒーが すきですから、いつも （　）を たくさん いれます。",
    options: ["しお", "しょうゆ", "さとう", "みず"],
    answer: 2,
    exp: {
      pt: "Como gosto de café doce, sempre coloco bastante açúcar.",
      parts: [
        ["あまい（甘い）", "doce (adjetivo-い)"],
        ["コーヒー", "café"],
        ["が すきですから", "porque gosto de"],
        ["いつも", "sempre"],
        ["さとう（砂糖）", "açúcar"],
        ["を たくさん", "bastante, muito"],
        ["いれます（入れます）", "coloco"]
      ],
      kanji: [
        { k: "入", read: "い・れる (kun) ／ ニュウ (on)", mean: "colocar dentro", ex: "入れる（いれる）= colocar" },
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água", ex: "水（みず）= água" }
      ],
      why: "A pista principal é あまい (doce): o ingrediente que deixa o café doce é さとう (açúcar).",
      opts: [
        "しお（塩）= sal — deixa a comida salgada, não doce",
        "しょうゆ（醤油）= molho de soja (shoyu) — tempero salgado",
        "さとう（砂糖）= açúcar — adoça o café ✔",
        "みず（水）= água — não adoça o café"
      ]
    },
    tags: ["さとう"]
  },
  {
    id: "cx-a-007",
    type: "context",
    q: "やおやで （　）を かって、サラダを つくります。",
    options: ["ぎゅうにく", "パン", "さかな", "やさい"],
    answer: 3,
    exp: {
      pt: "Vou comprar legumes na quitanda e fazer salada.",
      parts: [
        ["やおや（八百屋）", "quitanda / hortifrúti"],
        ["で", "partícula de local da ação"],
        ["やさい（野菜）", "legumes, verduras"],
        ["を かって（買って）", "comprar e... (forma て de かう)"],
        ["サラダ", "salada"],
        ["を つくります（作ります）", "faço, preparo"]
      ],
      kanji: [
        { k: "買", read: "か・う (kun) ／ バイ (on)", mean: "comprar", ex: "買う（かう）= comprar" },
        { k: "魚", read: "さかな (kun) ／ ギョ (on)", mean: "peixe", ex: "魚（さかな）= peixe" }
      ],
      why: "Na やおや (quitanda/verdureiro) vendem-se legumes e verduras (やさい) e frutas, que são a base de uma サラダ (salada). Carne, pão e peixe se compram em にくや, パンや e さかなや.",
      opts: [
        "ぎゅうにく（牛肉）= carne bovina — compra-se no açougue (にくや), não na quitanda",
        "パン = pão — compra-se na padaria (パンや), não na quitanda",
        "さかな（魚）= peixe — compra-se na peixaria (さかなや)",
        "やさい（野菜）= legumes e verduras — comprados na やおや para fazer salada ✔"
      ]
    },
    tags: ["やさい"]
  },
  {
    id: "cx-a-008",
    type: "context",
    q: "まいあさ パンを たべて、つめたい （　）を のみます。",
    options: ["ぎゅうにゅう", "ぎゅうにく", "ぶたにく", "とりにく"],
    answer: 0,
    exp: {
      pt: "Todas as manhãs eu como pão e bebo leite gelado.",
      parts: [
        ["まいあさ（毎朝）", "todas as manhãs"],
        ["パン", "pão"],
        ["を たべて（食べて）", "como e..."],
        ["つめたい（冷たい）", "gelado, frio (para objetos/bebidas)"],
        ["ぎゅうにゅう（牛乳）", "leite"],
        ["を のみます（飲みます）", "bebo"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada, todo", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "食", read: "た・べる (kun) ／ ショク (on)", mean: "comer", ex: "食べる（たべる）= comer" },
        { k: "飲", read: "の・む (kun) ／ イン (on)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "O verbo のみます (beber) exige uma bebida. Entre as alternativas, apenas ぎゅうにゅう (leite) é bebida — cuidado com o som parecido entre ぎゅうにゅう (leite) e ぎゅうにく (carne bovina)!",
      opts: [
        "ぎゅうにゅう（牛乳）= leite — única bebida entre as opções ✔",
        "ぎゅうにく（牛肉）= carne bovina — alimento sólido, não se bebe",
        "ぶたにく（豚肉）= carne de porco — alimento sólido, não se bebe",
        "とりにく（鶏肉）= carne de frango — alimento sólido, não se bebe"
      ]
    },
    tags: ["ぎゅうにゅう"]
  },
  {
    id: "cx-a-009",
    type: "context",
    q: "りんごや みかんを たくさん かいました。（　）が だいすきですから。",
    options: ["やさい", "くだもの", "にく", "おかし"],
    answer: 1,
    exp: {
      pt: "Comprei muitas maçãs e mexericas. Porque adoro frutas.",
      parts: [
        ["りんご", "maçã"],
        ["や", "partícula 'e' (para exemplos não exaustivos)"],
        ["みかん", "mexerica, tangerina"],
        ["を たくさん かいました", "comprei muito(s)"],
        ["くだもの（果物）", "frutas"],
        ["が だいすきですから", "porque adoro (だいすき = gostar muito)"]
      ],
      kanji: [
        { k: "大", read: "おお・きい (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大好き（だいすき）= adorar" },
        { k: "物", read: "もの (kun) ／ ブツ・モツ (on)", mean: "coisa", ex: "食べ物（たべもの）= comida" }
      ],
      why: "りんご (maçã) e みかん (mexerica) são exemplos de くだもの (frutas).",
      opts: [
        "やさい（野菜）= legumes e verduras — maçã e mexerica não são verduras",
        "くだもの（果物）= frutas — categoria a que pertencem りんご e みかん ✔",
        "にく（肉）= carne — não corresponde a maçã nem mexerica",
        "おかし（お菓子）= doces, salgadinhos — não são frutas naturais"
      ]
    },
    tags: ["くだもの"]
  },

  // ===== LUGARES (cx-a-010 ~ cx-a-013) =====
  {
    id: "cx-a-010",
    type: "context",
    q: "（　）で ほんを かりました。",
    options: ["えいがかん", "びょういん", "ぎんこう", "としょかん"],
    answer: 3,
    exp: {
      pt: "Peguei livros emprestados na biblioteca.",
      parts: [
        ["としょかん（図書館）", "biblioteca"],
        ["で", "partícula de local da ação"],
        ["ほん（本）", "livro"],
        ["を かりました（借りました）", "peguei emprestado (passado de かりる)"]
      ],
      kanji: [
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "本（ほん）= livro" },
        { k: "書", read: "か・く (kun) ／ ショ (on)", mean: "escrever, livro", ex: "図書館（としょかん）= biblioteca" }
      ],
      why: "O lugar onde se pegam livros emprestados (ほんを かりる) é a としょかん (biblioteca).",
      opts: [
        "えいがかん（映画館）= cinema — lugar onde se assiste a filmes",
        "びょういん（病院）= hospital — lugar onde se vai quando está doente",
        "ぎんこう（銀行）= banco — lugar para lidar com dinheiro",
        "としょかん（図書館）= biblioteca — lugar onde se pegam livros emprestados ✔"
      ]
    },
    tags: ["としょかん"]
  },
  {
    id: "cx-a-011",
    type: "context",
    q: "（　）へ いって、おかねを だします。",
    options: ["ぎんこう", "こうばん", "えいがかん", "びょういん"],
    answer: 0,
    exp: {
      pt: "Vou ao banco sacar dinheiro.",
      parts: [
        ["ぎんこう（銀行）", "banco"],
        ["へ いって（行って）", "ir para ... e (forma て de いく)"],
        ["おかね（お金）", "dinheiro"],
        ["を だします（出します）", "saco, retiro"]
      ],
      kanji: [
        { k: "行", read: "い・く (kun) ／ コウ (on)", mean: "ir", ex: "銀行（ぎんこう）= banco" },
        { k: "金", read: "かね (kun) ／ キン (on)", mean: "dinheiro", ex: "お金（おかね）= dinheiro" },
        { k: "出", read: "だ・す (kun) ／ シュツ (on)", mean: "tirar, sair", ex: "出す（だす）= tirar, sacar" }
      ],
      why: "A expressão おかねを だす (sacar dinheiro) acontece no ぎんこう (banco).",
      opts: [
        "ぎんこう（銀行）= banco — lugar onde se saca ou deposita dinheiro ✔",
        "こうばん（交番）= posto policial — lugar para pedir ajuda à polícia ou informações de endereço",
        "えいがかん（映画館）= cinema — lugar para assistir a filmes",
        "びょういん（病院）= hospital — lugar para tratamento médico"
      ]
    },
    tags: ["ぎんこう"]
  },
  {
    id: "cx-a-012",
    type: "context",
    q: "さいふを なくしましたから、（　）へ いきます。",
    options: ["ゆうびんきょく", "こうばん", "きっさてん", "としょかん"],
    answer: 1,
    exp: {
      pt: "Como perdi minha carteira, vou ao posto policial.",
      parts: [
        ["さいふ（財布）", "carteira"],
        ["を なくしました", "perdi (passado de なくす)"],
        ["から", "porque, como"],
        ["こうばん（交番）", "posto policial (kōban)"],
        ["へ いきます（行きます）", "vou para"]
      ],
      kanji: [
        { k: "行", read: "い・く (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "No Japão, quando alguém perde um objeto como a carteira (さいふを なくす), vai ao こうばん (posto policial de bairro) para registrar a perda ou ver se alguém entregou.",
      opts: [
        "ゆうびんきょく（郵便局）= correios — serve para cartas, encomendas e selos",
        "こうばん（交番）= posto policial — lugar onde se reportam objetos perdidos ✔",
        "きっさてん（喫茶店）= cafeteria — lugar para tomar café ou chá",
        "としょかん（図書館）= biblioteca — lugar para ler e emprestar livros"
      ]
    },
    tags: ["こうばん"]
  },
  {
    id: "cx-a-013",
    type: "context",
    q: "ともだちと （　）で コーヒーを のみながら はなしました。",
    options: ["やおや", "ほんや", "きっさてん", "くすりや"],
    answer: 2,
    exp: {
      pt: "Conversei com um amigo enquanto tomava café na cafeteria.",
      parts: [
        ["ともだち（友達）", "amigo"],
        ["と", "com (companhia)"],
        ["きっさてん（喫茶店）", "cafeteria"],
        ["で", "em (local da ação)"],
        ["コーヒーを のみながら", "enquanto tomava café (〜ながら = enquanto faz)"],
        ["はなしました（話しました）", "conversei"]
      ],
      kanji: [
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友達（ともだち）= amigo" },
        { k: "飲", read: "の・む (kun) ／ イン (on)", mean: "beber", ex: "飲む（のむ）= beber" },
        { k: "話", read: "はな・す (kun) ／ ワ (on)", mean: "falar, conversar", ex: "話す（はなす）= falar" }
      ],
      why: "O local onde se toma café (コーヒーを のむ) e conversa com amigos é a きっさてん (cafeteria).",
      opts: [
        "やおや（八百屋）= quitanda — loja de verduras e frutas",
        "ほんや（本屋）= livraria — loja de livros e revistas",
        "きっさてん（喫茶店）= cafeteria — lugar onde se servem café, chá e lanches leves ✔",
        "くすりや（薬屋）= farmácia — loja onde se compram remédios"
      ]
    },
    tags: ["きっさてん"]
  },

  // ===== PROFISSÕES E PESSOAS (cx-a-014 ~ cx-a-016) =====
  {
    id: "cx-a-014",
    type: "context",
    q: "あには びょういんで はたらいて います。（　）です。",
    options: ["いしゃ", "けいかん", "せいと", "かいしゃいん"],
    answer: 0,
    exp: {
      pt: "Meu irmão mais velho trabalha no hospital. Ele é médico.",
      parts: [
        ["あに（兄）", "irmão mais velho (da própria família)"],
        ["は", "partícula de tópico"],
        ["びょういん（病院）", "hospital"],
        ["で はたらいて います", "está trabalhando / trabalha em"],
        ["いしゃ（医者）", "médico"],
        ["です", "é (forma educada)"]
      ],
      kanji: [
        { k: "兄", read: "あに (kun) ／ ケイ (on)", mean: "irmão mais velho", ex: "兄（あに）= meu irmão mais velho" }
      ],
      why: "A pista é びょういんで はたらいて います (trabalha no hospital). A profissão correspondente entre as opções é いしゃ (médico).",
      opts: [
        "いしゃ（医者）= médico — trabalha em hospital ✔",
        "けいかん（警官）= policial — trabalha na polícia / こうばん",
        "せいと（生徒）= aluno (ensino médio/fundamental) — estuda na escola",
        "かいしゃいん（会社員）= funcionário de empresa — trabalha em uma empresa (かいしゃ)"
      ]
    },
    tags: ["いしゃ"]
  },
  {
    id: "cx-a-015",
    type: "context",
    q: "ワンさんは ちゅうごくから にほんへ べんきょうに きました。だいがくの （　）です。",
    options: ["かいしゃいん", "けいかん", "りゅうがくせい", "いしゃ"],
    answer: 2,
    exp: {
      pt: "O Sr./A Sra. Wang veio da China ao Japão para estudar. É estudante intercambista da universidade.",
      parts: [
        ["ワンさん", "Sr./Sra. Wang"],
        ["ちゅうごく（中国）から", "da China"],
        ["にほん（日本）へ", "para o Japão"],
        ["べんきょう（勉強）に きました", "veio para estudar (〜に くる = vir para)"],
        ["だいがく（大学）の", "da universidade"],
        ["りゅうがくせい（留学生）", "estudante estrangeiro / intercambista"]
      ],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "meio, centro", ex: "中国（ちゅうごく）= China" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "外国（がいこく）= país estrangeiro" },
        { k: "学", read: "まな・ぶ (kun) ／ ガク (on)", mean: "estudar", ex: "大学（だいがく）= universidade" },
        { k: "生", read: "い・きる (kun) ／ セイ (on)", mean: "vida, estudante", ex: "学生（がくせい）= estudante" }
      ],
      why: "Alguém que vem de outro país para estudar em uma universidade no Japão é um りゅうがくせい (estudante intercambista/estrangeiro).",
      opts: [
        "かいしゃいん（会社員）= funcionário de empresa — não descreve um aluno universitário vindo para estudar",
        "けいかん（警官）= policial — profissão ligada à segurança",
        "りゅうがくせい（留学生）= estudante intercambista — veio do exterior para estudar ✔",
        "いしゃ（医者）= médico — profissão de saúde"
      ]
    },
    tags: ["りゅうがくせい"]
  },
  {
    id: "cx-a-016",
    type: "context",
    q: "おとうとは こうばんで はたらいて います。（　）です。",
    options: ["せんせい", "けいかん", "いしゃ", "りゅうがくせい"],
    answer: 1,
    exp: {
      pt: "Meu irmão mais novo trabalha em um posto policial. Ele é policial.",
      parts: [
        ["おとうと（弟）", "irmão mais novo (da própria família)"],
        ["は", "partícula de tópico"],
        ["こうばん（交番）で", "no posto policial"],
        ["はたらいて います（働いています）", "trabalha / está trabalhando"],
        ["けいかん（警官）", "policial"],
        ["です", "é (forma educada)"]
      ],
      kanji: [
        { k: "弟", read: "おとうと (kun) ／ テイ・ダイ (on)", mean: "irmão mais novo", ex: "弟（おとうと）= meu irmão mais novo" },
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "anterior, mestre", ex: "先生（せんせい）= professor" }
      ],
      why: "Quem trabalha no こうばん (posto policial de bairro) é o けいかん (policial).",
      opts: [
        "せんせい（先生）= professor(a) — trabalha na escola ou universidade",
        "けいかん（警官）= policial — trabalha no posto policial (こうばん) ✔",
        "いしゃ（医者）= médico — trabalha no hospital",
        "りゅうがくせい（留学生）= estudante intercambista — estuda em escola ou universidade"
      ]
    },
    tags: ["けいかん"]
  },

  // ===== PARTES DA CASA E MOBÍLIA (cx-a-017 ~ cx-a-020) =====
  {
    id: "cx-a-017",
    type: "context",
    q: "いえに はいる とき、（　）で くつを ぬぎます。",
    options: ["げんかん", "だいどころ", "おふろ", "にわ"],
    answer: 0,
    exp: {
      pt: "Ao entrar em casa, tiramos os sapatos na entrada.",
      parts: [
        ["いえ（家）に はいる とき", "quando entra em casa"],
        ["げんかん（玄関）", "hall de entrada (genkan)"],
        ["で", "em (local da ação)"],
        ["くつ（靴）", "sapatos"],
        ["を ぬぎます（脱ぎます）", "tiro (calçados/roupas)"]
      ],
      kanji: [
        { k: "家", read: "いえ／うち (kun) ／ カ (on)", mean: "casa, família", ex: "家（いえ）= casa" },
        { k: "入", read: "はい・る (kun) ／ ニュウ (on)", mean: "entrar", ex: "入る（はいる）= entrar" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora, quando", ex: "時（とき）= momento, quando" }
      ],
      why: "Na cultura japonesa, tira-se os sapatos (くつを ぬぐ) no げんかん (hall de entrada da casa) antes de subir para o interior.",
      opts: [
        "げんかん（玄関）= entrada da casa (genkan) — local onde se tiram os sapatos ✔",
        "だいどころ（台所）= cozinha — local onde se cozinha",
        "おふろ（お風呂）= banho / banheira — local para tomar banho",
        "にわ（庭）= jardim / quintal — área externa da casa"
      ]
    },
    tags: ["げんかん"]
  },
  {
    id: "cx-a-018",
    type: "context",
    q: "ははは いま （　）で ばんごはんを つくって います。",
    options: ["げんかん", "だいどころ", "ろうか", "おてあらい"],
    answer: 1,
    exp: {
      pt: "Minha mãe está fazendo o jantar na cozinha agora.",
      parts: [
        ["はは（母）は", "minha mãe (tópico)"],
        ["いま（今）", "agora"],
        ["だいどころ（台所）で", "na cozinha"],
        ["ばんごはん（晩ご飯）", "jantar"],
        ["を つくって います（作っています）", "está fazendo / preparando"]
      ],
      kanji: [
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe", ex: "母（はは）= minha mãe" },
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今（いま）= agora" }
      ],
      why: "O cômodo da casa onde se prepara comida (ばんごはんを つくる) é a だいどころ (cozinha).",
      opts: [
        "げんかん（玄関）= entrada da casa — onde se tiram os sapatos",
        "だいどころ（台所）= cozinha — local onde se preparam as refeições ✔",
        "ろうか（廊下）= corredor — área de passagem",
        "おてあらい（お手洗い）= banheiro / toalete — não se cozinha lá"
      ]
    },
    tags: ["だいどころ"]
  },
  {
    id: "cx-a-019",
    type: "context",
    q: "いえの （　）に きれいな はなが たくさん さいて います。",
    options: ["かいだん", "ろうか", "にわ", "へや"],
    answer: 2,
    exp: {
      pt: "Muitas flores bonitas estão florescendo no jardim de casa.",
      parts: [
        ["いえ（家）の", "da casa"],
        ["にわ（庭）に", "no jardim / quintal"],
        ["きれいな", "bonitas (adjetivo-な)"],
        ["はな（花）", "flores"],
        ["が たくさん", "muitas"],
        ["さいて います（咲いています）", "estão florescendo (forma ています de さく)"]
      ],
      kanji: [
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "花（はな）= flor" },
        { k: "家", read: "いえ (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" }
      ],
      why: "O verbo さく (florescer, abrir-se em flor) combinado com はな (flores) indica um espaço externo onde plantas crescem: にわ (jardim/quintal).",
      opts: [
        "かいだん（階段）= escada — usada para subir e descer andares",
        "ろうか（廊下）= corredor — passagem interna",
        "にわ（庭）= jardim / quintal — espaço onde flores nascem e florescem ✔",
        "へや（部屋）= quarto / cômodo — ambiente interno onde flores não costumam florescer no chão"
      ]
    },
    tags: ["にわ"]
  },
  {
    id: "cx-a-020",
    type: "context",
    q: "エレベーターが ありませんから、（　）で にかいへ いきます。",
    options: ["まど", "ドア", "にわ", "かいだん"],
    answer: 3,
    exp: {
      pt: "Como não há elevador, vou para o segundo andar pela escada.",
      parts: [
        ["エレベーター", "elevador"],
        ["が ありませんから", "porque não há"],
        ["かいだん（階段）で", "pela escada (で = meio)"],
        ["にかい（二階）へ", "para o segundo andar"],
        ["いきます（行きます）", "vou"]
      ],
      kanji: [
        { k: "二", read: "ふた・つ (kun) ／ ニ (on)", mean: "dois", ex: "二階（にかい）= segundo andar" },
        { k: "行", read: "い・く (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "Quando não há エレベーター (elevador) para subir ao segundo andar (にかい), usa-se a かいだん (escada).",
      opts: [
        "まど（窓）= janela — abertura na parede para luz e ar",
        "ドア = porta — serve para entrar e sair de um cômodo, não para subir andares",
        "にわ（庭）= jardim — área externa",
        "かいだん（階段）= escada — alternativa ao elevador para subir de andar ✔"
      ]
    },
    tags: ["かいだん"]
  },

  // ===== ROUPAS E ACESSÓRIOS (cx-a-021 ~ cx-a-024) =====
  {
    id: "cx-a-021",
    type: "context",
    q: "くつを はく まえに、（　）を はきます。",
    options: ["ぼうし", "くつした", "めがね", "うわぎ"],
    answer: 1,
    exp: {
      pt: "Antes de calçar os sapatos, coloco as meias.",
      parts: [
        ["くつ（靴）を はく", "calçar sapatos"],
        ["まえに（前に）", "antes de"],
        ["くつした（靴下）", "meias"],
        ["を はきます", "calço / visto (usado da cintura para baixo)"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes, frente", ex: "前（まえ）= frente, antes" },
        { k: "下", read: "した (kun) ／ カ・ゲ (on)", mean: "embaixo", ex: "靴下（くつした）= meia (lit. 'embaixo do sapato')" }
      ],
      why: "Além do sentido lógico (colocar meias antes dos sapatos), o verbo はく só é usado para peças vestidas da cintura para baixo ou nos pés (くつ, くつした, ズボン, スカート). Cada uma das outras opções usa um verbo diferente.",
      opts: [
        "ぼうし（帽子）= chapéu/boné — usa o verbo かぶる, não はく",
        "くつした（靴下）= meias — coloca-se antes dos sapatos e usa o verbo はく ✔",
        "めがね（眼鏡）= óculos — usa o verbo かける, não はく",
        "うわぎ（上着）= casaco/jaqueta — usa o verbo きる, não はく"
      ]
    },
    tags: ["くつした"]
  },
  {
    id: "cx-a-022",
    type: "context",
    q: "あには いつも くろい （　）を かぶって でかけます。",
    options: ["くつ", "ズボン", "ぼうし", "シャツ"],
    answer: 2,
    exp: {
      pt: "Meu irmão mais velho sempre sai usando um chapéu preto.",
      parts: [
        ["あに（兄）は", "meu irmão mais velho (tópico)"],
        ["いつも", "sempre"],
        ["くろい（黒い）", "preto (adjetivo-い)"],
        ["ぼうし（帽子）", "chapéu, boné"],
        ["を かぶって でかけます", "sai usando (かぶる = pôr na cabeça; でかける = sair de casa)"]
      ],
      kanji: [
        { k: "兄", read: "あに (kun) ／ ケイ・キョウ (on)", mean: "irmão mais velho", ex: "兄（あに）= meu irmão mais velho" },
        { k: "黒", read: "くろ・い (kun) ／ コク (on)", mean: "preto", ex: "黒い（くろい）= preto" },
        { k: "出", read: "で・る／だ・す (kun) ／ シュツ (on)", mean: "sair, tirar", ex: "出かける（でかける）= sair de casa" }
      ],
      why: "O verbo かぶる (colocar na cabeça) combina exclusivamente com ぼうし (chapéu/boné). Cada uma das outras peças usa um verbo diferente.",
      opts: [
        "くつ（靴）= sapatos — calçam-se nos pés com はく",
        "ズボン = calça — veste-se nas pernas com はく",
        "ぼうし（帽子）= chapéu/boné — coloca-se na cabeça com かぶる ✔",
        "シャツ = camisa — veste-se no tronco com きる"
      ]
    },
    tags: ["ぼうし"]
  },
  {
    id: "cx-a-023",
    type: "context",
    q: "へやの なかは あたたかいですから、（　）を ぬいで ください。",
    options: ["めがね", "とけい", "かさ", "うわぎ"],
    answer: 3,
    exp: {
      pt: "Como está quentinho dentro do quarto, por favor tire o casaco.",
      parts: [
        ["へや（部屋）の なかは", "dentro do quarto"],
        ["あたたかいですから", "porque está quente/agradável"],
        ["うわぎ（上着）", "casaco, jaqueta"],
        ["を ぬいで ください", "por favor tire (forma て de ぬぐ + ください)"]
      ],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro", ex: "中（なか）= dentro" },
        { k: "上", read: "うえ／うわ (kun) ／ ジョウ (on)", mean: "cima, por cima", ex: "上着（うわぎ）= casaco, paletó" }
      ],
      why: "O verbo ぬぐ significa tirar roupas ou calçados. Num ambiente aquecido (あたたかい), tira-se o うわぎ (casaco/jaqueta). Note que めがね e とけい não usam ぬぐ.",
      opts: [
        "めがね（眼鏡）= óculos — não se usa ぬぐ para óculos (usa-se とる/はずす)",
        "とけい（時計）= relógio — não se usa ぬぐ para relógio",
        "かさ（傘）= guarda-chuva — objeto que se carrega na mão, não roupa que se tira com ぬぐ",
        "うわぎ（上着）= casaco/jaqueta — roupa externa que se tira com ぬぐ em ambientes quentes ✔"
      ]
    },
    tags: ["うわぎ"]
  },
  {
    id: "cx-a-024",
    type: "context",
    q: "めが わるいですから、ほんを よむ とき （　）を かけます。",
    options: ["めがね", "くつ", "ネクタイ", "ぼうし"],
    answer: 0,
    exp: {
      pt: "Como minha visão é ruim, uso óculos quando leio livros.",
      parts: [
        ["め（目）が わるいですから", "porque meus olhos/minha visão são ruins"],
        ["ほん（本）を よむ とき", "quando leio livros"],
        ["めがね（眼鏡）", "óculos"],
        ["を かけます", "coloco / uso (verbo próprio para óculos)"]
      ],
      kanji: [
        { k: "目", read: "め (kun) ／ モク (on)", mean: "olho", ex: "目（め）= olho" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "本（ほん）= livro" },
        { k: "読", read: "よ・む (kun) ／ ドク (on)", mean: "ler", ex: "読む（よむ）= ler" }
      ],
      why: "A expressão fixa para usar óculos em japonês é めがねを かける. Além disso, めが わるい (ter vista ruim) confirma o contexto.",
      opts: [
        "めがね（眼鏡）= óculos — usado para enxergar melhor, com o verbo かける ✔",
        "くつ（靴）= sapatos — usa-se com はく",
        "ネクタイ = gravata — usa-se com しめる (amarrar/apertar)",
        "ぼうし（帽子）= chapéu — usa-se com かぶる"
      ]
    },
    tags: ["めがね"]
  },

  // ===== TRANSPORTE (cx-a-025 ~ cx-a-027) =====
  {
    id: "cx-a-025",
    type: "context",
    q: "にほんから がいこくへ （　）で いきます。とても はやいです。",
    options: ["じてんしゃ", "ひこうき", "ちかてつ", "バス"],
    answer: 1,
    exp: {
      pt: "Vou do Japão para o exterior de avião. É muito rápido.",
      parts: [
        ["にほん（日本）から", "do Japão"],
        ["がいこく（外国）へ", "para o exterior / país estrangeiro"],
        ["ひこうき（飛行機）で", "de avião (で = meio de transporte)"],
        ["いきます（行きます）", "vou"],
        ["とても はやいです（速いです）", "é muito rápido"]
      ],
      kanji: [
        { k: "外", read: "そと (kun) ／ ガイ (on)", mean: "fora, exterior", ex: "外国（がいこく）= país estrangeiro" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "外国（がいこく）= exterior" },
        { k: "行", read: "い・く (kun) ／ コウ (on)", mean: "ir", ex: "飛行機（ひこうき）= avião" }
      ],
      why: "Como o Japão é um arquipélago, o meio de transporte muito rápido (とても はやい) para viajar do Japão ao exterior (がいこく) é o ひこうき (avião).",
      opts: [
        "じてんしゃ（自転車）= bicicleta — impossível cruzar o mar para outro país",
        "ひこうき（飛行機）= avião — meio rápido para viagens internacionais ✔",
        "ちかてつ（地下鉄）= metrô — transporte urbano subterrâneo",
        "バス = ônibus — transporte rodoviário, não cruza oceanos"
      ]
    },
    tags: ["ひこうき"]
  },
  {
    id: "cx-a-026",
    type: "context",
    q: "おとうとは にわで （　）に のる れんしゅうを して います。",
    options: ["ひこうき", "でんしゃ", "じてんしゃ", "ちかてつ"],
    answer: 2,
    exp: {
      pt: "Meu irmão mais novo está praticando andar de bicicleta no quintal.",
      parts: [
        ["おとうと（弟）は", "meu irmão mais novo"],
        ["にわ（庭）で", "no quintal / jardim"],
        ["じてんしゃ（自転車）に のる", "andar de bicicleta"],
        ["れんしゅう（練習）を して います", "está praticando"]
      ],
      kanji: [
        { k: "弟", read: "おとうと (kun) ／ テイ (on)", mean: "irmão mais novo", ex: "弟（おとうと）= irmão mais novo" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro, veículo", ex: "自転車（じてんしゃ）= bicicleta" }
      ],
      why: "O único veículo em que uma criança pode praticar andar no quintal (にわで のる れんしゅうを する) é a じてんしゃ (bicicleta).",
      opts: [
        "ひこうき（飛行機）= avião — não cabe nem se pratica no quintal",
        "でんしゃ（電車）= trem — circula sobre trilhos públicos",
        "じてんしゃ（自転車）= bicicleta — veículo que crianças praticam no quintal ✔",
        "ちかてつ（地下鉄）= metrô — trem subterrâneo urbano"
      ]
    },
    tags: ["じてんしゃ"]
  },
  {
    id: "cx-a-027",
    type: "context",
    q: "みちは くるまが おおいですから、バスより （　）の ほうが はやいです。",
    options: ["タクシー", "じどうしゃ", "ふね", "ちかてつ"],
    answer: 3,
    exp: {
      pt: "Como há muitos carros na rua, o metrô é mais rápido do que o ônibus.",
      parts: [
        ["みち（道）は", "na rua / estrada"],
        ["くるま（車）が おおいですから", "porque há muitos carros"],
        ["バスより", "do que o ônibus"],
        ["ちかてつ（地下鉄）の ほうが", "o metrô (é mais...)"],
        ["はやいです（速いです）", "é rápido"]
      ],
      kanji: [
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro", ex: "車（くるま）= carro" },
        { k: "多", read: "おお・い (kun) ／ タ (on)", mean: "muito", ex: "多い（おおい）= numeroso, muito" },
        { k: "下", read: "した (kun) ／ カ (on)", mean: "embaixo", ex: "地下鉄（ちかてつ）= metrô" }
      ],
      why: "Se a rua (みち) está cheia de carros (くるまが おおい), outros veículos de rua também pegam trânsito. O ちかてつ (metrô, lit. 'ferrovia subterrânea') evita o trânsito e é mais rápido.",
      opts: [
        "タクシー = táxi — também fica preso no trânsito de carros",
        "じどうしゃ（自動車）= automóvel — também circula na rua com trânsito",
        "ふね（船）= barco/navio — transporte aquático, não serve para trajetos urbanos na cidade",
        "ちかてつ（地下鉄）= metrô — anda sob a terra, sem trânsito de carros ✔"
      ]
    },
    tags: ["ちかてつ"]
  },

  // ===== KATAKANA (cx-a-028 ~ cx-a-033) =====
  {
    id: "cx-a-028",
    type: "context",
    q: "ハンカチを ズボンの （　）に いれました。",
    options: ["ポケット", "ボタン", "コート", "ネクタイ"],
    answer: 0,
    exp: {
      pt: "Coloquei o lenço no bolso da calça.",
      parts: [
        ["ハンカチ", "lenço de pano"],
        ["を", "partícula de objeto direto"],
        ["ズボンの", "da calça"],
        ["ポケットに", "no bolso"],
        ["いれました（入れました）", "coloquei dentro"]
      ],
      kanji: [
        { k: "入", read: "い・れる (kun) ／ ニュウ (on)", mean: "colocar dentro", ex: "入れる（いれる）= colocar dentro" }
      ],
      why: "Um lenço (ハンカチ) guarda-se dentro do ポケット (bolso) da calça (ズボン). A partícula に + いれる indica colocar algo dentro de um espaço.",
      opts: [
        "ポケット = bolso — parte da calça onde se guarda um lenço ✔",
        "ボタン = botão — peça para fechar roupas, não serve para guardar algo dentro",
        "コート = sobretudo/casaco — outra peça de roupa, não parte da calça",
        "ネクタイ = gravata — acessório usado no pescoço"
      ]
    },
    tags: ["ポケット"]
  },
  {
    id: "cx-a-029",
    type: "context",
    q: "（　）に つめたい みずを いれて のみました。",
    options: ["スプーン", "フォーク", "コップ", "ナイフ"],
    answer: 2,
    exp: {
      pt: "Coloquei água gelada no copo e bebi.",
      parts: [
        ["コップに", "no copo"],
        ["つめたい（冷たい）", "gelada, fria"],
        ["みず（水）", "água"],
        ["を いれて（入れて）", "coloquei e..."],
        ["のみました（飲みました）", "bebi"]
      ],
      kanji: [
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água", ex: "水（みず）= água" },
        { k: "飲", read: "の・む (kun) ／ イン (on)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "Para colocar água (みずを いれる) e beber (のむ), o único recipiente entre as alternativas é コップ (copo). Os demais são talheres.",
      opts: [
        "スプーン = colher — talher usado para comer sopa, curry etc.",
        "フォーク = garfo — talher usado para espetar alimentos",
        "コップ = copo — recipiente usado para beber líquidos ✔",
        "ナイフ = faca — talher usado para cortar alimentos"
      ]
    },
    tags: ["コップ"]
  },
  {
    id: "cx-a-030",
    type: "context",
    q: "A「きょうは なんにちですか。」\nB「かべの （　）を みて ください。」",
    options: ["テレビ", "カレンダー", "ストーブ", "ベッド"],
    answer: 1,
    exp: {
      pt: "A: Que dia do mês é hoje?\nB: Por favor, olhe o calendário na parede.",
      parts: [
        ["きょう（今日）は", "hoje"],
        ["なんにち（何日）ですか", "que dia do mês é?"],
        ["かべ（壁）の", "da parede"],
        ["カレンダー", "calendário"],
        ["を みて ください", "por favor olhe"]
      ],
      kanji: [
        { k: "何", read: "なに／なん (kun) ／ カ (on)", mean: "o quê, qual", ex: "何日（なんにち）= que dia do mês" },
        { k: "日", read: "ひ／か (kun) ／ ニチ (on)", mean: "dia", ex: "何日（なんにち）= que dia" },
        { k: "見", read: "み・る (kun) ／ ケン (on)", mean: "ver, olhar", ex: "見る（みる）= ver" }
      ],
      why: "Para conferir a data do mês (なんにち) em algo pendurado na parede (かべ), olha-se o カレンダー (calendário).",
      opts: [
        "テレビ = televisão — aparelho para assistir a programas",
        "カレンダー = calendário — fica na parede e mostra os dias do mês ✔",
        "ストーブ = aquecedor — aparelho usado no inverno para esquentar o ambiente",
        "ベッド = cama — móvel para dormir"
      ]
    },
    tags: ["カレンダー"]
  },
  {
    id: "cx-a-031",
    type: "context",
    q: "この てがみを えきの まえの （　）に いれて ください。",
    options: ["プール", "ホテル", "デパート", "ポスト"],
    answer: 3,
    exp: {
      pt: "Por favor, coloque esta carta na caixa de correio em frente à estação.",
      parts: [
        ["この てがみ（手紙）を", "esta carta (objeto direto)"],
        ["えき（駅）の まえ（前）の", "em frente à estação"],
        ["ポストに", "na caixa de correio"],
        ["いれて ください（入れてください）", "por favor coloque dentro"]
      ],
      kanji: [
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "手紙（てがみ）= carta" },
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅（えき）= estação de trem" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente", ex: "前（まえ）= frente" }
      ],
      why: "No Japão, cartas já seladas são depositadas no ポスト (caixa de correio vermelha na rua). Os outros locais são edifícios/instalações onde não se 'coloca uma carta dentro'.",
      opts: [
        "プール = piscina — lugar para nadar",
        "ホテル = hotel — lugar para se hospedar",
        "デパート = loja de departamentos — lugar para fazer compras",
        "ポスト = caixa de correio — onde se colocam cartas para envio ✔"
      ]
    },
    tags: ["ポスト"]
  },
  {
    id: "cx-a-032",
    type: "context",
    q: "カレーや スープを たべる とき、（　）を つかいます。",
    options: ["ナイフ", "スプーン", "コップ", "テーブル"],
    answer: 1,
    exp: {
      pt: "Quando como curry ou sopa, uso colher.",
      parts: [
        ["カレーや スープ", "curry, sopa e similares"],
        ["を たべる とき", "quando como (verbo forma dicionário + とき)"],
        ["スプーン", "colher"],
        ["を つかいます（使います）", "uso"]
      ],
      kanji: [
        { k: "食", read: "た・べる (kun) ／ ショク (on)", mean: "comer", ex: "食べる（たべる）= comer" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "quando, hora", ex: "時（とき）= momento" }
      ],
      why: "Para comer カレー (curry japonês) ou スープ (sopa), o utensílio adequado é スプーン (colher).",
      opts: [
        "ナイフ = faca — usada para cortar, não para comer sopa ou curry",
        "スプーン = colher — utensílio usado para comer curry e sopa ✔",
        "コップ = copo — usado para beber líquidos",
        "テーブル = mesa — móvel onde se apoiam os pratos"
      ]
    },
    tags: ["スプーン"]
  },
  {
    id: "cx-a-033",
    type: "context",
    q: "きょうは とても さむいですから、あたたかい （　）を きます。",
    options: ["セーター", "スカート", "ズボン", "ハンカチ"],
    answer: 0,
    exp: {
      pt: "Como hoje está muito frio, vou vestir um suéter quentinho.",
      parts: [
        ["きょう（今日）は", "hoje"],
        ["とても さむいですから", "porque está muito frio"],
        ["あたたかい（暖かい）", "quente, quentinho"],
        ["セーター", "suéter, blusa de lã"],
        ["を きます（着ます）", "visto (usado da cintura para cima)"]
      ],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今日（きょう）= hoje" },
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia", ex: "今日（きょう）= hoje" }
      ],
      why: "Duas pistas convergem: あたたかい (quente, para o frio) e o verbo きます (vestir peças na parte superior do corpo). Apenas セーター (suéter) combina com きる.",
      opts: [
        "セーター = suéter — roupa quente para a parte superior, usada com きる ✔",
        "スカート = saia — usa o verbo はく, não きる",
        "ズボン = calça — usa o verbo はく, não きる",
        "ハンカチ = lenço — não é uma roupa para vestir"
      ]
    },
    tags: ["セーター"]
  },

  // ===== CONTADORES (cx-a-034 ~ cx-a-045) =====
  {
    id: "cx-a-034",
    type: "context",
    q: "ともだちに しゃしんを （　） あげました。",
    options: ["さんぼん", "さんだい", "さんさつ", "さんまい"],
    answer: 3,
    exp: {
      pt: "Dei três fotos para o meu amigo.",
      parts: [
        ["ともだち（友達）に", "para o amigo"],
        ["しゃしん（写真）を", "fotos (objeto direto)"],
        ["さんまい（三枚）", "três unidades (objetos finos e planos)"],
        ["あげました", "dei (passado educado de あげる)"]
      ],
      kanji: [
        { k: "三", read: "みっ・つ (kun) ／ サン (on)", mean: "três", ex: "三枚（さんまい）= três folhas/unidades planas" },
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友達（ともだち）= amigo" }
      ],
      why: "O contador 〜まい（枚） é usado para objetos finos e planos, como しゃしん (fotos), かみ (papel), きって (selos), シャツ (camisas) e さら (pratos). Não sofre alteração sonora: いちまい, にまい, さんまい.",
      opts: [
        "さんぼん（三本）= três unidades de objetos longos e cilíndricos (lápis, garrafas, guarda-chuvas)",
        "さんだい（三台）= três unidades de máquinas ou veículos (carros, computadores)",
        "さんさつ（三冊）= três volumes de livros, cadernos ou revistas",
        "さんまい（三枚）= três unidades de objetos finos e planos, como fotos ✔"
      ]
    },
    tags: ["〜まい"]
  },
  {
    id: "cx-a-035",
    type: "context",
    q: "つくえの うえに えんぴつが （　） あります。",
    options: ["さんまい", "さんさつ", "さんぼん", "さんだい"],
    answer: 2,
    exp: {
      pt: "Há três lápis em cima da escrivaninha.",
      parts: [
        ["つくえ（机）の うえ（上）に", "em cima da escrivaninha"],
        ["えんぴつ（鉛筆）が", "lápis (sujeito)"],
        ["さんぼん（三本）", "três unidades (objetos longos e cilíndricos)"],
        ["あります", "há, existem (para objetos inanimados)"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima", ex: "上（うえ）= cima" },
        { k: "三", read: "みっ・つ (kun) ／ サン (on)", mean: "três", ex: "三本（さんぼん）= três (objetos longos)" },
        { k: "本", read: "もと (kun) ／ ホン（ボン・ポン） (on)", mean: "contador de objetos longos, livro", ex: "一本（いっぽん）= um (objeto longo)" }
      ],
      why: "Objetos longos e cilíndricos como えんぴつ (lápis), ペン (caneta), かさ (guarda-chuva) e バナナ usam o contador 〜ほん（本）. Atenção às mudanças sonoras: 1 = いっぽん (sokuon + ぽ), 3 = さんぼん (rendaku ぼ), 6 = ろっぽん, 8 = はっぽん, 10 = じゅっぽん.",
      opts: [
        "さんまい（三枚）= contador para objetos finos e planos (papel, camisa, prato)",
        "さんさつ（三冊）= contador para livros, cadernos e revistas",
        "さんぼん（三本）= contador para objetos longos e cilíndricos como lápis (com rendaku em 3) ✔",
        "さんだい（三台）= contador para máquinas e veículos"
      ]
    },
    tags: ["〜ほん"]
  },
  {
    id: "cx-a-036",
    type: "context",
    q: "きのう ほんやで ざっしを （　） かいました。",
    options: ["にさつ", "にまい", "にだい", "にひき"],
    answer: 0,
    exp: {
      pt: "Ontem comprei duas revistas na livraria.",
      parts: [
        ["きのう（昨日）", "ontem"],
        ["ほんや（本屋）で", "na livraria"],
        ["ざっし（雑誌）を", "revistas"],
        ["にさつ（二冊）", "dois volumes / exemplares"],
        ["かいました（買いました）", "comprei"]
      ],
      kanji: [
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "本屋（ほんや）= livraria" },
        { k: "二", read: "ふた・つ (kun) ／ ニ (on)", mean: "dois", ex: "二冊（にさつ）= dois livros/revistas" },
        { k: "買", read: "か・う (kun) ／ バイ (on)", mean: "comprar", ex: "買う（かう）= comprar" }
      ],
      why: "O contador 〜さつ（冊） conta publicações encadernadas: ほん (livros), ざっし (revistas), ノート (cadernos) e じしょ (dicionários). Note também o sokuon em 1 = いっさつ, 8 = はっさつ e 10 = じゅっさつ.",
      opts: [
        "にさつ（二冊）= dois volumes — contador correto para revistas e livros ✔",
        "にまい（二枚）= duas folhas — usado para objetos finos e planos, não revistas",
        "にだい（二台）= duas máquinas/veículos — usado para carros, TVs etc.",
        "にひき（二匹）= dois animais pequenos — usado para gatos, cachorros, peixes"
      ]
    },
    tags: ["〜さつ"]
  },
  {
    id: "cx-a-037",
    type: "context",
    q: "うちの まえに くるまが （　） とまって います。",
    options: ["いちまい", "いっぽん", "いちだい", "いっさつ"],
    answer: 2,
    exp: {
      pt: "Há um carro parado em frente à minha casa.",
      parts: [
        ["うち（家）の まえ（前）に", "em frente de casa"],
        ["くるま（車）が", "carro (sujeito)"],
        ["いちだい（一台）", "uma unidade (veículo/máquina)"],
        ["とまって います（止まっています）", "está parado / estacionado"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente", ex: "前（まえ）= frente" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro", ex: "車（くるま）= carro" },
        { k: "一", read: "ひと・つ (kun) ／ イチ (on)", mean: "um", ex: "一台（いちだい）= um veículo/aparelho" }
      ],
      why: "Veículos e máquinas (くるま, じてんしゃ, テレビ, カメラ, パソコン) são contados com 〜だい（台）. Esse contador não tem alterações sonoras: いちだい, にだい, さんだい.",
      opts: [
        "いちまい（一枚）= um objeto fino e plano (papel, prato)",
        "いっぽん（一本）= um objeto longo e cilíndrico (lápis, garrafa)",
        "いちだい（一台）= uma máquina ou veículo — contador correto para carro ✔",
        "いっさつ（一冊）= um livro ou caderno"
      ]
    },
    tags: ["〜だい"]
  },
  {
    id: "cx-a-038",
    type: "context",
    q: "わたしの いえには かわいい ねこが （　） います。",
    options: ["いっぽん", "いっぴき", "いっさつ", "いちだい"],
    answer: 1,
    exp: {
      pt: "Na minha casa há um gato fofo.",
      parts: [
        ["わたし（私）の いえ（家）には", "na minha casa (tópico + local)"],
        ["かわいい", "fofo, bonitinho"],
        ["ねこ（猫）が", "gato (sujeito)"],
        ["いっぴき（一匹）", "um animal pequeno"],
        ["います", "há, existe (para seres animados)"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私（わたし）= eu" },
        { k: "家", read: "いえ (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" },
        { k: "一", read: "ひと・つ (kun) ／ イチ (on)", mean: "um", ex: "一匹（いっぴき）= um animal" }
      ],
      why: "Animais pequenos e médios (ねこ, いぬ, さかな) usam o contador 〜ひき（匹）. Ele segue o mesmo padrão sonoro de 〜ほん: 1 = いっぴき (sokuon + ぴ), 3 = さんびき (rendaku び), 6 = ろっぴき, 8 = はっぴき, 10 = じゅっぴき.",
      opts: [
        "いっぽん（一本）= um objeto longo e cilíndrico",
        "いっぴき（一匹）= um animal pequeno — contador correto para gato (com sokuon + ぴ) ✔",
        "いっさつ（一冊）= um livro ou revista",
        "いちだい（一台）= uma máquina ou veículo"
      ]
    },
    tags: ["〜ひき"]
  },
  {
    id: "cx-a-039",
    type: "context",
    q: "わたしの へやは この アパートの （　）に あります。",
    options: ["さんさつ", "さんびき", "さんぼん", "さんがい"],
    answer: 3,
    exp: {
      pt: "Meu quarto/apartamento fica no terceiro andar deste prédio.",
      parts: [
        ["わたし（私）の へや（部屋）は", "meu quarto/apartamento"],
        ["この アパートの", "deste prédio residencial"],
        ["さんがい（三階）に", "no terceiro andar"],
        ["あります", "fica, está localizado"]
      ],
      kanji: [
        { k: "三", read: "みっ・つ (kun) ／ サン (on)", mean: "três", ex: "三階（さんがい）= terceiro andar" }
      ],
      why: "Para andares de prédios usa-se 〜かい（階）. Atenção às leituras: 1 = いっかい (sokuon), 3 = さんがい (rendaku, forma padrão no JLPT), 6 = ろっかい, 10 = じゅっかい, e pergunta = なんがい.",
      opts: [
        "さんさつ（三冊）= três livros/cadernos",
        "さんびき（三匹）= três animais pequenos",
        "さんぼん（三本）= três objetos longos e cilíndricos",
        "さんがい（三階）= terceiro andar — contador de andares com rendaku no 3 ✔"
      ]
    },
    tags: ["〜かい(andar)"]
  },
  {
    id: "cx-a-040",
    type: "context",
    q: "れいぞうこの なかに たまごが （　） あります。",
    options: ["ごまい", "ごこ", "ごさつ", "ごだい"],
    answer: 1,
    exp: {
      pt: "Há cinco ovos dentro da geladeira.",
      parts: [
        ["れいぞうこ（冷蔵庫）の なかに", "dentro da geladeira"],
        ["たまご（卵）が", "ovos (sujeito)"],
        ["ごこ（五個）", "cinco unidades (objetos pequenos e compactos)"],
        ["あります", "há, existem"]
      ],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro", ex: "中（なか）= dentro" },
        { k: "五", read: "いつ・つ (kun) ／ ゴ (on)", mean: "cinco", ex: "五個（ごこ）= cinco unidades" }
      ],
      why: "O contador 〜こ（個） é usado para objetos pequenos, arredondados ou compactos como たまご (ovos), りんご (maçãs), みかん (mexericas) e doces. Tem sokuon em 1 = いっこ, 6 = ろっこ, 8 = はっこ, 10 = じゅっこ; no 5 fica ごこ.",
      opts: [
        "ごまい（五枚）= cinco objetos finos e planos (papel, pratos)",
        "ごこ（五個）= cinco objetos pequenos e compactos — contador certo para ovos ✔",
        "ごさつ（五冊）= cinco livros ou revistas",
        "ごだい（五台）= cinco máquinas ou veículos"
      ]
    },
    tags: ["〜こ"]
  },
  {
    id: "cx-a-041",
    type: "context",
    q: "まいあさ コーヒーを （　） のみます。",
    options: ["にはい", "にまい", "にだい", "にさつ"],
    answer: 0,
    exp: {
      pt: "Todas as manhãs eu tomo duas xícaras de café.",
      parts: [
        ["まいあさ（毎朝）", "todas as manhãs"],
        ["コーヒーを", "café (objeto direto)"],
        ["にはい（二杯）", "duas xícaras / dois copos"],
        ["のみます（飲みます）", "bebo, tomo"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada, todo", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "二", read: "ふた・つ (kun) ／ ニ (on)", mean: "dois", ex: "二杯（にはい）= duas xícaras/copos" },
        { k: "飲", read: "の・む (kun) ／ イン (on)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "O contador 〜はい（杯） conta xícaras, copos e tigelas de bebidas ou comidas (コーヒー, みず, おちゃ, ごはん). Lembre-se das mudanças de som: 1 = いっぱい, 2 = にはい, 3 = さんばい, 6 = ろっぱい, 8 = はっぱい, 10 = じゅっぱい.",
      opts: [
        "にはい（二杯）= duas xícaras/copos — contador correto para bebidas como café ✔",
        "にまい（二枚）= duas folhas/objetos planos",
        "にだい（二台）= duas máquinas ou veículos",
        "にさつ（二冊）= dois livros ou revistas"
      ]
    },
    tags: ["〜はい"]
  },
  {
    id: "cx-a-042",
    type: "context",
    q: "テーブルの うえに みかんが （　） あります。",
    options: ["さんにん", "さんさつ", "さんだい", "みっつ"],
    answer: 3,
    exp: {
      pt: "Há três mexericas em cima da mesa.",
      parts: [
        ["テーブルの うえ（上）に", "em cima da mesa"],
        ["みかんが", "mexericas (sujeito)"],
        ["みっつ（三つ）", "três unidades (contador geral japonês)"],
        ["あります", "há, existem"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "cima", ex: "上（うえ）= em cima" },
        { k: "三", read: "みっ・つ (kun) ／ サン (on)", mean: "três", ex: "三つ（みっつ）= três unidades" }
      ],
      why: "O contador nativo 〜つ serve para objetos em geral (frutas, móveis, coisas diversas) de 1 a 9: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ (10 = とお). Nenhuma das outras opções pode contar frutas.",
      opts: [
        "さんにん（三人）= três pessoas — só usado para seres humanos",
        "さんさつ（三冊）= três livros/cadernos — não serve para frutas",
        "さんだい（三台）= três máquinas/veículos — não serve para frutas",
        "みっつ（三つ）= três unidades (contador geral) — correto para みかん ✔"
      ]
    },
    tags: ["〜つ"]
  },
  {
    id: "cx-a-043",
    type: "context",
    q: "わたしの かぞくは （　）です。ちちと ははと あねと わたしです。",
    options: ["よっつ", "よんひき", "よにん", "よんだい"],
    answer: 2,
    exp: {
      pt: "Minha família tem quatro pessoas. São meu pai, minha mãe, minha irmã mais velha e eu.",
      parts: [
        ["わたし（私）の かぞく（家族）は", "minha família"],
        ["よにん（四人）です", "são quatro pessoas"],
        ["ちち（父）と はは（母）と", "meu pai, minha mãe e"],
        ["あね（姉）と わたしです", "minha irmã mais velha e eu"]
      ],
      kanji: [
        { k: "四", read: "よん／よ／よっ・つ (kun) ／ シ (on)", mean: "quatro", ex: "四人（よにん）= quatro pessoas" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "四人（よにん）= quatro pessoas" },
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai", ex: "父（ちち）= meu pai" }
      ],
      why: "Para contar pessoas usa-se 〜にん（人）, com leituras especiais em 1 = ひとり, 2 = ふたり e atenção ao 4 = よにん (sem o ん de よん — nunca *よんにん*!).",
      opts: [
        "よっつ（四つ）= quatro coisas (objetos) — não se usa para contar pessoas",
        "よんひき（四匹）= quatro animais pequenos — não se usa para pessoas",
        "よにん（四人）= quatro pessoas — forma correta (sem ん) ✔",
        "よんだい（四台）= quatro máquinas ou veículos"
      ]
    },
    tags: ["〜にん"]
  },
  {
    id: "cx-a-044",
    type: "context",
    q: "わたしは （　） きょうとへ いった ことが あります。",
    options: ["いちまい", "いちだい", "いっさつ", "いちど"],
    answer: 3,
    exp: {
      pt: "Eu já fui a Quioto uma vez.",
      parts: [
        ["わたし（私）は", "eu (tópico)"],
        ["いちど（一度）", "uma vez"],
        ["きょうと（京都）へ", "para Quioto"],
        ["いった ことが あります", "já fui (verbo た + ことがある = ter experiência de)"]
      ],
      kanji: [
        { k: "一", read: "ひと・つ (kun) ／ イチ (on)", mean: "um", ex: "一度（いちど）= uma vez" },
        { k: "行", read: "い・く (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "A estrutura 〜たことが あります expressa experiência passada ('já ter feito algo') e combina naturalmente com o contador de vezes/ocasiões 〜ど（度）: いちど (uma vez), にど (duas vezes), さんど (três vezes).",
      opts: [
        "いちまい（一枚）= uma folha/objeto plano — não conta vezes",
        "いちだい（一台）= uma máquina/veículo — não conta vezes",
        "いっさつ（一冊）= um livro/caderno — não conta vezes",
        "いちど（一度）= uma vez — contador de frequência/ocasiões ✔"
      ]
    },
    tags: ["〜ど"]
  },
  {
    id: "cx-a-045",
    type: "context",
    q: "いもうとは まだ こどもです。ことし （　）に なりました。",
    options: ["はちまい", "はっさい", "はちだい", "はっぽん"],
    answer: 1,
    exp: {
      pt: "Minha irmã mais nova ainda é criança. Este ano ela fez oito anos.",
      parts: [
        ["いもうと（妹）は", "minha irmã mais nova"],
        ["まだ", "ainda"],
        ["こども（子ども）です", "é criança"],
        ["ことし（今年）", "este ano (leitura especial)"],
        ["はっさい（八歳）に なりました", "fez oito anos / completou 8 anos"]
      ],
      kanji: [
        { k: "妹", read: "いもうと (kun) ／ マイ (on)", mean: "irmã mais nova", ex: "妹（いもうと）= minha irmã mais nova" },
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança", ex: "子ども（こども）= criança" },
        { k: "八", read: "やっ・つ (kun) ／ ハチ (on)", mean: "oito", ex: "八歳（はっさい）= oito anos de idade" }
      ],
      why: "O contador 〜さい（歳） indica idade em anos e aparece frequentemente com 〜に なりました (fez / completou anos). Atenção ao sokuon em 1 = いっさい, 8 = はっさい e 10 = じゅっさい, além da leitura especial 20 = はたち.",
      opts: [
        "はちまい（八枚）= oito folhas/objetos planos — não indica idade",
        "はっさい（八歳）= oito anos de idade (com sokuon no 8) ✔",
        "はちだい（八台）= oito máquinas ou veículos — não indica idade",
        "はっぽん（八本）= oito objetos longos e cilíndricos — não indica idade"
      ]
    },
    tags: ["〜さい"]
  }
);

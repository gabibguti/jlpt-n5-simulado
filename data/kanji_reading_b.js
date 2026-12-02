window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "kr-b-001", type: "kanji_reading",
    q: "あそこに いる [[男の人]]は だれですか。",
    options: ["おんなのひと", "おとこのひと", "おとこのこ", "おとなのひと"], answer: 1,
    exp: {
      pt: "Quem é aquele homem que está ali?",
      parts: [["あそこ", "ali (longe de quem fala e de quem ouve)"], ["に", "partícula de lugar onde algo/alguém existe"], ["いる", "estar/existir (para pessoas e animais), forma de dicionário modificando o substantivo"], ["男の人（おとこのひと）", "homem (literalmente 「pessoa homem」)"], ["は", "partícula de tópico"], ["だれ", "quem"], ["ですか", "é…? (pergunta educada)"]],
      kanji: [
        { k: "男", read: "おとこ (kun) ／ ダン・ナン (on)", mean: "homem, masculino", ex: "男の子（おとこのこ）= menino" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "日本人（にほんじん）= japonês (pessoa)" }
      ],
      why: "男の人 lê-se おとこのひと: 男 = おとこ (leitura kun) e 人 = ひと (leitura kun, porque é uma palavra sozinha ligada por の). Quando 人 vem depois de um país ou número, usa-se a leitura on (じん／にん), mas aqui não.",
      opts: ["おんなのひと（女の人）= mulher — o kanji seria 女, não 男.", "おとこのひと（男の人）= homem ✔", "おとこのこ（男の子）= menino — o segundo kanji seria 子, não 人.", "おとなのひと → おとな é 大人 (adulto); 男 não se lê おとな."]
    },
    tags: ["男の人", "男", "人"]
  },
  {
    id: "kr-b-002", type: "kanji_reading",
    q: "こうえんで [[女の子]]が あそんで います。",
    options: ["おんなのこ", "おとこのこ", "おんなのひと", "おとなのこ"], answer: 0,
    exp: {
      pt: "Uma menina está brincando no parque.",
      parts: [["こうえん", "parque (公園)"], ["で", "partícula do lugar onde a ação acontece"], ["女の子（おんなのこ）", "menina"], ["が", "partícula de sujeito"], ["あそんで", "forma て de あそぶ (brincar)"], ["います", "て＋います = ação em andamento (está brincando)"]],
      kanji: [
        { k: "女", read: "おんな (kun) ／ ジョ (on)", mean: "mulher, feminino", ex: "女の人（おんなのひと）= mulher" },
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança, filho", ex: "子ども（こども）= criança" }
      ],
      why: "女の子 = おんなのこ: 女 lê-se おんな e 子 lê-se こ (leitura kun). A leitura on シ de 子 aparece em palavras compostas mais avançadas, não aqui.",
      opts: ["おんなのこ（女の子）= menina ✔", "おとこのこ（男の子）= menino — o kanji seria 男.", "おんなのひと（女の人）= mulher — o segundo kanji seria 人, não 子.", "おとなのこ → não existe; おとな (大人) = adulto, e 女 não se lê おとな."]
    },
    tags: ["女の子", "女", "子"]
  },
  {
    id: "kr-b-003", type: "kanji_reading",
    q: "その [[子ども]]は いつも げんきです。",
    options: ["ごども", "しども", "こども", "こうども"], answer: 2,
    exp: {
      pt: "Essa criança está sempre animada (cheia de energia).",
      parts: [["その", "esse/essa (perto de quem ouve)"], ["子ども（こども）", "criança"], ["は", "partícula de tópico"], ["いつも", "sempre"], ["げんき", "animado, saudável (adjetivo-な 元気)"], ["です", "é/está (cópula educada)"]],
      kanji: [
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança, filho", ex: "女の子（おんなのこ）= menina" }
      ],
      why: "子ども lê-se こども: 子 usa a leitura kun こ, curta e sem tenten (dakuten). A leitura on シ só aparece em compostos mais avançados.",
      opts: ["ごども → 子 é こ sem tenten, não ご.", "しども → シ é a leitura on de 子, não usada nesta palavra.", "こども（子ども）= criança ✔", "こうども → não há vogal longa; é こ curto."]
    },
    tags: ["子ども", "子"]
  },
  {
    id: "kr-b-004", type: "kanji_reading",
    q: "[[父]]は ぎんこうで はたらいて います。",
    options: ["はは", "あに", "あね", "ちち"], answer: 3,
    exp: {
      pt: "Meu pai trabalha em um banco.",
      parts: [["父（ちち）", "(meu) pai — forma usada para falar do próprio pai"], ["は", "partícula de tópico"], ["ぎんこう", "banco (銀行)"], ["で", "partícula do lugar onde a ação acontece"], ["はたらいて", "forma て de はたらく (trabalhar)"], ["います", "て＋います = estado/hábito contínuo (trabalha)"]],
      kanji: [
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai", ex: "お父さん（おとうさん）= pai (forma respeitosa)" }
      ],
      why: "父 sozinho lê-se ちち e é usado para falar do PRÓPRIO pai com outras pessoas. Para o pai de outra pessoa (ou para chamar o próprio pai) usa-se お父さん（おとうさん）, uma leitura especial.",
      opts: ["はは（母）= (minha) mãe — kanji 母.", "あに（兄）= (meu) irmão mais velho — kanji 兄.", "あね（姉）= (minha) irmã mais velha — kanji 姉.", "ちち（父）= (meu) pai ✔"]
    },
    tags: ["父"]
  },
  {
    id: "kr-b-005", type: "kanji_reading",
    q: "[[お母さん]]は だいどころに います。",
    options: ["おかあさん", "おばあさん", "おねえさん", "おとうさん"], answer: 0,
    exp: {
      pt: "A mamãe está na cozinha.",
      parts: [["お母さん（おかあさん）", "mãe (forma respeitosa/carinhosa)"], ["は", "partícula de tópico"], ["だいどころ", "cozinha (台所)"], ["に", "partícula de lugar de existência"], ["います", "está (para pessoas e animais)"]],
      kanji: [
        { k: "母", read: "はは (kun) ／ ボ (on) ／ かあ (leitura especial em お母さん)", mean: "mãe", ex: "母（はは）= (minha) mãe" }
      ],
      why: "お母さん tem leitura especial: おかあさん. Sozinho, 母 lê-se はは (para falar da própria mãe). お母さん é usado para a mãe de outra pessoa ou para chamar a própria mãe em casa.",
      opts: ["おかあさん（お母さん）= mãe ✔", "おばあさん（お祖母さん）= avó / senhora idosa — teria o kanji 祖 antes de 母 (e costuma-se escrever em hiragana).", "おねえさん（お姉さん）= irmã mais velha — kanji 姉.", "おとうさん（お父さん）= pai — kanji 父."]
    },
    tags: ["お母さん", "母"]
  },
  {
    id: "kr-b-006", type: "kanji_reading",
    q: "きのう [[友だち]]と えいがを みました。",
    options: ["とんだち", "どもだち", "ゆうだち", "ともだち"], answer: 3,
    exp: {
      pt: "Ontem eu vi um filme com um amigo.",
      parts: [["きのう", "ontem"], ["友だち（ともだち）", "amigo(a)"], ["と", "partícula de companhia: com"], ["えいが", "filme (映画)"], ["を", "partícula de objeto direto"], ["みました", "vi (passado educado de みる)"]],
      kanji: [
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友だち（ともだち）= amigo" }
      ],
      why: "友だち = ともだち: 友 usa a leitura kun とも e だち vem em hiragana. A leitura on ユウ aparece em palavras mais avançadas, não em 友だち.",
      opts: ["とんだち → não existe; não há ん.", "どもだち → o começo é と sem tenten: とも.", "ゆうだち → ユウ é a leitura on de 友, não usada aqui (ゆうだち 夕立 é outra palavra: pancada de chuva de verão).", "ともだち（友だち）= amigo ✔"]
    },
    tags: ["友だち", "友"]
  },
  {
    id: "kr-b-007", type: "kanji_reading",
    q: "[[先生]]、しつもんが あります。",
    options: ["せんせ", "せんせい", "せいせん", "さきせい"], answer: 1,
    exp: {
      pt: "Professor(a), tenho uma pergunta.",
      parts: [["先生（せんせい）", "professor(a) — também usado para chamar o professor"], ["、", "pausa (vocativo)"], ["しつもん", "pergunta (質問)"], ["が", "partícula de sujeito com あります"], ["あります", "há / tenho (para coisas)"]],
      kanji: [
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "antes, à frente", ex: "先週（せんしゅう）= semana passada" },
        { k: "生", read: "い(きる)・う(まれる) (kun) ／ セイ (on)", mean: "vida, nascer", ex: "学生（がくせい）= estudante" }
      ],
      why: "先生 lê-se せんせい, com vogal longa no final (せい). Na fala soa quase 「sensee」, mas a escrita correta em hiragana é せんせい. As duas partes usam a leitura on: 先＝セン, 生＝セイ.",
      opts: ["せんせ → falta o い da vogal longa: せんせい.", "せんせい（先生）= professor(a) ✔", "せいせん → ordem invertida das sílabas.", "さきせい → さき é a leitura kun de 先; em 先生 usa-se a on セン."]
    },
    tags: ["先生", "先", "生"]
  },
  {
    id: "kr-b-008", type: "kanji_reading",
    q: "わたしは だいがくの [[学生]]です。",
    options: ["がくせ", "がっせい", "がくせい", "がくしょう"], answer: 2,
    exp: {
      pt: "Eu sou estudante universitário(a). (Sou estudante da universidade.)",
      parts: [["わたし", "eu"], ["は", "partícula de tópico"], ["だいがく", "universidade (大学)"], ["の", "partícula de ligação: de"], ["学生（がくせい）", "estudante"], ["です", "sou (cópula educada)"]],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar, aprendizado", ex: "大学（だいがく）= universidade" },
        { k: "生", read: "い(きる)・う(まれる) (kun) ／ セイ (on)", mean: "vida, nascer", ex: "先生（せんせい）= professor" }
      ],
      why: "学生 = がくせい: 学 = ガク e 生 = セイ (vogal longa). Não há som duplo (っ) aqui: o っ só aparece em 学校（がっこう）, porque く + こ vira っこ. Diante de せ isso não acontece.",
      opts: ["がくせ → falta a vogal longa: せい.", "がっせい → não há sokuon (っ) em 学生; ele aparece em 学校（がっこう）.", "がくせい（学生）= estudante ✔", "がくしょう → しょう é outra leitura on de 生 (ex.: 一生), não usada em 学生."]
    },
    tags: ["学生", "学", "生"]
  },
  {
    id: "kr-b-009", type: "kanji_reading",
    q: "この こは [[目]]が おおきいですね。",
    options: ["て", "め", "はな", "くち"], answer: 1,
    exp: {
      pt: "Esta criança tem olhos grandes, não é?",
      parts: [["この", "este/esta"], ["こ", "criança (子)"], ["は", "partícula de tópico (de quem se fala)"], ["目（め）", "olho(s)"], ["が", "partícula de sujeito (a característica)"], ["おおきい", "grande (adjetivo-い)"], ["ですね", "é, né? (busca concordância)"]],
      kanji: [
        { k: "目", read: "め (kun) ／ モク (on)", mean: "olho", ex: "目（め）が いたい = os olhos doem" }
      ],
      why: "目 sozinho lê-se め (olho). A estrutura AはBが＋adjetivo descreve uma característica: 「esta criança, os olhos são grandes」.",
      opts: ["て（手）= mão.", "め（目）= olho ✔", "はな（鼻）= nariz.", "くち（口）= boca."]
    },
    tags: ["目"]
  },
  {
    id: "kr-b-010", type: "kanji_reading",
    q: "この いぬは [[耳]]が ながいです。",
    options: ["め", "くち", "はな", "みみ"], answer: 3,
    exp: {
      pt: "Este cachorro tem orelhas compridas.",
      parts: [["この", "este/esta"], ["いぬ", "cachorro (犬)"], ["は", "partícula de tópico"], ["耳（みみ）", "orelha(s) / ouvido(s)"], ["が", "partícula de sujeito (a característica)"], ["ながい", "comprido, longo (長い)"], ["です", "é (forma educada)"]],
      kanji: [
        { k: "耳", read: "みみ (kun) ／ ジ (on)", mean: "orelha, ouvido", ex: "耳（みみ）が いたい = o ouvido dói" }
      ],
      why: "耳 sozinho lê-se みみ (orelha / ouvido). Note a semelhança visual com 目（め, olho）: 耳 tem traços que se estendem além do retângulo, lembrando o formato de uma orelha.",
      opts: ["め（目）= olho — kanji parecido, mas sem os traços sobrando.", "くち（口）= boca.", "はな（鼻）= nariz.", "みみ（耳）= orelha / ouvido ✔"]
    },
    tags: ["耳"]
  },
  {
    id: "kr-b-011", type: "kanji_reading",
    q: "いい てんきですから、[[外]]で あそびましょう。",
    options: ["なか", "そと", "うち", "がい"], answer: 1,
    exp: {
      pt: "Como o tempo está bom, vamos brincar lá fora.",
      parts: [["いい", "bom (adjetivo-い)"], ["てんき", "tempo, clima (天気)"], ["ですから", "porque é… (から = motivo)"], ["外（そと）", "fora, lado de fora"], ["で", "partícula do lugar da ação"], ["あそびましょう", "vamos brincar (forma 〜ましょう de あそぶ)"]],
      kanji: [
        { k: "外", read: "そと (kun) ／ ガイ・ゲ (on)", mean: "fora, exterior", ex: "外国（がいこく）= país estrangeiro" }
      ],
      why: "外 sozinho lê-se そと (lado de fora). A leitura on ガイ só aparece em compostos, como 外国（がいこく）.",
      opts: ["なか（中）= dentro, meio.", "そと（外）= fora ✔", "うち（内／家）= dentro / casa — não é leitura de 外.", "がい → leitura on de 外, usada só em compostos (外国), não sozinha."]
    },
    tags: ["外"]
  },
  {
    id: "kr-b-012", type: "kanji_reading",
    q: "ごはんの まえに [[手]]を あらいましょう。",
    options: ["め", "は", "て", "あし"], answer: 2,
    exp: {
      pt: "Vamos lavar as mãos antes da refeição.",
      parts: [["ごはん", "refeição / arroz (ご飯)"], ["の", "de"], ["まえ", "antes (前)"], ["に", "partícula de tempo"], ["手（て）", "mão(s)"], ["を", "partícula de objeto direto"], ["あらいましょう", "vamos lavar (〜ましょう de あらう)"]],
      kanji: [
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "上手（じょうず）= habilidoso; 下手（へた）= desajeitado" }
      ],
      why: "手 sozinho lê-se て. Atenção às leituras especiais com 手 no N5: 上手（じょうず）, 下手（へた） e 切手（きって, selo).",
      opts: ["め（目）= olho.", "は（歯）= dente.", "て（手）= mão ✔", "あし（足）= pé / perna."]
    },
    tags: ["手"]
  },
  {
    id: "kr-b-013", type: "kanji_reading",
    q: "たくさん あるきましたから、[[足]]が いたいです。",
    options: ["あし", "あたま", "おなか", "みみ"], answer: 0,
    exp: {
      pt: "Como andei muito, meus pés (minhas pernas) estão doendo.",
      parts: [["たくさん", "muito"], ["あるきました", "andei (passado educado de あるく)"], ["から", "porque (motivo)"], ["足（あし）", "pé / perna"], ["が", "partícula de sujeito"], ["いたい", "dolorido, dói (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "足", read: "あし (kun) ／ ソク (on)", mean: "pé, perna", ex: "足（あし）が ながい = ter pernas compridas" }
      ],
      why: "足 sozinho lê-se あし e significa pé ou perna. Faz sentido com o contexto: depois de andar muito, os pés doem.",
      opts: ["あし（足）= pé / perna ✔", "あたま（頭）= cabeça.", "おなか（お腹）= barriga.", "みみ（耳）= orelha / ouvido."]
    },
    tags: ["足"]
  },
  {
    id: "kr-b-014", type: "kanji_reading",
    q: "なつやすみに たかい [[山]]に のぼりました。",
    options: ["かわ", "うみ", "やま", "いけ"], answer: 2,
    exp: {
      pt: "Nas férias de verão, eu subi uma montanha alta.",
      parts: [["なつやすみ", "férias de verão (夏休み)"], ["に", "partícula de tempo"], ["たかい", "alto (adjetivo-い)"], ["山（やま）", "montanha"], ["に", "partícula de destino"], ["のぼりました", "subi (passado educado de のぼる)"]],
      kanji: [
        { k: "山", read: "やま (kun) ／ サン (on)", mean: "montanha", ex: "富士山（ふじさん）= Monte Fuji" }
      ],
      why: "山 sozinho lê-se やま. A leitura on サン aparece em nomes de montanhas, como 富士山（ふじさん）.",
      opts: ["かわ（川）= rio.", "うみ（海）= mar.", "やま（山）= montanha ✔", "いけ（池）= lago pequeno / lagoa."]
    },
    tags: ["山"]
  },
  {
    id: "kr-b-015", type: "kanji_reading",
    q: "この [[川]]で およいでは いけません。",
    options: ["せん", "がわ", "やま", "かわ"], answer: 3,
    exp: {
      pt: "Não é permitido nadar neste rio.",
      parts: [["この", "este"], ["川（かわ）", "rio"], ["で", "partícula do lugar da ação"], ["およいでは", "forma て de およぐ (nadar) + は"], ["いけません", "〜ては いけません = não pode / é proibido"]],
      kanji: [
        { k: "川", read: "かわ (kun) ／ セン (on)", mean: "rio", ex: "川（かわ）で あそぶ = brincar no rio" }
      ],
      why: "川 sozinho lê-se かわ. Só em nomes compostos ele pode virar がわ por rendaku (ex.: 品川 しながわ). Sozinho, nunca é がわ.",
      opts: ["せん → leitura on de 川, não usada quando a palavra está sozinha.", "がわ → forma com rendaku, só aparece no meio de compostos.", "やま（山）= montanha — outro kanji.", "かわ（川）= rio ✔"]
    },
    tags: ["川"]
  },
  {
    id: "kr-b-016", type: "kanji_reading",
    q: "あしたの [[天気]]は どうですか。",
    options: ["てんき", "でんき", "てんけ", "てんぎ"], answer: 0,
    exp: {
      pt: "Como vai estar o tempo amanhã?",
      parts: [["あした", "amanhã"], ["の", "de"], ["天気（てんき）", "tempo, clima"], ["は", "partícula de tópico"], ["どう", "como"], ["ですか", "é…? (pergunta educada)"]],
      kanji: [
        { k: "天", read: "テン (on) ／ あめ・あま (kun)", mean: "céu", ex: "天気（てんき）= tempo (clima)" },
        { k: "気", read: "キ・ケ (on)", mean: "espírito, ar, energia", ex: "元気（げんき）= animado, saudável" }
      ],
      why: "天気 = てんき, com て sem tenten e き sem tenten. Cuidado para não confundir com 電気（でんき）= eletricidade / luz, que começa com で.",
      opts: ["てんき（天気）= tempo, clima ✔", "でんき（電気）= eletricidade, luz — outro kanji (電).", "てんけ → 気 não se lê け nesta palavra.", "てんぎ → não há tenten em き."]
    },
    tags: ["天気", "天", "気"]
  },
  {
    id: "kr-b-017", type: "kanji_reading",
    q: "ははの たんじょうびに [[花]]を かいました。",
    options: ["か", "ばな", "はな", "かな"], answer: 2,
    exp: {
      pt: "Comprei flores para o aniversário da minha mãe.",
      parts: [["はは", "(minha) mãe (母)"], ["の", "de"], ["たんじょうび", "aniversário (誕生日)"], ["に", "partícula de tempo/ocasião"], ["花（はな）", "flor"], ["を", "partícula de objeto direto"], ["かいました", "comprei (passado educado de かう)"]],
      kanji: [
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "花びん（かびん）= vaso de flores" }
      ],
      why: "花 sozinho lê-se はな (kun). A leitura on カ aparece em compostos como 花びん（かびん）. ばな só surge por rendaku dentro de compostos.",
      opts: ["か → leitura on de 花, só em compostos (花びん).", "ばな → forma com rendaku, nunca usada sozinha.", "はな（花）= flor ✔", "かな → não é leitura de 花 (かな é o nome do silabário japonês)."]
    },
    tags: ["花"]
  },
  {
    id: "kr-b-018", type: "kanji_reading",
    q: "きょうは [[空]]が とても あおいです。",
    options: ["から", "そら", "くう", "すら"], answer: 1,
    exp: {
      pt: "Hoje o céu está muito azul.",
      parts: [["きょう", "hoje (今日)"], ["は", "partícula de tópico"], ["空（そら）", "céu"], ["が", "partícula de sujeito"], ["とても", "muito"], ["あおい", "azul (adjetivo-い 青い)"], ["です", "forma educada"]],
      kanji: [
        { k: "空", read: "そら・から・あ(く) (kun) ／ クウ (on)", mean: "céu; vazio", ex: "空（そら）が あおい = o céu está azul" }
      ],
      why: "空 tem várias leituras: そら (céu), から (vazio) e クウ (on). Como a frase fala de algo 「azul」, o sentido é céu → そら.",
      opts: ["から → também é leitura de 空, mas significa 「vazio」 (ex.: はこが 空です = a caixa está vazia); não combina com あおい.", "そら（空）= céu ✔", "くう → leitura on, usada em compostos (ex.: 空港 くうこう, aeroporto).", "すら → não é leitura de 空."]
    },
    tags: ["空"]
  },
  {
    id: "kr-b-019", type: "kanji_reading",
    q: "こうえんの [[木]]の したで ほんを よみました。",
    options: ["もく", "け", "ぼく", "き"], answer: 3,
    exp: {
      pt: "Li um livro debaixo da árvore do parque.",
      parts: [["こうえん", "parque"], ["の", "de"], ["木（き）", "árvore"], ["の", "de"], ["した", "embaixo (下)"], ["で", "partícula do lugar da ação"], ["ほん", "livro (本)"], ["を", "objeto direto"], ["よみました", "li (passado educado de よむ)"]],
      kanji: [
        { k: "木", read: "き (kun) ／ モク・ボク (on)", mean: "árvore, madeira", ex: "木よう日（もくようび）= quinta-feira" }
      ],
      why: "木 sozinho lê-se き (árvore). モク aparece em 木よう日（もくようび, quinta-feira).",
      opts: ["もく → leitura on, usada em 木よう日（もくようび）.", "け → não é leitura de 木.", "ぼく → leitura on rara (ぼく também é 「eu」 masculino, 僕); não serve aqui.", "き（木）= árvore ✔"]
    },
    tags: ["木"]
  },
  {
    id: "kr-b-020", type: "kanji_reading",
    q: "つめたい [[水]]を いっぱい ください。",
    options: ["みず", "すい", "みす", "ずい"], answer: 0,
    exp: {
      pt: "Um copo de água gelada, por favor.",
      parts: [["つめたい", "gelado, frio (ao toque/bebida) — adjetivo-い"], ["水（みず）", "água"], ["を", "partícula de objeto direto"], ["いっぱい", "um copo (一杯)"], ["ください", "por favor, me dê"]],
      kanji: [
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água", ex: "水よう日（すいようび）= quarta-feira" }
      ],
      why: "水 sozinho lê-se みず (com ず sonoro). スイ é a leitura on, usada em 水よう日（すいようび, quarta-feira).",
      opts: ["みず（水）= água ✔", "すい → leitura on, usada em 水よう日（すいようび）.", "みす → falta o tenten: é ず, não す.", "ずい → não é leitura de 水."]
    },
    tags: ["水"]
  },
  {
    id: "kr-b-021", type: "kanji_reading",
    q: "らいねん [[外国]]へ りょこうに いきたいです。",
    options: ["かいこく", "がいごく", "がいこく", "そとぐに"], answer: 2,
    exp: {
      pt: "Ano que vem, quero viajar para o exterior.",
      parts: [["らいねん", "ano que vem (来年)"], ["外国（がいこく）", "país estrangeiro, exterior"], ["へ", "partícula de direção"], ["りょこう", "viagem (旅行)"], ["に", "partícula de finalidade: para (fazer)"], ["いきたい", "quero ir (いく + 〜たい)"], ["です", "forma educada"]],
      kanji: [
        { k: "外", read: "そと (kun) ／ ガイ (on)", mean: "fora", ex: "外（そと）= lado de fora" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "中国（ちゅうごく）= China" }
      ],
      why: "外国 = がいこく: 外＝ガイ (com tenten) e 国＝コク (sem tenten). Compare com 中国（ちゅうごく）, onde há rendaku — em 外国 não há.",
      opts: ["かいこく → 外 é ガイ, com tenten.", "がいごく → 国 aqui é こく, sem tenten (ごく aparece em 中国).", "がいこく（外国）= país estrangeiro ✔", "そとぐに → mistura de leituras kun; não existe."]
    },
    tags: ["外国", "外", "国"]
  },
  {
    id: "kr-b-022", type: "kanji_reading",
    q: "この [[道]]を まっすぐ いって ください。",
    options: ["まち", "みち", "どう", "かど"], answer: 1,
    exp: {
      pt: "Siga reto por esta rua, por favor.",
      parts: [["この", "este/esta"], ["道（みち）", "rua, caminho"], ["を", "partícula de percurso (por onde se passa)"], ["まっすぐ", "reto, direto"], ["いって", "forma て de いく (ir)"], ["ください", "por favor (pedido)"]],
      kanji: [
        { k: "道", read: "みち (kun) ／ ドウ (on)", mean: "caminho, rua", ex: "道（みち）を わたる = atravessar a rua" }
      ],
      why: "道 sozinho lê-se みち. Repare na partícula を com verbos de movimento: indica o percurso (andar POR esta rua).",
      opts: ["まち（町）= cidade, bairro — outro kanji.", "みち（道）= rua, caminho ✔", "どう → leitura on, usada em compostos, não sozinha.", "かど（角）= esquina — outro kanji."]
    },
    tags: ["道"]
  },
  {
    id: "kr-b-023", type: "kanji_reading",
    q: "いえから [[駅]]まで あるいて 10ぷん かかります。",
    options: ["えぎ", "いき", "えっき", "えき"], answer: 3,
    exp: {
      pt: "De casa até a estação leva 10 minutos a pé.",
      parts: [["いえ", "casa (家)"], ["から", "de, a partir de"], ["駅（えき）", "estação (de trem)"], ["まで", "até"], ["あるいて", "a pé (forma て de あるく)"], ["10ぷん", "10 minutos (じゅっぷん)"], ["かかります", "leva (tempo)"]],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= em frente à estação" }
      ],
      why: "駅 lê-se えき (leitura on, praticamente a única usada). Duas sílabas curtas, sem tenten e sem っ.",
      opts: ["えぎ → não há tenten: き.", "いき → começa com え, não い.", "えっき → não há sokuon (っ).", "えき（駅）= estação ✔"]
    },
    tags: ["駅"]
  },
  {
    id: "kr-b-024", type: "kanji_reading",
    q: "あの [[店]]の パンは おいしいです。",
    options: ["てん", "みせ", "いえ", "まち"], answer: 1,
    exp: {
      pt: "O pão daquela loja é gostoso.",
      parts: [["あの", "aquele/aquela"], ["店（みせ）", "loja"], ["の", "de"], ["パン", "pão"], ["は", "partícula de tópico"], ["おいしい", "gostoso (adjetivo-い)"], ["です", "forma educada"]],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja", ex: "きっさ店（きっさてん）= cafeteria" }
      ],
      why: "店 sozinho lê-se みせ. A leitura on テン aparece no fim de compostos, como きっさてん（喫茶店, cafeteria）.",
      opts: ["てん → leitura on, só em compostos (喫茶店 きっさてん).", "みせ（店）= loja ✔", "いえ（家）= casa — outro kanji.", "まち（町）= cidade, bairro — outro kanji."]
    },
    tags: ["店"]
  },
  {
    id: "kr-b-025", type: "kanji_reading",
    q: "ちちは まいにち くるまで [[会社]]へ いきます。",
    options: ["かいしゃ", "がいしゃ", "かいじゃ", "かいしや"], answer: 0,
    exp: {
      pt: "Meu pai vai à empresa de carro todos os dias.",
      parts: [["ちち", "(meu) pai (父)"], ["は", "partícula de tópico"], ["まいにち", "todos os dias (毎日)"], ["くるま", "carro (車)"], ["で", "partícula de meio: de (carro)"], ["会社（かいしゃ）", "empresa, firma"], ["へ", "partícula de direção"], ["いきます", "vai"]],
      kanji: [
        { k: "会", read: "あ(う) (kun) ／ カイ (on)", mean: "encontrar, reunião", ex: "会う（あう）= encontrar" },
        { k: "社", read: "やしろ (kun) ／ シャ (on)", mean: "empresa, santuário", ex: "会社（かいしゃ）= empresa" }
      ],
      why: "会社 = かいしゃ: 会＝カイ e 社＝シャ (som contraído しゃ, com ゃ pequeno). Sem tenten em nenhuma das duas partes.",
      opts: ["かいしゃ（会社）= empresa ✔", "がいしゃ → 会 é カイ, sem tenten.", "かいじゃ → 社 é しゃ, sem tenten.", "かいしや → o や deve ser pequeno (ゃ): しゃ, um só som."]
    },
    tags: ["会社", "会", "社"]
  },
  {
    id: "kr-b-026", type: "kanji_reading",
    q: "あねは [[大学]]で えいごを べんきょうして います。",
    options: ["たいがく", "だいかく", "たいかく", "だいがく"], answer: 3,
    exp: {
      pt: "Minha irmã mais velha estuda inglês na universidade.",
      parts: [["あね", "(minha) irmã mais velha (姉)"], ["は", "partícula de tópico"], ["大学（だいがく）", "universidade"], ["で", "partícula do lugar da ação"], ["えいご", "inglês (英語)"], ["を", "objeto direto"], ["べんきょうして います", "está estudando / estuda (べんきょうする em て＋います)"]],
      kanji: [
        { k: "大", read: "おお(きい) (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大人（おとな）= adulto (leitura especial)" },
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar", ex: "学校（がっこう）= escola" }
      ],
      why: "大学 = だいがく: 大＝ダイ e 学＝ガク, ambos com tenten. 大 também pode ser タイ (ex.: 大切 たいせつ, N4) e おお (大きい), mas em 大学 é だい.",
      opts: ["たいがく → 大 aqui é だい, com tenten.", "だいかく → 学 é がく, com tenten.", "たいかく → faltam os dois tenten.", "だいがく（大学）= universidade ✔"]
    },
    tags: ["大学", "大", "学"]
  },
  {
    id: "kr-b-027", type: "kanji_reading",
    q: "まいあさ [[電車]]で がっこうへ いきます。",
    options: ["てんしゃ", "でんしや", "でんしゃ", "でんじゃ"], answer: 2,
    exp: {
      pt: "Todas as manhãs vou para a escola de trem.",
      parts: [["まいあさ", "todas as manhãs (毎朝)"], ["電車（でんしゃ）", "trem (elétrico)"], ["で", "partícula de meio de transporte"], ["がっこう", "escola (学校)"], ["へ", "partícula de direção"], ["いきます", "vou"]],
      kanji: [
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電話（でんわ）= telefone" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro, veículo", ex: "自転車（じてんしゃ）= bicicleta" }
      ],
      why: "電車 = でんしゃ: 電＝デン (com tenten) e 車＝シャ (sem tenten, com ゃ pequeno). Sozinho, 車 lê-se くるま (carro).",
      opts: ["てんしゃ → 電 é でん, com tenten.", "でんしや → o や deve ser pequeno: しゃ.", "でんしゃ（電車）= trem ✔", "でんじゃ → 車 aqui é しゃ, sem tenten."]
    },
    tags: ["電車", "電", "車"]
  },
  {
    id: "kr-b-028", type: "kanji_reading",
    q: "わたしの いえは えきの [[西]]に あります。",
    options: ["ひがし", "にし", "みなみ", "きた"], answer: 1,
    exp: {
      pt: "Minha casa fica a oeste da estação.",
      parts: [["わたし", "eu"], ["の", "de (posse)"], ["いえ", "casa"], ["は", "partícula de tópico"], ["えき", "estação (駅)"], ["の", "de"], ["西（にし）", "oeste"], ["に", "partícula de lugar de existência"], ["あります", "fica, existe (para coisas)"]],
      kanji: [
        { k: "西", read: "にし (kun) ／ セイ・サイ (on)", mean: "oeste", ex: "西口（にしぐち）= saída oeste" }
      ],
      why: "西 sozinho lê-se にし (oeste). Os quatro pontos cardeais no N5: 東（ひがし）leste, 西（にし）oeste, 南（みなみ）sul, 北（きた）norte.",
      opts: ["ひがし（東）= leste.", "にし（西）= oeste ✔", "みなみ（南）= sul.", "きた（北）= norte."]
    },
    tags: ["西"]
  },
  {
    id: "kr-b-029", type: "kanji_reading",
    q: "ここに [[名前]]を かいて ください。",
    options: ["なまい", "めいぜん", "なまえ", "なめえ"], answer: 2,
    exp: {
      pt: "Escreva seu nome aqui, por favor.",
      parts: [["ここ", "aqui"], ["に", "partícula de lugar (onde escrever)"], ["名前（なまえ）", "nome"], ["を", "objeto direto"], ["かいて", "forma て de かく (escrever)"], ["ください", "por favor"]],
      kanji: [
        { k: "名", read: "な (kun) ／ メイ・ミョウ (on)", mean: "nome", ex: "有名（ゆうめい）= famoso" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente, antes", ex: "午前（ごぜん）= manhã (a.m.)" }
      ],
      why: "名前 = なまえ: 名＝な (kun) e 前＝まえ (kun). As duas partes usam leitura kun, por isso não é めいぜん.",
      opts: ["なまい → 前 é まえ, não まい.", "めいぜん → leituras on (メイ＋ゼン); não é assim que se lê 名前.", "なまえ（名前）= nome ✔", "なめえ → 名 é な, e 前 é まえ: なまえ."]
    },
    tags: ["名前", "名", "前"]
  },
  {
    id: "kr-b-030", type: "kanji_reading",
    q: "かばんの [[中]]に なにが ありますか。",
    options: ["うち", "ちゅう", "じゅう", "なか"], answer: 3,
    exp: {
      pt: "O que tem dentro da bolsa?",
      parts: [["かばん", "bolsa, mochila"], ["の", "de"], ["中（なか）", "dentro, interior"], ["に", "partícula de lugar de existência"], ["なに", "o quê"], ["が", "partícula de sujeito"], ["ありますか", "há…? / tem…? (para coisas)"]],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ・ジュウ (on)", mean: "dentro, meio", ex: "中国（ちゅうごく）= China" }
      ],
      why: "中 sozinho (com sentido de 「dentro de」) lê-se なか. チュウ/ジュウ são leituras on: 中国（ちゅうごく）, 一日中（いちにちじゅう, o dia inteiro）.",
      opts: ["うち → significa 「dentro / casa」, mas não é a leitura de 中 neste uso.", "ちゅう → leitura on, usada em compostos (中国).", "じゅう → leitura on como sufixo (一日中 = o dia todo).", "なか（中）= dentro ✔"]
    },
    tags: ["中"]
  },
  {
    id: "kr-b-031", type: "kanji_reading",
    q: "やまださんは わたしの [[後ろ]]に すわって います。",
    options: ["うしろ", "うじろ", "あとろ", "ごしろ"], answer: 0,
    exp: {
      pt: "O(A) Yamada está sentado(a) atrás de mim.",
      parts: [["やまださん", "Sr./Sra. Yamada (山田さん)"], ["は", "partícula de tópico"], ["わたし", "eu"], ["の", "de"], ["後ろ（うしろ）", "atrás, parte de trás"], ["に", "partícula de lugar"], ["すわって います", "está sentado (すわる em て＋います = estado)"]],
      kanji: [
        { k: "後", read: "うし(ろ)・あと・のち (kun) ／ ゴ・コウ (on)", mean: "atrás, depois", ex: "午後（ごご）= tarde (p.m.)" }
      ],
      why: "後ろ = うしろ (atrás). O kanji 後 tem várias leituras: あと (depois, ex.: 後で あとで), ゴ (午後 ごご). Com o okurigana ろ, a leitura é sempre うしろ.",
      opts: ["うしろ（後ろ）= atrás ✔", "うじろ → não há tenten: しろ.", "あとろ → あと é outra leitura de 後 (depois), mas com ろ fica うしろ.", "ごしろ → ゴ é a leitura on (午後), não usada aqui."]
    },
    tags: ["後ろ", "後"]
  },
  {
    id: "kr-b-032", type: "kanji_reading",
    q: "つぎの かどを [[右]]へ まがって ください。",
    options: ["ひだり", "まえ", "みぎ", "よこ"], answer: 2,
    exp: {
      pt: "Vire à direita na próxima esquina, por favor.",
      parts: [["つぎ", "próximo (次)"], ["の", "de"], ["かど", "esquina (角)"], ["を", "partícula de ponto de passagem"], ["右（みぎ）", "direita"], ["へ", "partícula de direção"], ["まがって", "forma て de まがる (virar, dobrar)"], ["ください", "por favor"]],
      kanji: [
        { k: "右", read: "みぎ (kun) ／ ウ・ユウ (on)", mean: "direita", ex: "右手（みぎて）= mão direita" }
      ],
      why: "右 lê-se みぎ (direita). Não confunda com 左（ひだり, esquerda) — os dois kanji são parecidos: 右 tem 口 embaixo, 左 tem 工.",
      opts: ["ひだり（左）= esquerda — kanji 左.", "まえ（前）= frente.", "みぎ（右）= direita ✔", "よこ（横）= lado."]
    },
    tags: ["右"]
  },
  {
    id: "kr-b-033", type: "kanji_reading",
    q: "ぎんこうと ゆうびんきょくの [[間]]に きっさてんが あります。",
    options: ["となり", "かん", "ま", "あいだ"], answer: 3,
    exp: {
      pt: "Entre o banco e a agência dos correios há uma cafeteria.",
      parts: [["ぎんこう", "banco (銀行)"], ["と", "e (liga substantivos)"], ["ゆうびんきょく", "agência dos correios (郵便局)"], ["の", "de"], ["間（あいだ）", "entre, espaço entre"], ["に", "partícula de lugar de existência"], ["きっさてん", "cafeteria (喫茶店)"], ["が", "partícula de sujeito"], ["あります", "há, existe (para coisas)"]],
      kanji: [
        { k: "間", read: "あいだ・ま (kun) ／ カン・ケン (on)", mean: "intervalo, entre", ex: "時間（じかん）= tempo, horas" }
      ],
      why: "Na estrutura AとBの間 (entre A e B), 間 lê-se あいだ. カン é a leitura on de compostos como 時間（じかん）, e ま aparece em palavras como 間に合う (N4).",
      opts: ["となり（隣）= ao lado, vizinho — outro kanji.", "かん → leitura on, usada em 時間（じかん）, não sozinha.", "ま → leitura kun usada em outras palavras, não em 「AとBの間」.", "あいだ（間）= entre ✔"]
    },
    tags: ["間"]
  },
  {
    id: "kr-b-034", type: "kanji_reading",
    q: "えきの [[北口]]で ともだちを まちます。",
    options: ["きたぐち", "きたくち", "ほくこう", "ほっこう"], answer: 0,
    exp: {
      pt: "Vou esperar meu amigo na saída norte da estação.",
      parts: [["えき", "estação (駅)"], ["の", "de"], ["北口（きたぐち）", "saída/entrada norte"], ["で", "partícula do lugar da ação"], ["ともだち", "amigo (友だち)"], ["を", "objeto direto"], ["まちます", "espero (forma educada de まつ)"]],
      kanji: [
        { k: "北", read: "きた (kun) ／ ホク (on)", mean: "norte", ex: "北（きた）= norte" },
        { k: "口", read: "くち (kun) ／ コウ (on)", mean: "boca, entrada", ex: "入り口（いりぐち）= entrada; 出口（でぐち）= saída" }
      ],
      why: "北口 = きたぐち: 北＝きた e 口＝くち, mas com rendaku (く → ぐ) por vir depois de outra palavra. O mesmo acontece em 東口（ひがしぐち）, 西口（にしぐち）, 出口（でぐち）.",
      opts: ["きたぐち（北口）= saída norte ✔", "きたくち → falta o rendaku: くち vira ぐち no composto.", "ほくこう → leituras on (ホク＋コウ); não se usa assim para saídas de estação.", "ほっこう → leitura on com sokuon; não existe com esse sentido."]
    },
    tags: ["北口", "北", "口"]
  }
);

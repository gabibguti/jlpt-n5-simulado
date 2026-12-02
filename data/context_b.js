window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "cx-b-001", type: "context",
    q: "そとは あついですから、ぼうしを （　） いきましょう。",
    options: ["きて", "はいて", "かぶって", "かけて"], answer: 2,
    exp: {
      pt: "Como está quente lá fora, vamos sair usando chapéu.",
      parts: [["そと", "lado de fora"], ["は", "partícula de tópico"], ["あついですから", "porque está quente (あつい + です + から)"], ["ぼうし", "chapéu"], ["を", "partícula de objeto direto"], ["かぶって", "colocando na cabeça (forma て de かぶる)"], ["いきましょう", "vamos (forma ましょう de いく)"]],
      kanji: [
        { k: "外", read: "ガイ・ゲ (on) ／ そと (kun)", mean: "fora", ex: "外国（がいこく）= país estrangeiro" },
        { k: "行", read: "コウ・ギョウ (on) ／ い(く) (kun)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "Em japonês, o verbo para 'vestir/usar' muda conforme a parte do corpo. Para chapéu ou boné (ぼうし), usa-se かぶる (forma て: かぶって).",
      opts: ["きて（着て）= vestir na parte superior do corpo (camisa, casaco)", "はいて（履いて）= vestir/calçar da cintura para baixo (calça, sapatos)", "かぶって（被って）= colocar na cabeça (chapéu, boné) ✔", "かけて（掛けて）= colocar no rosto (óculos)"]
    },
    tags: ["かぶる"]
  },
  {
    id: "cx-b-002", type: "context",
    q: "あたらしい くつを （　） こうえんへ いきました。",
    options: ["はいて", "きて", "かぶって", "かけて"], answer: 0,
    exp: {
      pt: "Calcei sapatos novos e fui ao parque.",
      parts: [["あたらしい", "novo (adjetivo-い)"], ["くつ", "sapatos"], ["を", "partícula de objeto direto"], ["はいて", "calçando (forma て de はく)"], ["こうえん", "parque"], ["へ", "partícula de direção"], ["いきました", "fui (passado de いく)"]],
      kanji: [
        { k: "新", read: "シン (on) ／ あたら(しい) (kun)", mean: "novo", ex: "新聞（しんぶん）= jornal" },
        { k: "行", read: "コウ・ギョウ (on) ／ い(く) (kun)", mean: "ir", ex: "銀行（ぎんこう）= banco" }
      ],
      why: "Para peças usadas da cintura para baixo (くつ sapatos, ズボン calça, スカート saia, くつした meias), usa-se sempre o verbo はく (forma て: はいて).",
      opts: ["はいて（履いて）= calçar / vestir da cintura para baixo ✔", "きて（着て）= vestir na parte superior do corpo (camisa, casaco)", "かぶって（被って）= colocar na cabeça (chapéu)", "かけて（掛けて）= colocar óculos"]
    },
    tags: ["はく"]
  },
  {
    id: "cx-b-003", type: "context",
    q: "よる ともだちに でんわを （　）。",
    options: ["つけました", "かけました", "あけました", "ひきました"], answer: 1,
    exp: {
      pt: "À noite, liguei para um amigo.",
      parts: [["よる", "noite"], ["ともだち", "amigo"], ["に", "partícula de destinatário (para)"], ["でんわ", "telefone"], ["を", "partícula de objeto direto"], ["かけました", "liguei (passado de かける)"]],
      kanji: [
        { k: "友", read: "ユウ (on) ／ とも (kun)", mean: "amigo", ex: "友達（ともだち）= amigo" },
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電話（でんわ）= telefone" },
        { k: "話", read: "ワ (on) ／ はな(す)・はなし (kun)", mean: "falar; conversa", ex: "話す（はなす）= falar" }
      ],
      why: "A expressão fixa para 'fazer uma ligação telefônica' é でんわを かける (passado educado: かけました).",
      opts: ["つけました = liguei (luz, TV, ar-condicionado); não se usa com telefone", "かけました = fiz uma ligação (でんわを かける) ✔", "あけました（開けました）= abri (porta, janela)", "ひきました（弾きました／引きました）= toquei instrumento / puxei"]
    },
    tags: ["かける"]
  },
  {
    id: "cx-b-004", type: "context",
    q: "へやが きたないですから、これから （　）。",
    options: ["せんたくします", "りょうりします", "そうじします", "さんぽします"], answer: 2,
    exp: {
      pt: "Como o quarto está sujo, vou limpar agora.",
      parts: [["へや", "quarto"], ["が", "partícula de sujeito"], ["きたないですから", "porque está sujo (きたない + です + から)"], ["これから", "a partir de agora / agora"], ["そうじします", "vou limpar (そうじする)"]],
      why: "Se o quarto está sujo (きたない), a ação correspondente é limpar: そうじします (そうじする = fazer limpeza).",
      opts: ["せんたくします（洗濯します）= lavar roupa", "りょうりします（料理します）= cozinhar", "そうじします（掃除します）= limpar / fazer faxina ✔", "さんぽします（散歩します）= passear a pé"]
    },
    tags: ["そうじする"]
  },
  {
    id: "cx-b-005", type: "context",
    q: "へやを でる とき、でんきを （　） ください。",
    options: ["つけて", "あけて", "しめて", "けして"], answer: 3,
    exp: {
      pt: "Quando sair do quarto, apague a luz, por favor.",
      parts: [["へや", "quarto"], ["を", "partícula de ponto de saída (com でる)"], ["でる とき", "quando sair (forma dicionário + とき)"], ["でんき", "luz / eletricidade"], ["を", "partícula de objeto direto"], ["けして", "apagando (forma て de けす)"], ["ください", "por favor"]],
      kanji: [
        { k: "出", read: "シュツ (on) ／ で(る)・だ(す) (kun)", mean: "sair; colocar para fora", ex: "出る（でる）= sair" },
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電気（でんき）= luz / eletricidade" },
        { k: "気", read: "キ・ケ (on)", mean: "espírito; ar", ex: "天気（てんき）= tempo (clima)" }
      ],
      why: "Ao sair de um quarto (へやを でる とき), apaga-se a luz: でんきを けす (forma て: けして). O oposto é つける (acender).",
      opts: ["つけて = acender / ligar (o contrário do que se faz ao sair)", "あけて（開けて）= abrir (porta, janela); não se usa para luz", "しめて（閉めて）= fechar (porta, janela); não se usa para luz", "けして（消して）= apagar / desligar (luz, TV) ✔"]
    },
    tags: ["けす"]
  },
  {
    id: "cx-b-006", type: "context",
    q: "カメラで ともだちと しゃしんを （　）。",
    options: ["とりました", "かきました", "みました", "ききました"], answer: 0,
    exp: {
      pt: "Tirei uma foto com meu amigo usando a câmera.",
      parts: [["カメラ", "câmera"], ["で", "partícula de instrumento (com)"], ["ともだち", "amigo"], ["と", "partícula de companhia (com)"], ["しゃしん", "foto"], ["を", "partícula de objeto direto"], ["とりました", "tirei (passado de とる)"]],
      kanji: [
        { k: "友", read: "ユウ (on) ／ とも (kun)", mean: "amigo", ex: "友達（ともだち）= amigo" },
        { k: "見", read: "ケン (on) ／ み(る) (kun)", mean: "ver", ex: "見る（みる）= ver" }
      ],
      why: "A expressão para 'tirar foto' em japonês é しゃしんを とる (passado educado: とりました). O uso de カメラで confirma a ação de fotografar.",
      opts: ["とりました（撮りました）= tirei (foto) ✔", "かきました（書きました／描きました）= escrevi / desenhei", "みました（見ました）= vi (não combina com カメラで)", "ききました（聞きました）= ouvi / perguntei"]
    },
    tags: ["とる"]
  },
  {
    id: "cx-b-007", type: "context",
    q: "ドアを あけたい ときは、この ボタンを （　） ください。",
    options: ["ひいて", "きって", "おして", "とって"], answer: 2,
    exp: {
      pt: "Quando quiser abrir a porta, aperte este botão, por favor.",
      parts: [["ドア", "porta"], ["を", "partícula de objeto direto"], ["あけたい", "querer abrir (forma たい de あける)"], ["ときは", "quando… (とき + は)"], ["この", "este"], ["ボタン", "botão"], ["を", "partícula de objeto direto"], ["おして", "apertando (forma て de おす)"], ["ください", "por favor"]],
      kanji: [
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "hora; tempo; quando", ex: "時間（じかん）= tempo / hora" }
      ],
      why: "Para apertar ou pressionar um botão (ボタン), usa-se o verbo おす (forma て: おして). O verbo oposto, ひく, significa 'puxar'.",
      opts: ["ひいて（引いて）= puxando (usa-se para porta ou gaveta, não botão)", "きって（切って）= cortando", "おして（押して）= apertando / empurrando (botão) ✔", "とって（取って）= pegando / tirando"]
    },
    tags: ["おす"]
  },
  {
    id: "cx-b-008", type: "context",
    q: "いもうとは まいにち ピアノを （　）。",
    options: ["うたいます", "ひきます", "よみます", "かきます"], answer: 1,
    exp: {
      pt: "Minha irmã mais nova toca piano todos os dias.",
      parts: [["いもうと", "irmã mais nova"], ["は", "partícula de tópico"], ["まいにち", "todos os dias"], ["ピアノ", "piano"], ["を", "partícula de objeto direto"], ["ひきます", "toca (forma ます de ひく)"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎日（まいにち）= todos os dias" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "日曜日（にちようび）= domingo" }
      ],
      why: "Para tocar instrumentos de teclado ou cordas (ピアノ piano, ギター violão), usa-se o verbo ひく (forma ます: ひきます).",
      opts: ["うたいます（歌います）= canta (usa-se com うた = música/canção)", "ひきます（弾きます）= toca (piano, violão) ✔", "よみます（読みます）= lê (livro, jornal)", "かきます（書きます）= escreve"]
    },
    tags: ["ひく"]
  },
  {
    id: "cx-b-009", type: "context",
    q: "きょうは つよい かぜが （　）。",
    options: ["ふって います", "さいて います", "とんで います", "ふいて います"], answer: 3,
    exp: {
      pt: "Hoje está soprando um vento forte.",
      parts: [["きょう", "hoje"], ["は", "partícula de tópico"], ["つよい", "forte (adjetivo-い)"], ["かぜ", "vento"], ["が", "partícula de sujeito"], ["ふいて います", "está soprando (forma て いる de ふく)"]],
      kanji: [
        { k: "今", read: "コン・キン (on) ／ いま (kun)", mean: "agora", ex: "今日（きょう）= hoje" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "今日（きょう）= hoje" }
      ],
      why: "Em japonês, o verbo usado com vento (かぜ) é ふく (soprar → ふいて います). Atenção para não confundir com ふる (ふって います), usado para chuva e neve.",
      opts: ["ふって います（降っています）= está caindo (usado para chuva e neve, não vento)", "さいて います（咲いています）= está florescendo (flores)", "とんで います（飛んでいます）= está voando (pássaros, avião)", "ふいて います（吹いています）= está soprando (vento) ✔"]
    },
    tags: ["ふく"]
  },
  {
    id: "cx-b-010", type: "context",
    q: "そとは あめが （　） いますから、タクシーで かえりましょう。",
    options: ["ふって", "ふいて", "さいて", "なって"], answer: 0,
    exp: {
      pt: "Como está chovendo lá fora, vamos voltar para casa de táxi.",
      parts: [["そと", "lado de fora"], ["は", "partícula de tópico"], ["あめ", "chuva"], ["が", "partícula de sujeito"], ["ふって いますから", "porque está caindo/chovendo (ふる → ふって いる + から)"], ["タクシーで", "de táxi (で = meio de transporte)"], ["かえりましょう", "vamos voltar para casa (forma ましょう de かえる)"]],
      kanji: [
        { k: "外", read: "ガイ・ゲ (on) ／ そと (kun)", mean: "fora", ex: "外（そと）= lado de fora" },
        { k: "雨", read: "ウ (on) ／ あめ (kun)", mean: "chuva", ex: "大雨（おおあめ）= chuva forte" },
        { k: "帰", read: "キ (on) ／ かえ(る) (kun)", mean: "voltar (para casa)", ex: "帰る（かえる）= voltar para casa" }
      ],
      why: "Para chuva (あめ) e neve (ゆき), usa-se o verbo ふる (cair do céu). Como é verbo grupo 1 terminado em る, sua forma て é ふって.",
      opts: ["ふって（降って）= caindo do céu / chovendo (あめが ふる) ✔", "ふいて（吹いて）= soprando (usado para かぜ = vento)", "さいて（咲いて）= florescendo (usado para はな = flores)", "なって（成って／鳴って）= tornando-se / tocando (sino, telefone)"]
    },
    tags: ["ふる"]
  },
  {
    id: "cx-b-011", type: "context",
    q: "こうえんの きに しろい はなが たくさん （　） います。",
    options: ["ふって", "さいて", "すんで", "はしって"], answer: 1,
    exp: {
      pt: "Há muitas flores brancas florescendo nas árvores do parque.",
      parts: [["こうえんの き", "árvores do parque"], ["に", "partícula de lugar"], ["しろい", "branco (adjetivo-い)"], ["はな", "flor"], ["が", "partícula de sujeito"], ["たくさん", "muito / muitas"], ["さいて います", "estão florescendo (さく → さいて いる)"]],
      kanji: [
        { k: "木", read: "モク・ボク (on) ／ き (kun)", mean: "árvore; madeira", ex: "木曜日（もくようび）= quinta-feira" },
        { k: "白", read: "ハク・ビャク (on) ／ しろ・しろ(い) (kun)", mean: "branco", ex: "白い（しろい）= branco" },
        { k: "花", read: "カ (on) ／ はな (kun)", mean: "flor", ex: "花見（はなみ）= contemplação das flores" }
      ],
      why: "O verbo específico para flores (はな) desabrocharem/florescerem é さく (forma て: さいて). Com います indica o estado atual de estarem floridas.",
      opts: ["ふって（降って）= chovendo / nevando", "さいて（咲いて）= florescendo (はなが さく) ✔", "すんで（住んで）= morando (usado para pessoas)", "はしって（走って）= correndo"]
    },
    tags: ["さく"]
  },
  {
    id: "cx-b-012", type: "context",
    q: "あの はしを （　）、みぎへ まがって ください。",
    options: ["のぼって", "すわって", "わたって", "ならんで"], answer: 2,
    exp: {
      pt: "Atravesse aquela ponte e vire à direita, por favor.",
      parts: [["あの", "aquele / aquela"], ["はし", "ponte"], ["を", "partícula de trajeto/passagem"], ["わたって", "atravessando (forma て de わたる)"], ["みぎ", "direita"], ["へ", "partícula de direção"], ["まがって ください", "vire, por favor (まがる)"]],
      kanji: [
        { k: "右", read: "ウ・ユウ (on) ／ みぎ (kun)", mean: "direita", ex: "右手（みぎて）= mão direita" }
      ],
      why: "Para atravessar uma ponte (はし), rua (みち) ou faixa de pedestres, usa-se o verbo わたる (forma て: わたって) com a partícula を.",
      opts: ["のぼって（登って）= subindo (montanha, escada)", "すわって（座って）= sentando", "わたって（渡って）= atravessando (ponte, rua) ✔", "ならんで（並んで）= entrando na fila"]
    },
    tags: ["わたる"]
  },
  {
    id: "cx-b-013", type: "context",
    q: "つぎの かどを ひだりに （　） ください。",
    options: ["わたって", "あるいて", "はしって", "まがって"], answer: 3,
    exp: {
      pt: "Vire à esquerda na próxima esquina, por favor.",
      parts: [["つぎの", "próximo / próxima"], ["かど", "esquina"], ["を", "partícula de ponto de passagem"], ["ひだりに", "para a esquerda"], ["まがって", "virando (forma て de まがる)"], ["ください", "por favor"]],
      kanji: [
        { k: "左", read: "サ (on) ／ ひだり (kun)", mean: "esquerda", ex: "左手（ひだりて）= mão esquerda" }
      ],
      why: "Em direções de trânsito, a estrutura padrão é 「かどを ひだり／みぎに まがる」 (virar à esquerda/direita na esquina).",
      opts: ["わたって（渡って）= atravessando (rua, ponte)", "あるいて（歩いて）= andando / caminhando", "はしって（走って）= correndo", "まがって（曲がって）= virando / dobrando (esquina) ✔"]
    },
    tags: ["まがる"]
  },
  {
    id: "cx-b-014", type: "context",
    q: "ともだちが かさを わすれましたから、わたしは かさを （　）。",
    options: ["かりました", "かしました", "かえしました", "とりました"], answer: 1,
    exp: {
      pt: "Como meu amigo esqueceu o guarda-chuva, eu emprestei um guarda-chuva.",
      parts: [["ともだち", "amigo"], ["が", "partícula de sujeito"], ["かさ", "guarda-chuva"], ["を", "partícula de objeto direto"], ["わすれましたから", "porque esqueceu (わすれる + から)"], ["わたしは", "eu (tópico)"], ["かさを", "guarda-chuva (objeto)"], ["かしました", "emprestei (passado de かす)"]],
      kanji: [
        { k: "友", read: "ユウ (on) ／ とも (kun)", mean: "amigo", ex: "友達（ともだち）= amigo" }
      ],
      why: "Se o amigo esqueceu o guarda-chuva, quem ajuda empresta o seu: かす (emprestar a alguém → かしました). Não confunda com かりる (pegar emprestado de alguém).",
      opts: ["かりました（借りました）= peguei emprestado (não faz sentido se o amigo esqueceu o dele)", "かしました（貸しました）= emprestei (para alguém) ✔", "かえしました（返しました）= devolvi (não combina com o contexto)", "とりました（取りました）= peguei / tirei"]
    },
    tags: ["かす"]
  },
  {
    id: "cx-b-015", type: "context",
    q: "としょかんで かりた ほんは、らいしゅうの げつようびに （　）。",
    options: ["かえします", "かします", "かります", "おしえます"], answer: 0,
    exp: {
      pt: "Vou devolver na segunda-feira da semana que vem o livro que peguei emprestado na biblioteca.",
      parts: [["としょかん", "biblioteca"], ["で", "partícula de lugar da ação"], ["かりた ほん", "o livro que peguei emprestado (forma た + substantivo)"], ["は", "partícula de tópico"], ["らいしゅうの げつようび", "segunda-feira da semana que vem"], ["に", "partícula de tempo específico"], ["かえします", "vou devolver (かえす)"]],
      kanji: [
        { k: "本", read: "ホン (on) ／ もと (kun)", mean: "livro; origem", ex: "本屋（ほんや）= livraria" },
        { k: "来", read: "ライ (on) ／ く(る) (kun)", mean: "vir; próximo", ex: "来週（らいしゅう）= semana que vem" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "今週（こんしゅう）= esta semana" },
        { k: "月", read: "ゲツ・ガツ (on) ／ つき (kun)", mean: "lua; mês; segunda-feira", ex: "月曜日（げつようび）= segunda-feira" }
      ],
      why: "Um livro que foi pego emprestado (かりた ほん) na biblioteca precisa ser devolvido: かえす (forma ます: かえします).",
      opts: ["かえします（返します）= devolvo / vou devolver ✔", "かします（貸します）= empresto (para alguém)", "かります（借ります）= pego emprestado (o livro já foi pego emprestado)", "おしえます（教えます）= ensino / informo"]
    },
    tags: ["かえす"]
  },
  {
    id: "cx-b-016", type: "context",
    q: "わたしは せんせいから にほんの りょうりを （　） います。",
    options: ["おしえて", "ならって", "かして", "あげて"], answer: 1,
    exp: {
      pt: "Estou aprendendo culinária japonesa com o professor.",
      parts: [["わたし", "eu"], ["は", "partícula de tópico"], ["せんせいから", "do professor / com o professor (origem)"], ["にほんの りょうり", "culinária japonesa"], ["を", "partícula de objeto direto"], ["ならって います", "estou aprendendo (ならう → ならって いる)"]],
      kanji: [
        { k: "先", read: "セン (on) ／ さき (kun)", mean: "antes; à frente", ex: "先生（せんせい）= professor" },
        { k: "生", read: "セイ・ショウ (on) ／ い(きる)・う(まれる) (kun)", mean: "vida; nascer", ex: "学生（がくせい）= estudante" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "日本（にほん）= Japão" }
      ],
      why: "A partícula から marca de quem se recebe o ensinamento (せんせいから = do professor). O verbo correspondente para aprender com alguém é ならう (forma て: ならって).",
      opts: ["おしえて（教えて）= ensinando (o sujeito seria quem ensina, não quem recebe de せんせいから)", "ならって（習って）= aprendendo (com alguém) ✔", "かして（貸して）= emprestando", "あげて = dando (a alguém)"]
    },
    tags: ["ならう"]
  },
  {
    id: "cx-b-017", type: "context",
    q: "まいにち かいて れんしゅうしましたから、かんじを たくさん （　）。",
    options: ["わすれました", "かえしました", "おぼえました", "かしました"], answer: 2,
    exp: {
      pt: "Como pratiquei escrevendo todos os dias, memorizei muitos kanji.",
      parts: [["まいにち", "todos os dias"], ["かいて", "escrevendo (forma て de かく)"], ["れんしゅうしましたから", "porque pratiquei (れんしゅうする + から)"], ["かんじ", "kanji"], ["を", "partícula de objeto direto"], ["たくさん", "muito / muitos"], ["おぼえました", "memorizei / aprendi (passado de おぼえる)"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎日（まいにち）= todos os dias" },
        { k: "書", read: "ショ (on) ／ か(く) (kun)", mean: "escrever", ex: "書く（かく）= escrever" }
      ],
      why: "O resultado natural de praticar escrevendo todos os dias é memorizar/guardar na memória os kanji: おぼえる (passado educado: おぼえました).",
      opts: ["わすれました（忘れました）= esqueci (sentido oposto ao contexto)", "かえしました（返しました）= devolvi", "おぼえました（覚えました）= memorizei / gravei na memória ✔", "かしました（貸しました）= emprestei"]
    },
    tags: ["おぼえる"]
  },
  {
    id: "cx-b-018", type: "context",
    q: "あさ おきて、すぐ シャワーを （　）。",
    options: ["あらいます", "みがきます", "あびます", "はいります"], answer: 2,
    exp: {
      pt: "De manhã acordo e logo tomo banho de chuveiro.",
      parts: [["あさ", "manhã"], ["おきて", "acordando (forma て de おきる)"], ["すぐ", "imediatamente / logo"], ["シャワー", "chuveiro / ducha"], ["を", "partícula de objeto direto"], ["あびます", "tomo (banho de chuveiro — あびる)"]],
      kanji: [
        { k: "入", read: "ニュウ (on) ／ はい(る)・い(れる) (kun)", mean: "entrar; colocar dentro", ex: "入る（はいる）= entrar" }
      ],
      why: "Em japonês, 'tomar banho de chuveiro' é a expressão fixa シャワーを あびる (forma ます: あびます). Já para banheira (おふろ) usa-se おふろに はいる.",
      opts: ["あらいます（洗います）= lavo (mãos, rosto, louça)", "みがきます（磨きます）= escovo / pulo (dentes, sapatos)", "あびます（浴びます）= tomo ducha / chuveiro (シャワーを あびる) ✔", "はいります（入ります）= entro (usa-se com おふろに, não com シャワーを)"]
    },
    tags: ["あびる"]
  },
  {
    id: "cx-b-019", type: "context",
    q: "まいばん ねる まえに、はを （　）。",
    options: ["あらいます", "あびます", "ふきます", "みがきます"], answer: 3,
    exp: {
      pt: "Todas as noites, antes de dormir, escovo os dentes.",
      parts: [["まいばん", "todas as noites"], ["ねる まえに", "antes de dormir (forma dicionário + まえに)"], ["は", "dentes"], ["を", "partícula de objeto direto"], ["みがきます", "escovo (forma ます de みがく)"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎晩（まいばん）= todas as noites" },
        { k: "前", read: "ゼン (on) ／ まえ (kun)", mean: "antes; frente", ex: "午前（ごぜん）= manhã (a.m.)" }
      ],
      why: "Para 'escovar os dentes', o verbo fixo em japonês é みがく (polir/escovar): はを みがきます.",
      opts: ["あらいます（洗います）= lavo (mãos, rosto, louça — não usado para dentes)", "あびます（浴びます）= tomo ducha (シャワーを あびる)", "ふきます（拭きます／吹きます）= limpo com pano / sopro (vento)", "みがきます（磨きます）= escovo (はを みがく = escovar os dentes) ✔"]
    },
    tags: ["みがく"]
  },
  {
    id: "cx-b-020", type: "context",
    q: "ごはんを たべる まえに、てを （　） ください。",
    options: ["あらって", "あびて", "みがいて", "せんたくして"], answer: 0,
    exp: {
      pt: "Antes de comer a refeição, lave as mãos, por favor.",
      parts: [["ごはん", "refeição / arroz cozido"], ["を", "partícula de objeto direto"], ["たべる まえに", "antes de comer (forma dicionário + まえに)"], ["て", "mãos"], ["を", "partícula de objeto direto"], ["あらって", "lavando (forma て de あらう)"], ["ください", "por favor"]],
      kanji: [
        { k: "食", read: "ショク (on) ／ た(べる) (kun)", mean: "comer; alimento", ex: "食べる（たべる）= comer" },
        { k: "手", read: "シュ (on) ／ て (kun)", mean: "mão", ex: "上手（じょうず）= habilidoso" }
      ],
      why: "Para lavar mãos (て), rosto (かお), frutas ou louça, usa-se o verbo あらう (forma て: あらって). Não confunda com せんたくする, que é exclusivo para roupas.",
      opts: ["あらって（洗って）= lavando (mãos, rosto, louça) ✔", "あびて（浴びて）= tomando ducha (シャワー)", "みがいて（磨いて）= escovando (dentes)", "せんたくして（洗濯して）= lavando roupa"]
    },
    tags: ["あらう"]
  },
  {
    id: "cx-b-021", type: "context",
    q: "きょうは たくさん あるきましたから、とても （　）。",
    options: ["こまりました", "はじまりました", "おわりました", "つかれました"], answer: 3,
    exp: {
      pt: "Hoje caminhei muito, então fiquei muito cansado.",
      parts: [["きょう", "hoje"], ["は", "partícula de tópico"], ["たくさん", "muito"], ["あるきましたから", "porque caminhei (あるく + から)"], ["とても", "muito (advérbio de grau)"], ["つかれました", "fiquei cansado (passado de つかれる)"]],
      kanji: [
        { k: "今", read: "コン・キン (on) ／ いま (kun)", mean: "agora", ex: "今日（きょう）= hoje" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "今日（きょう）= hoje" }
      ],
      why: "Depois de caminhar muito (たくさん あるきました), a consequência natural é ficar cansado: つかれる (no passado, つかれました, expressa o estado atual 'estou cansado').",
      opts: ["こまりました（困りました）= fiquei em apuros / tive um problema", "はじまりました（始まりました）= começou", "おわりました（終わりました）= terminou", "つかれました（疲れました）= fiquei cansado(a) ✔"]
    },
    tags: ["つかれる"]
  },
  {
    id: "cx-b-022", type: "context",
    q: "この ケーキは さとうが たくさん はいって いますから、とても （　）です。",
    options: ["からい", "あまい", "つめたい", "おもい"], answer: 1,
    exp: {
      pt: "Este bolo tem muito açúcar, por isso é muito doce.",
      parts: [["この", "este"], ["ケーキ", "bolo"], ["は", "partícula de tópico"], ["さとう", "açúcar"], ["が", "partícula de sujeito"], ["たくさん", "muito"], ["はいって いますから", "porque contém / tem dentro (はいる + から)"], ["とても", "muito"], ["あまい", "doce (adjetivo-い)"], ["です", "é"]],
      kanji: [
        { k: "入", read: "ニュウ (on) ／ はい(る)・い(れる) (kun)", mean: "entrar; conter", ex: "入口（いりぐち）= entrada" }
      ],
      why: "Se o bolo tem muito açúcar (さとうが たくさん はいって います), o sabor é doce: あまい.",
      opts: ["からい（辛い）= picante / apimentado", "あまい（甘い）= doce ✔", "つめたい（冷たい）= gelado / frio ao toque", "おもい（重い）= pesado"]
    },
    tags: ["あまい"]
  },
  {
    id: "cx-b-023", type: "context",
    q: "わたしは （　） りょうりが すきですから、カレーを よく たべます。",
    options: ["からい", "あまい", "あかるい", "ひろい"], answer: 0,
    exp: {
      pt: "Eu gosto de comida picante, por isso como curry com frequência.",
      parts: [["わたし", "eu"], ["は", "partícula de tópico"], ["からい", "picante (adjetivo-い)"], ["りょうり", "comida / culinária"], ["が", "partícula de objeto de すき"], ["すきですから", "porque gosto"], ["カレー", "curry"], ["を", "partícula de objeto direto"], ["よく", "frequentemente"], ["たべます", "como"]],
      kanji: [
        { k: "食", read: "ショク (on) ／ た(べる) (kun)", mean: "comer", ex: "食べ物（たべもの）= comida" }
      ],
      why: "Curry (カレー) é o prato típico associado ao sabor apimentado/picante no JLPT N5: からい.",
      opts: ["からい（辛い）= picante / apimentado ✔", "あまい（甘い）= doce", "あかるい（明るい）= claro / luminoso (ambiente)", "ひろい（広い）= amplo / espaçoso"]
    },
    tags: ["からい"]
  },
  {
    id: "cx-b-024", type: "context",
    q: "きょうは あついですから、（　） みずが のみたいです。",
    options: ["さむい", "あつい", "つめたい", "せまい"], answer: 2,
    exp: {
      pt: "Como hoje está calor, quero beber água gelada.",
      parts: [["きょう", "hoje"], ["は", "partícula de tópico"], ["あついですから", "porque está calor"], ["つめたい", "gelado / frio ao toque (adjetivo-い)"], ["みず", "água"], ["が", "partícula usada com forma たい"], ["のみたいです", "quero beber (のむ → のみたい)"]],
      kanji: [
        { k: "水", read: "スイ (on) ／ みず (kun)", mean: "água", ex: "水曜日（すいようび）= quarta-feira" },
        { k: "飲", read: "イン (on) ／ の(む) (kun)", mean: "beber", ex: "飲み物（のみもの）= bebida" }
      ],
      why: "Atenção clássica do N5: さむい é usado para o clima ou ambiente ('faz frio'), enquanto つめたい é usado para objetos, bebidas e toque ('água gelada').",
      opts: ["さむい（寒い）= frio (apenas clima/temperatura do ar, não bebidas)", "あつい（熱い／暑い）= quente (não combina com querer refrescar-se no calor)", "つめたい（冷たい）= gelado / frio (bebidas, água, objetos) ✔", "せまい（狭い）= estreito / apertado"]
    },
    tags: ["つめたい"]
  },
  {
    id: "cx-b-025", type: "context",
    q: "いまの へやは （　）ですから、もっと ひろい へやに すみたいです。",
    options: ["かるい", "おもい", "くらい", "せまい"], answer: 3,
    exp: {
      pt: "Como o meu quarto atual é apertado, quero morar em um quarto mais amplo.",
      parts: [["いまの", "atual / de agora"], ["へや", "quarto"], ["は", "partícula de tópico"], ["せまいですから", "porque é apertado (せまい + です + から)"], ["もっと", "mais"], ["ひろい", "amplo / espaçoso"], ["へやに", "em um quarto (lugar de morar)"], ["すみたいです", "quero morar (すむ → すみたい)"]],
      kanji: [
        { k: "今", read: "コン・キン (on) ／ いま (kun)", mean: "agora", ex: "今月（こんげつ）= este mês" }
      ],
      why: "A pista está no contraste com ひろい (amplo/espaçoso): o antônimo direto de ひろい é せまい (apertado/estreito).",
      opts: ["かるい（軽い）= leve (peso)", "おもい（重い）= pesado (peso)", "くらい（暗い）= escuro (iluminação — o antônimo é あかるい)", "せまい（狭い）= apertado / estreito (antônimo de ひろい) ✔"]
    },
    tags: ["せまい"]
  },
  {
    id: "cx-b-026", type: "context",
    q: "この かばんは とても （　）ですから、ひとりで もつ ことが できません。",
    options: ["おもい", "かるい", "ひくい", "やすい"], answer: 0,
    exp: {
      pt: "Esta mala é muito pesada, por isso não consigo carregá-la sozinho.",
      parts: [["この", "esta"], ["かばん", "bolsa / mala"], ["は", "partícula de tópico"], ["とても", "muito"], ["おもいですから", "porque é pesada (おもい + です + から)"], ["ひとりで", "sozinho (一人 + で)"], ["もつ ことが できません", "não consigo carregar (forma dicionário + ことが できない)"]],
      kanji: [
        { k: "一", read: "イチ (on) ／ ひと・ひと(つ) (kun)", mean: "um", ex: "一人（ひとり）= uma pessoa / sozinho" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "一人（ひとり）= uma pessoa" }
      ],
      why: "Se não é possível carregar (もつ ことが できません) a bolsa sozinho, é porque ela é muito pesada: おもい.",
      opts: ["おもい（重い）= pesado ✔", "かるい（軽い）= leve (o contrário)", "ひくい（低い）= baixo (altura)", "やすい（安い）= barato (preço)"]
    },
    tags: ["おもい"]
  },
  {
    id: "cx-b-027", type: "context",
    q: "らいしゅうは しごとが たくさん ありますから、とても （　）です。",
    options: ["すずしい", "いそがしい", "あかるい", "つめたい"], answer: 1,
    exp: {
      pt: "Na semana que vem tenho muito trabalho, por isso vou estar muito ocupado.",
      parts: [["らいしゅう", "semana que vem"], ["は", "partícula de tópico"], ["しごと", "trabalho"], ["が", "partícula de sujeito"], ["たくさん", "muito"], ["ありますから", "porque há / tenho"], ["とても", "muito"], ["いそがしい", "ocupado (adjetivo-い)"], ["です", "é / estou"]],
      kanji: [
        { k: "来", read: "ライ (on) ／ く(る) (kun)", mean: "vir; próximo", ex: "来週（らいしゅう）= semana que vem" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "先週（せんしゅう）= semana passada" }
      ],
      why: "Ter muito trabalho (しごとが たくさん あります) significa estar ocupado: いそがしい (adjetivo-い).",
      opts: ["すずしい（涼しい）= fresco (clima)", "いそがしい（忙しい）= ocupado ✔", "あかるい（明るい）= claro / luminoso", "つめたい（冷たい）= gelado / frio ao toque"]
    },
    tags: ["いそがしい"]
  },
  {
    id: "cx-b-028", type: "context",
    q: "あしたは やすみで （　）ですから、いっしょに えいがを みに いきませんか。",
    options: ["たいへん", "じょうぶ", "ひま", "ゆうめい"], answer: 2,
    exp: {
      pt: "Amanhã é folga e estou livre, então vamos ver um filme juntos?",
      parts: [["あした", "amanhã"], ["は", "partícula de tópico"], ["やすみで", "é folga e… (substantivo + で liga ideias)"], ["ひまですから", "porque estou livre / com tempo livre"], ["いっしょに", "juntos"], ["えいがを みに", "para ver um filme (みる → み + に)"], ["いきませんか", "vamos? (convite educado)"]],
      kanji: [
        { k: "休", read: "キュウ (on) ／ やす(む)・やす(み) (kun)", mean: "descansar; folga", ex: "休み（やすみ）= folga / férias" },
        { k: "見", read: "ケン (on) ／ み(る) (kun)", mean: "ver", ex: "見る（みる）= ver" }
      ],
      why: "Estar de folga (やすみ) e convidar alguém para ir ao cinema indica ter tempo livre: ひま (adjetivo-な, antônimo de いそがしい).",
      opts: ["たいへん（大変）= trabalhoso / difícil / terrível", "じょうぶ（丈夫）= resistente / saudável", "ひま（暇）= livre / desocupado (com tempo livre) ✔", "ゆうめい（有名）= famoso"]
    },
    tags: ["ひま"]
  },
  {
    id: "cx-b-029", type: "context",
    q: "この まちは くるまも ひとも すくないですから、とても （　）です。",
    options: ["にぎやか", "べんり", "ゆうめい", "しずか"], answer: 3,
    exp: {
      pt: "Esta cidade tem poucos carros e poucas pessoas, por isso é muito silenciosa.",
      parts: [["この", "esta"], ["まち", "cidade / bairro"], ["は", "partícula de tópico"], ["くるまも ひとも", "tanto carros quanto pessoas (Aも Bも)"], ["すくないですから", "porque há poucos (すくない + です + から)"], ["とても", "muito"], ["しずか", "silencioso / calmo (adjetivo-な)"], ["です", "é"]],
      kanji: [
        { k: "車", read: "シャ (on) ／ くるま (kun)", mean: "carro; veículo", ex: "電車（でんしゃ）= trem" },
        { k: "人", read: "ジン・ニン (on) ／ ひと (kun)", mean: "pessoa", ex: "外国人（がいこくじん）= estrangeiro" },
        { k: "少", read: "ショウ (on) ／ すく(ない)・すこ(し) (kun)", mean: "pouco", ex: "少し（すこし）= um pouco" }
      ],
      why: "Um lugar com poucos carros e poucas pessoas (くるまも ひとも すくない) é calmo e silencioso: しずか (adjetivo-な).",
      opts: ["にぎやか = movimentado / animado (o oposto de poucos carros e pessoas)", "べんり（便利）= conveniente / prático", "ゆうめい（有名）= famoso", "しずか（静か）= silencioso / calmo ✔"]
    },
    tags: ["しずか"]
  },
  {
    id: "cx-b-030", type: "context",
    q: "えきの まえは みせが たくさん あって、いつも （　）です。",
    options: ["にぎやか", "しずか", "ひま", "へた"], answer: 0,
    exp: {
      pt: "Na frente da estação há muitas lojas, e é sempre movimentado.",
      parts: [["えきの まえ", "frente da estação"], ["は", "partícula de tópico"], ["みせ", "loja"], ["が", "partícula de sujeito"], ["たくさん", "muitas"], ["あって", "havendo / há e… (forma て de ある)"], ["いつも", "sempre"], ["にぎやか", "movimentado / animado (adjetivo-な)"], ["です", "é"]],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= frente da estação" },
        { k: "前", read: "ゼン (on) ／ まえ (kun)", mean: "frente; antes", ex: "名前（なまえ）= nome" }
      ],
      why: "A frente da estação com muitas lojas (みせが たくさん あって) descreve um local animado e movimentado: にぎやか (antônimo de しずか).",
      opts: ["にぎやか = movimentado / animado ✔", "しずか（静か）= silencioso / calmo", "ひま（暇）= livre / desocupado", "へた（下手）= ruim em alguma habilidade"]
    },
    tags: ["にぎやか"]
  },
  {
    id: "cx-b-031", type: "context",
    q: "わたしの いえは えきから ちかいですから、とても （　）です。",
    options: ["じょうぶ", "ゆうめい", "べんり", "じょうず"], answer: 2,
    exp: {
      pt: "Minha casa é perto da estação, por isso é muito conveniente.",
      parts: [["わたしの いえ", "minha casa"], ["は", "partícula de tópico"], ["えきから", "da estação"], ["ちかいですから", "porque é perto (ちかい + です + から)"], ["とても", "muito"], ["べんり", "conveniente / prático (adjetivo-な)"], ["です", "é"]],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "東京駅（とうきょうえき）= Estação de Tóquio" }
      ],
      why: "Morar perto da estação (えきから ちかい) facilita o transporte no dia a dia, o que em japonês se descreve com べんり (conveniente/prático).",
      opts: ["じょうぶ（丈夫）= resistente / durável / saudável", "ゆうめい（有名）= famoso", "べんり（便利）= conveniente / prático ✔", "じょうず（上手）= habilidoso / bom em algo"]
    },
    tags: ["べんり"]
  },
  {
    id: "cx-b-032", type: "context",
    q: "この くつは ごねん はいて いますが、まだ きれいです。とても （　）ですね。",
    options: ["たいへん", "じょうぶ", "にぎやか", "じょうず"], answer: 1,
    exp: {
      pt: "Uso estes sapatos há cinco anos, mas ainda estão bonitos. São muito resistentes, né?",
      parts: [["この くつ", "estes sapatos"], ["は", "partícula de tópico"], ["ごねん", "cinco anos"], ["はいて いますが", "estou calçando/usando, mas… (はく + て いる + が)"], ["まだ", "ainda"], ["きれいです", "estão bonitos / em bom estado"], ["とても", "muito"], ["じょうぶですね", "são resistentes, né?"]],
      kanji: [
        { k: "五", read: "ゴ (on) ／ いつ・いつ(つ) (kun)", mean: "cinco", ex: "五日（いつか）= dia 5" },
        { k: "年", read: "ネン (on) ／ とし (kun)", mean: "ano", ex: "今年（ことし）= este ano" }
      ],
      why: "Um objeto que dura 5 anos de uso sem estragar é resistente/durável: じょうぶ (adjetivo-な; também usado para saúde forte).",
      opts: ["たいへん（大変）= difícil / trabalhoso / terrível", "じょうぶ（丈夫）= resistente / durável / forte ✔", "にぎやか = movimentado / animado", "じょうず（上手）= habilidoso (usado para pessoas em uma atividade)"]
    },
    tags: ["じょうぶ"]
  },
  {
    id: "cx-b-033", type: "context",
    q: "ともだちの やまださんは りょうりが （　）ですから、つくった ごはんは いつも おいしいです。",
    options: ["へた", "きらい", "いや", "じょうず"], answer: 3,
    exp: {
      pt: "Meu amigo Yamada é bom em cozinhar, por isso a comida que ele faz é sempre gostosa.",
      parts: [["ともだちの やまださん", "meu amigo Yamada"], ["は", "partícula de tópico"], ["りょうり", "culinária / cozinhar"], ["が", "partícula de objeto de じょうず"], ["じょうずですから", "porque é habilidoso / bom em"], ["つくった ごはん", "a comida que ele fez (forma た + substantivo)"], ["は", "partícula de tópico"], ["いつも", "sempre"], ["おいしいです", "é gostosa"]],
      kanji: [
        { k: "友", read: "ユウ (on) ／ とも (kun)", mean: "amigo", ex: "友達（ともだち）= amigo" },
        { k: "上", read: "ジョウ (on) ／ うえ・あ(がる) (kun)", mean: "cima; subir", ex: "上手（じょうず）= habilidoso (leitura especial)" },
        { k: "手", read: "シュ (on) ／ て (kun)", mean: "mão", ex: "下手（へた）= ruim em algo (leitura especial)" }
      ],
      why: "Se a comida que ele faz é sempre gostosa (いつも おいしい), ele tem habilidade para cozinhar: じょうず (上手 — leitura especial; antônimo de へた 下手).",
      opts: ["へた（下手）= ruim / sem jeito para algo (o contrário)", "きらい（嫌い）= detestar / não gostar", "いや = desagradável / não querer", "じょうず（上手）= habilidoso / bom em algo ✔"]
    },
    tags: ["じょうず"]
  },
  {
    id: "cx-b-034", type: "context",
    q: "すみません、わかりませんでした。もう いちど （　） はなして ください。",
    options: ["ゆっくり", "すぐ", "もう", "まだ"], answer: 0,
    exp: {
      pt: "Desculpe, não entendi. Por favor, fale devagar mais uma vez.",
      parts: [["すみません", "com licença / desculpe"], ["わかりませんでした", "não entendi (passado negativo de わかる)"], ["もう いちど", "mais uma vez"], ["ゆっくり", "devagar / com calma (advérbio)"], ["はなして ください", "fale, por favor (はなす)"]],
      kanji: [
        { k: "一", read: "イチ (on) ／ ひと (kun)", mean: "um", ex: "一度（いちど）= uma vez" },
        { k: "話", read: "ワ (on) ／ はな(す) (kun)", mean: "falar", ex: "話す（はなす）= falar" }
      ],
      why: "Quando alguém não entende o que foi dito, pede para a pessoa repetir mais devagar: ゆっくり はなして ください.",
      opts: ["ゆっくり = devagar / com calma ✔", "すぐ = imediatamente / logo", "もう = já / mais (já aparece em もう いちど)", "まだ = ainda"]
    },
    tags: ["ゆっくり"]
  },
  {
    id: "cx-b-035", type: "context",
    q: "もう じかんが ありませんから、（　） でかけましょう。",
    options: ["ゆっくり", "ときどき", "すぐ", "だんだん"], answer: 2,
    exp: {
      pt: "Já não temos mais tempo, então vamos sair imediatamente.",
      parts: [["もう", "já"], ["じかん", "tempo / hora"], ["が", "partícula de sujeito"], ["ありませんから", "porque não há (negativo de ある + から)"], ["すぐ", "imediatamente / logo (advérbio)"], ["でかけましょう", "vamos sair (forma ましょう de でかける)"]],
      kanji: [
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "tempo; hora", ex: "時間（じかん）= tempo" },
        { k: "間", read: "カン・ケン (on) ／ あいだ・ま (kun)", mean: "intervalo; entre", ex: "一時間（いちじかん）= uma hora" },
        { k: "出", read: "シュツ (on) ／ で(る) (kun)", mean: "sair", ex: "出かける（でかける）= sair de casa" }
      ],
      why: "Sem tempo sobrando (もう じかんが ありません), é preciso sair na hora, sem demora: すぐ (imediatamente / logo).",
      opts: ["ゆっくり = devagar / com calma (contraria a falta de tempo)", "ときどき（時々）= às vezes (não combina com ましょう neste contexto)", "すぐ = imediatamente / logo ✔", "だんだん = gradualmente / aos poucos"]
    },
    tags: ["すぐ"]
  },
  {
    id: "cx-b-036", type: "context",
    q: "A「ひるごはんを たべましたか。」\nB「いいえ、（　） たべて いません。」",
    options: ["もう", "まだ", "いつも", "よく"], answer: 1,
    exp: {
      pt: "A: Você já almoçou?\nB: Não, ainda não comi.",
      parts: [["ひるごはん", "almoço"], ["を", "partícula de objeto direto"], ["たべましたか", "comeu? (passado de たべる + か)"], ["いいえ", "não"], ["まだ", "ainda (com negativo = ainda não)"], ["たべて いません", "não comi (ainda) (forma て いません)"]],
      kanji: [
        { k: "食", read: "ショク (on) ／ た(べる) (kun)", mean: "comer", ex: "食べる（たべる）= comer" }
      ],
      why: "Na estrutura clássica do N5, para responder negativamente que uma ação ainda não foi concluída, usa-se 「まだ 〜て いません」 (ainda não fiz).",
      opts: ["もう = já (usado na afirmativa: はい、もう たべました)", "まだ = ainda (com forma negativa 〜て いません = ainda não) ✔", "いつも = sempre (não combina com いいえ 〜て いません)", "よく = frequentemente / bem (usado em afirmativas)"]
    },
    tags: ["まだ"]
  },
  {
    id: "cx-b-037", type: "context",
    q: "A「しゅくだいは おわりましたか。」\nB「はい、（　） おわりました。」",
    options: ["まだ", "あまり", "ぜんぜん", "もう"], answer: 3,
    exp: {
      pt: "A: A lição de casa terminou?\nB: Sim, já terminou.",
      parts: [["しゅくだい", "lição de casa"], ["は", "partícula de tópico"], ["おわりましたか", "terminou? (passado de おわる + か)"], ["はい", "sim"], ["もう", "já (advérbio)"], ["おわりました", "terminou"]],
      why: "Com verbo no passado afirmativo (おわりました), o advérbio もう significa 'já' — confirmando que a ação foi concluída.",
      opts: ["まだ = ainda (usado com negativo まだ おわって いません)", "あまり = não muito (exige verbo no negativo)", "ぜんぜん = nada / de jeito nenhum (exige verbo no negativo)", "もう = já (com passado afirmativo: もう おわりました) ✔"]
    },
    tags: ["もう"]
  },
  {
    id: "cx-b-038", type: "context",
    q: "この もんだいは むずかしいですから、（　） わかりません。",
    options: ["ぜんぜん", "とても", "たくさん", "すぐ"], answer: 0,
    exp: {
      pt: "Como esta questão é difícil, não entendo nada.",
      parts: [["この もんだい", "esta questão / este problema"], ["は", "partícula de tópico"], ["むずかしいですから", "porque é difícil"], ["ぜんぜん", "nada / de jeito nenhum (com negativo)"], ["わかりません", "não entendo (negativo de わかる)"]],
      kanji: [
        { k: "分", read: "ブン・フン・プン (on) ／ わ(かる) (kun)", mean: "entender; minuto; dividir", ex: "半分（はんぶん）= metade" }
      ],
      why: "ぜんぜん é usado com verbos ou adjetivos na forma negativa para indicar negação total: ぜんぜん わかりません (não entendo absolutamente nada).",
      opts: ["ぜんぜん（全然）= nada / de jeito nenhum (usado com negativo) ✔", "とても = muito (usado em frases afirmativas)", "たくさん = muito / muitos (quantidade; não modifica わかる)", "すぐ = imediatamente / logo"]
    },
    tags: ["ぜんぜん"]
  },
  {
    id: "cx-b-039", type: "context",
    q: "わたしは コーヒーが すきではありませんから、（　） のみません。",
    options: ["とても", "よく", "あまり", "いつも"], answer: 2,
    exp: {
      pt: "Como eu não gosto de café, não bebo muito.",
      parts: [["わたし", "eu"], ["は", "partícula de tópico"], ["コーヒー", "café"], ["が", "partícula de objeto de すき"], ["すきではありませんから", "porque não gosto (negativo de すき + から)"], ["あまり", "não muito (com negativo)"], ["のみません", "não bebo (negativo de のむ)"]],
      kanji: [
        { k: "飲", read: "イン (on) ／ の(む) (kun)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "O advérbio あまり acompanha a forma negativa para indicar baixa frequência ou intensidade ('não muito / raramente'): あまり のみません.",
      opts: ["とても = muito (usado em frases afirmativas)", "よく = frequentemente (usado em frases afirmativas)", "あまり = não muito / quase não (usado com negativo) ✔", "いつも = sempre (não combina com verbo negativo neste uso)"]
    },
    tags: ["あまり"]
  },
  {
    id: "cx-b-040", type: "context",
    q: "わたしは まいあさ パンを たべます。でも、にちようびの あさは （　） ごはんを たべます。",
    options: ["ぜんぜん", "ときどき", "あまり", "もう"], answer: 1,
    exp: {
      pt: "Eu como pão todas as manhãs. Mas nas manhãs de domingo, às vezes como arroz.",
      parts: [["まいあさ", "todas as manhãs"], ["パン", "pão"], ["を たべます", "como"], ["でも", "mas / porém"], ["にちようびの あさは", "nas manhãs de domingo"], ["ときどき", "às vezes (advérbio de frequência)"], ["ごはんを たべます", "como arroz / refeição japonesa"]],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "時", read: "ジ (on) ／ とき (kun)", mean: "tempo; vez", ex: "時々（ときどき）= às vezes" },
        { k: "日", read: "ニチ・ジツ (on) ／ ひ・か (kun)", mean: "dia; sol", ex: "日曜日（にちようび）= domingo" }
      ],
      why: "A frase está na afirmativa habitual (たべます) contrastando a rotina com uma exceção ocasional nos domingos: ときどき (às vezes). ぜんぜん e あまり exigiriam verbo negativo.",
      opts: ["ぜんぜん（全然）= nada / nunca (exige forma negativa)", "ときどき（時々）= às vezes ✔", "あまり = não muito (exige forma negativa)", "もう = já (não faz sentido com ação habitual no presente)"]
    },
    tags: ["ときどき"]
  },
  {
    id: "cx-b-041", type: "context",
    q: "はるです。これから （　） あたたかく なります。",
    options: ["だんだん", "まっすぐ", "はじめて", "たくさん"], answer: 0,
    exp: {
      pt: "É primavera. De agora em diante vai ficar quente aos poucos.",
      parts: [["はるです", "é primavera"], ["これから", "de agora em diante"], ["だんだん", "gradualmente / aos poucos (advérbio)"], ["あたたかく なります", "vai ficar quente / ameno (あたたかい → あたたかく + なる)"]],
      kanji: [
        { k: "春", read: "シュン (on) ／ はる (kun)", mean: "primavera", ex: "春（はる）= primavera" }
      ],
      why: "Com verbos de mudança como 〜く なります (tornar-se), だんだん expressa uma mudança progressiva ao longo do tempo ('aos poucos / gradualmente').",
      opts: ["だんだん = gradualmente / aos poucos ✔", "まっすぐ = reto / em frente (direção espacial)", "はじめて（初めて）= pela primeira vez", "たくさん = muito / muitos (quantidade)"]
    },
    tags: ["だんだん"]
  },
  {
    id: "cx-b-042", type: "context",
    q: "この みちを （　） いって ください。ひだりに ゆうびんきょくが あります。",
    options: ["だんだん", "いちばん", "また", "まっすぐ"], answer: 3,
    exp: {
      pt: "Siga reto por esta rua, por favor. À esquerda há um correio.",
      parts: [["この みち", "esta rua / este caminho"], ["を", "partícula de trajeto"], ["まっすぐ", "reto / direto em frente (advérbio)"], ["いって ください", "vá / siga, por favor (いく)"], ["ひだりに", "à esquerda"], ["ゆうびんきょくが あります", "há um correio"]],
      kanji: [
        { k: "道", read: "ドウ (on) ／ みち (kun)", mean: "caminho; rua", ex: "道（みち）= rua / caminho" },
        { k: "左", read: "サ (on) ／ ひだり (kun)", mean: "esquerda", ex: "左（ひだり）= esquerda" },
        { k: "行", read: "コウ・ギョウ (on) ／ い(く) (kun)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "Ao dar direções, a expressão fixa para 'seguir em frente / ir reto' é まっすぐ いく (まっすぐ いって ください).",
      opts: ["だんだん = aos poucos / gradualmente", "いちばん（一番）= o mais / número um", "また = novamente / outra vez", "まっすぐ = reto / em frente ✔"]
    },
    tags: ["まっすぐ"]
  },
  {
    id: "cx-b-043", type: "context",
    q: "くだものの なかで、りんごが （　） すきです。",
    options: ["もっと", "いちばん", "ちょっと", "まだ"], answer: 1,
    exp: {
      pt: "Entre as frutas, maçã é a que eu mais gosto.",
      parts: [["くだもの", "frutas"], ["の なかで", "entre / dentro do grupo de (superlativo)"], ["りんご", "maçã"], ["が", "partícula de sujeito/objeto de すき"], ["いちばん", "o mais / número um (superlativo)"], ["すきです", "gosto"]],
      kanji: [
        { k: "中", read: "チュウ (on) ／ なか (kun)", mean: "dentro; meio", ex: "中国（ちゅうごく）= China" },
        { k: "一", read: "イチ (on) ／ ひと (kun)", mean: "um", ex: "一番（いちばん）= o mais / número um" }
      ],
      why: "A estrutura de superlativo no JLPT N5 é 「Grupo の なかで、X が いちばん 〜」 (entre [grupo], X é o mais…). いちばん marca o primeiro lugar.",
      opts: ["もっと = mais (comparativo de aumento, não superlativo com 〜の なかで)", "いちばん（一番）= o mais (forma o superlativo com 〜の なかで) ✔", "ちょっと = um pouco", "まだ = ainda"]
    },
    tags: ["いちばん"]
  },
  {
    id: "cx-b-044", type: "context",
    q: "きのう （　） すしを たべました。いままで たべた ことが ありませんでした。",
    options: ["はじめて", "いつも", "よく", "また"], answer: 0,
    exp: {
      pt: "Ontem comi sushi pela primeira vez. Até então eu nunca tinha comido.",
      parts: [["きのう", "ontem"], ["はじめて", "pela primeira vez (advérbio)"], ["すし", "sushi"], ["を", "partícula de objeto direto"], ["たべました", "comi"], ["いままで", "até agora / até então"], ["たべた ことが ありませんでした", "nunca tinha comido (forma た + ことが ある no negativo passado)"]],
      kanji: [
        { k: "今", read: "コン・キン (on) ／ いま (kun)", mean: "agora", ex: "今（いま）= agora" },
        { k: "食", read: "ショク (on) ／ た(べる) (kun)", mean: "comer", ex: "食堂（しょくどう）= refeitório" }
      ],
      why: "A segunda frase explica que até então a pessoa nunca tinha comido sushi (いままで たべた ことが ありませんでした), confirmando que ontem foi a primeira vez: はじめて.",
      opts: ["はじめて（初めて）= pela primeira vez ✔", "いつも = sempre (contraria nunca ter comido antes)", "よく = frequentemente (contraria nunca ter comido antes)", "また = novamente / de novo (só faria sentido se já tivesse comido antes)"]
    },
    tags: ["はじめて"]
  },
  {
    id: "cx-b-045", type: "context",
    q: "テレビの おとが ちいさいですから、（　） おおきく して ください。",
    options: ["いちばん", "あまり", "ぜんぜん", "もっと"], answer: 3,
    exp: {
      pt: "Como o som da TV está baixo, aumente mais, por favor.",
      parts: [["テレビの おと", "o som da TV"], ["が", "partícula de sujeito"], ["ちいさいですから", "porque está baixo / pequeno"], ["もっと", "mais (advérbio de grau)"], ["おおきく して", "tornando maior / aumentando (おおきい → おおきく + する)"], ["ください", "por favor"]],
      kanji: [
        { k: "小", read: "ショウ (on) ／ ちい(さい)・こ (kun)", mean: "pequeno", ex: "小さい（ちいさい）= pequeno / baixo (som)" },
        { k: "大", read: "ダイ・タイ (on) ／ おお(きい) (kun)", mean: "grande", ex: "大きい（おおきい）= grande / alto (som)" }
      ],
      why: "Para pedir que algo seja intensificado além do nível atual ('mais alto', 'mais devagar', 'mais rápido'), usa-se o advérbio もっと antes do adjetivo ou advérbio.",
      opts: ["いちばん（一番）= o mais (superlativo, não usado para pedir 'um pouco mais')", "あまり = não muito (exige forma negativa)", "ぜんぜん（全然）= nada (exige forma negativa)", "もっと = mais (intensifica o grau: もっと おおきく) ✔"]
    },
    tags: ["もっと"]
  }
);

window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "gr-b-001",
    type: "grammar",
    q: "すみません、ここで すこし （　） ください。",
    options: ["まち", "まつ", "まって", "まった"],
    answer: 2,
    exp: {
      pt: "Com licença, espere um pouco aqui, por favor.",
      parts: [
        ["すみません", "com licença / desculpe"],
        ["ここ", "aqui"],
        ["で", "partícula de local da ação"],
        ["すこし", "um pouco"],
        ["まって ください", "espere, por favor (forma て de まつ + ください)"]
      ],
      kanji: [],
      why: "Para fazer um pedido educado ('por favor, faça…'), usa-se a forma て do verbo + ください. O verbo まつ (esperar) é um verbo do grupo 1 (godan) terminado em つ; verbos terminados em う・つ・る trocam a terminação por って na forma て: まつ → まって.",
      opts: [
        "まち — raiz da forma ます (まちます); não se combina com ください",
        "まつ — forma de dicionário; não forma pedido com ください",
        "まって — forma て de まつ + ください = 'espere, por favor' ✔",
        "まった — forma た (passado informal); incorreta antes de ください"
      ]
    },
    tags: ["て-form", "てください"]
  },
  {
    id: "gr-b-002",
    type: "grammar",
    q: "いもうとは {今|いま} てがみを （　） います。",
    options: ["{書|か}いて", "{書|か}って", "{書|か}んで", "{書|か}して"],
    answer: 0,
    exp: {
      pt: "Minha irmã mais nova está escrevendo uma carta agora.",
      parts: [
        ["いもうと", "irmã mais nova"],
        ["は", "partícula de tópico"],
        ["今（いま）", "agora"],
        ["てがみ", "carta"],
        ["を", "partícula de objeto direto"],
        ["書いて（かいて） います", "está escrevendo (forma て + います = ação em andamento)"]
      ],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今日（きょう）= hoje" },
        { k: "書", read: "か(く) (kun) ／ ショ (on)", mean: "escrever", ex: "辞書（じしょ）= dicionário" }
      ],
      why: "O padrão 「verbo na forma て + います」 com 今 (agora) expressa uma ação em andamento. O verbo 書く (かく, escrever) é do grupo 1 (godan) terminado em く; verbos em く trocam く por いて na forma て (exceto 行く → 行って): 書く → 書いて.",
      opts: [
        "書いて（かいて）— forma て correta de 書く (く → いて) ✔",
        "書って — terminação って é para verbos em う・つ・る (e 行く), não em く",
        "書んで — terminação んで é para verbos em ぬ・ぶ・む, não em く",
        "書して — terminação して é para verbos em す, não em く"
      ]
    },
    tags: ["て-form", "ています"]
  },
  {
    id: "gr-b-003",
    type: "grammar",
    q: "やまださんは {駅|えき}の ちかくに （　） います。",
    options: ["すみて", "すんで", "すって", "すいで"],
    answer: 1,
    exp: {
      pt: "O Sr./Sra. Yamada mora perto da estação.",
      parts: [
        ["やまださん", "Sr./Sra. Yamada"],
        ["は", "partícula de tópico"],
        ["駅（えき）", "estação (de trem)"],
        ["の ちかく", "perto de / nas proximidades de"],
        ["に", "partícula de lugar (com すむ)"],
        ["すんで います", "mora / está morando (estado resultante)"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅前（えきまえ）= em frente à estação" }
      ],
      why: "Para expressar onde alguém mora (estado contínuo), usa-se 「すんで います」 (forma て de すむ + います). O verbo すむ (morar) é do grupo 1 (godan) terminado em む; verbos terminados em ぬ・ぶ・む trocam a terminação por んで na forma て: すむ → すんで.",
      opts: [
        "すみて — erro comum ao tentar juntar a raiz ます (すみ) com て",
        "すんで — forma て correta de すむ (む → んで) ✔",
        "すって — terminação って é para う・つ・る, não para む",
        "すいで — terminação いで é para verbos em ぐ, não para む"
      ]
    },
    tags: ["て-form", "ています"]
  },
  {
    id: "gr-b-004",
    type: "grammar",
    q: "いつも {手|て}を （　）から、ばんごはんを {食|た}べます。",
    options: ["あらう", "あらい", "あらった", "あらって"],
    answer: 3,
    exp: {
      pt: "Eu sempre janto depois de lavar as mãos.",
      parts: [
        ["いつも", "sempre"],
        ["手（て）", "mão(s)"],
        ["を", "partícula de objeto direto"],
        ["あらってから", "depois de lavar (forma て + から)"],
        ["ばんごはん", "jantar"],
        ["を", "partícula de objeto direto"],
        ["食べます（たべます）", "como / janto"]
      ],
      kanji: [
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "上手（じょうず）= habilidoso" },
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer / refeição", ex: "食べ物（たべもの）= comida" }
      ],
      why: "A estrutura 「verbo na forma て + から」 indica sequência ('depois de fazer A, faz B'). O verbo あらう (lavar) é do grupo 1 terminado em う, por isso sua forma て é あらって (う → って). Atenção: com forma simples + から o sentido muda para 'porque'.",
      opts: [
        "あらう — forma de dicionário; com から significaria 'porque lavo', sem sentido com いつも",
        "あらい — raiz da forma ます; não se liga diretamente a から",
        "あらった — forma た; com から indicaria causa ('porque lavei'), incompatível com o hábito いつも",
        "あらって — forma て de あらう + から = 'depois de lavar' ✔"
      ]
    },
    tags: ["て-form", "てから"]
  },
  {
    id: "gr-b-005",
    type: "grammar",
    q: "A「この えんぴつを （　） いいですか。」\nB「ええ、どうぞ。」",
    options: ["つかっては", "つかうても", "つかっても", "つかった"],
    answer: 2,
    exp: {
      pt: "A: Posso usar este lápis?\nB: Sim, fique à vontade.",
      parts: [
        ["この", "este"],
        ["えんぴつ", "lápis"],
        ["を", "partícula de objeto direto"],
        ["つかっても いいですか", "posso usar? (permissão: forma て + も いいですか)"],
        ["ええ", "sim (polido e natural)"],
        ["どうぞ", "por favor / fique à vontade"]
      ],
      kanji: [],
      why: "Para pedir permissão ('posso fazer…?'), usa-se 「forma て + も いいですか」. O verbo つかう (usar) é do grupo 1 terminado em う, então sua forma て é つかって, formando つかっても いいですか.",
      opts: [
        "つかっては — usa-se com いけません para proibição, não com いいですか",
        "つかうても — conjugação incorreta (não se põe ても na forma de dicionário)",
        "つかっても — forma て de つかう + も いいですか = 'posso usar?' ✔",
        "つかった — forma passada informal; não combina com いいですか"
      ]
    },
    tags: ["て-form", "てもいいですか"]
  },
  {
    id: "gr-b-006",
    type: "grammar",
    q: "としょかんの {中|なか}で ものを （　） いけません。",
    options: ["{食|た}べても", "{食|た}べては", "{食|た}べないで", "{食|た}べた"],
    answer: 1,
    exp: {
      pt: "Não é permitido comer dentro da biblioteca.",
      parts: [
        ["としょかん", "biblioteca"],
        ["の 中（なか）", "dentro de"],
        ["で", "partícula de local da ação"],
        ["もの", "coisas / comida"],
        ["を", "partícula de objeto direto"],
        ["食べては（たべては） いけません", "não pode comer (proibição: forma て + は いけません)"]
      ],
      kanji: [
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro / meio", ex: "一日中（いちにちじゅう）= o dia todo" },
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食堂（しょくどう）= refeitório" }
      ],
      why: "Para expressar proibição ('não pode fazer… / é proibido…'), usa-se 「forma て + は いけません」. Com 食べる (grupo 2 / ichidan), retira-se る e adiciona-se ては → 食べては いけません.",
      opts: [
        "食べても — forma ても combina com いいです (permissão), não com いけません",
        "食べては — forma ては + いけません = 'não pode comer' ✔",
        "食べないで — usa-se com ください ('por favor, não coma'), não com いけません",
        "食べた — forma た (passado); não se conecta a いけません"
      ]
    },
    tags: ["て-form", "てはいけません"]
  },
  {
    id: "gr-b-007",
    type: "grammar",
    q: "この {川|かわ}は あぶないですから、ここで （　） いけません。",
    options: ["およいては", "およっては", "およんでは", "およいでは"],
    answer: 3,
    exp: {
      pt: "Como este rio é perigoso, não pode nadar aqui.",
      parts: [
        ["この 川（かわ）", "este rio"],
        ["は", "partícula de tópico"],
        ["あぶないですから", "porque é perigoso"],
        ["ここ", "aqui"],
        ["で", "partícula de local da ação"],
        ["およいでは いけません", "não pode nadar (proibição)"]
      ],
      kanji: [
        { k: "川", read: "かわ (kun) ／ セン (on)", mean: "rio", ex: "山川（やまかわ）= montanhas e rios" }
      ],
      why: "O verbo およぐ (nadar) é do grupo 1 terminado em ぐ. Verbos em ぐ trocam ぐ por いで (com dakuten!) na forma て: およぐ → およいで. Juntando com は いけません (proibição), fica およいでは いけません.",
      opts: [
        "およいては — faltou a sonorização (dakuten); いて é para verbos em く, não ぐ",
        "およっては — terminação って é para verbos em う・つ・る",
        "およんでは — terminação んで é para verbos em ぬ・ぶ・む",
        "およいでは — forma て correta de およぐ (ぐ → いで) + は いけません ✔"
      ]
    },
    tags: ["て-form", "てはいけません"]
  },
  {
    id: "gr-b-008",
    type: "grammar",
    q: "きのう デパートへ （　）、くつと かばんを {買|か}いました。",
    options: ["{行|い}って", "{行|い}いて", "{行|い}んで", "{行|い}して"],
    answer: 0,
    exp: {
      pt: "Ontem fui à loja de departamentos e comprei sapatos e uma bolsa.",
      parts: [
        ["きのう", "ontem"],
        ["デパート", "loja de departamentos"],
        ["へ", "partícula de direção"],
        ["行って（いって）", "fui e… (forma て ligando ações em sequência)"],
        ["くつ と かばん", "sapatos e bolsa"],
        ["を", "partícula de objeto direto"],
        ["買いました（かいました）", "comprei"]
      ],
      kanji: [
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "銀行（ぎんこう）= banco" },
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "A forma て liga duas ações em ordem cronológica ('fui… e comprei'). Atenção à exceção mais famosa do N5: embora 行く termine em く, sua forma て NÃO é 行いて, e sim 行って (いって).",
      opts: [
        "行って（いって）— forma て irregular correta de 行く ✔",
        "行いて — pegadinha clássica; 行く é exceção à regra く → いて",
        "行んで — terminação んで é para verbos em ぬ・ぶ・む",
        "行して — terminação して é para verbos em す"
      ]
    },
    tags: ["て-form", "sequencia"]
  },
  {
    id: "gr-b-009",
    type: "grammar",
    q: "あしたは {雨|あめ}ですから、かさを （　） ください。",
    options: ["わすれるないで", "わすれないで", "わすれなくて", "わすれらないで"],
    answer: 1,
    exp: {
      pt: "Como amanhã vai chover, por favor, não esqueça o guarda-chuva.",
      parts: [
        ["あした", "amanhã"],
        ["は", "partícula de tópico"],
        ["雨（あめ）ですから", "porque é/será chuva"],
        ["かさ", "guarda-chuva"],
        ["を", "partícula de objeto direto"],
        ["わすれないで ください", "por favor, não esqueça (forma ない + で ください)"]
      ],
      kanji: [
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "大雨（おおあめ）= chuva forte" }
      ],
      why: "Para pedir que alguém NÃO faça algo, usa-se 「forma ない + で ください」. O verbo わすれる (esquecer) é do grupo 2 (ichidan): retira-se る e acrescenta-se ない → わすれない → わすれないで ください.",
      opts: [
        "わすれるないで — manteve o る antes de ない (erro em verbo ichidan)",
        "わすれないで — forma ない correta de わすれる + で ください ✔",
        "わすれなくて — なくて indica causa ('por não esquecer'), não pedido negativo",
        "わすれらないで — conjugou como se fosse verbo do grupo 1 (godan)"
      ]
    },
    tags: ["ないでください", "ない-form"]
  },
  {
    id: "gr-b-010",
    type: "grammar",
    q: "ここは びょういんですから、たばこを （　） ください。",
    options: ["すいないで", "すらないで", "すってないで", "すわないで"],
    answer: 3,
    exp: {
      pt: "Como aqui é um hospital, por favor, não fume.",
      parts: [
        ["ここ", "aqui"],
        ["は", "partícula de tópico"],
        ["びょういんですから", "porque é um hospital"],
        ["たばこ", "cigarro"],
        ["を", "partícula de objeto direto"],
        ["すわないで ください", "por favor, não fume (すう = fumar/sugar)"]
      ],
      kanji: [],
      why: "O verbo すう (fumar) é do grupo 1 (godan) terminado em う. Na forma ない, verbos terminados em う trocam う por わ (e NÃO あ!) antes de ない: すう → すわない → すわないで ください.",
      opts: [
        "すいないで — usou a raiz ます (すい) em vez da raiz ない (すわ)",
        "すらないで — conjugação incorreta (usou ら em vez de わ para verbo terminado em う)",
        "すってないで — misturou forma て com ないで (não existe)",
        "すわないで — forma ない correta de すう (う → わない) + で ください ✔"
      ]
    },
    tags: ["ないでください", "ない-form"]
  },
  {
    id: "gr-b-011",
    type: "grammar",
    q: "ここは あぶないですから、こちらへ （　） ください。",
    options: ["こないで", "きないで", "くないで", "くらないで"],
    answer: 0,
    exp: {
      pt: "Como aqui é perigoso, por favor, não venha para cá.",
      parts: [
        ["ここ", "aqui"],
        ["は", "partícula de tópico"],
        ["あぶないですから", "porque é perigoso"],
        ["こちら", "para cá / este lado"],
        ["へ", "partícula de direção"],
        ["こないで ください", "por favor, não venha (forma ない de くる + で ください)"]
      ],
      kanji: [],
      why: "O verbo くる (来, vir) é irregular (grupo 3). Sua leitura muda na conjugação: きます (forma ます), くる (dicionário), こない (forma ない). Portanto, o pedido negativo é こないで ください.",
      opts: [
        "こないで — forma ない irregular correta de くる + で ください ✔",
        "きないで — erro comum usando a leitura き da forma ます (きます); além disso, きないで significa 'não vista' (de きる)",
        "くないで — leitura incorreta da raiz de くる na forma ない",
        "くらないで — conjugou くる erroneamente como verbo do grupo 1"
      ]
    },
    tags: ["ないでください", "ない-form", "irregular"]
  },
  {
    id: "gr-b-012",
    type: "grammar",
    q: "のどが かわきましたから、つめたい {水|みず}を （　）です。",
    options: ["{飲|の}むたい", "{飲|の}んでたい", "{飲|の}みたい", "{飲|の}んだたい"],
    answer: 2,
    exp: {
      pt: "Como estou com sede, quero beber água gelada.",
      parts: [
        ["のどが かわきましたから", "porque fiquei com sede (expressão fixa)"],
        ["つめたい", "gelada / fria (ao toque)"],
        ["水（みず）", "água"],
        ["を", "partícula de objeto direto"],
        ["飲みたい（のみたい）です", "quero beber (raiz ます + たいです)"]
      ],
      kanji: [
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água", ex: "水曜日（すいようび）= quarta-feira" },
        { k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" }
      ],
      why: "Para expressar desejo de fazer uma ação ('quero fazer…'), junta-se たい à raiz da forma ます (tirando ます). De 飲みます → 飲み + たいです = 飲みたいです.",
      opts: [
        "飲むたい — juntou たい à forma de dicionário (incorreto)",
        "飲んでたい — juntou たい à forma て (incorreto)",
        "飲みたい — raiz da forma ます (飲み) + たい = 'quero beber' ✔",
        "飲んだたい — juntou たい à forma passada た (incorreto)"
      ]
    },
    tags: ["たい"]
  },
  {
    id: "gr-b-013",
    type: "grammar",
    q: "きのう その {本|ほん}を {買|か}い（　）が、みせは やすみでした。",
    options: ["たいでした", "たかったです", "たいかったです", "たかったでした"],
    answer: 1,
    exp: {
      pt: "Ontem eu queria comprar aquele livro, mas a loja estava fechada.",
      parts: [
        ["きのう", "ontem"],
        ["その 本（ほん）", "aquele livro"],
        ["を", "partícula de objeto direto"],
        ["買いたかったです（かいたかったです）", "queria comprar (passado de 買いたい)"],
        ["が", "mas / porém"],
        ["みせ", "loja"],
        ["は", "partícula de tópico"],
        ["やすみでした", "estava fechada / de folga"]
      ],
      kanji: [
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro / origem", ex: "日本（にほん）= Japão" },
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "A terminação 〜たい conjuga exatamente como um adjetivo-い! No passado afirmativo, troca-se o い final por かったです: 買いたい → 買いたかったです ('queria comprar').",
      opts: [
        "たいでした — erro típico; adjetivos-い não formam passado com でした",
        "たかったです — passado correto de 〜たい (い → かったです) ✔",
        "たいかったです — manteve o い antes de かったです (incorreto)",
        "たかったでした — passado duplicado (かったです, nunca かったでした)"
      ]
    },
    tags: ["たい", "passado"]
  },
  {
    id: "gr-b-014",
    type: "grammar",
    q: "きょうは つかれましたから、どこへも （　）です。",
    options: ["でかけるたくない", "でかけてたくない", "でかけないたい", "でかけたくない"],
    answer: 3,
    exp: {
      pt: "Como hoje estou cansado(a), não quero sair para lugar nenhum.",
      parts: [
        ["きょう", "hoje"],
        ["は", "partícula de tópico"],
        ["つかれましたから", "porque me cansei / estou cansado(a)"],
        ["どこへも", "para lugar nenhum (com verbo negativo)"],
        ["でかけたくないです", "não quero sair (negativa de でかけたい)"]
      ],
      kanji: [],
      why: "Como 〜たい se comporta como um adjetivo-い, sua forma negativa troca い por くない: でかけます → でかけたい → でかけたくないです ('não quero sair'). Além disso, どこへも exige verbo negativo.",
      opts: [
        "でかけるたくない — manteve る antes de たくない (deve usar a raiz ます: でかけ)",
        "でかけてたくない — usou forma て em vez da raiz ます",
        "でかけないたい — ordem e conjugação impossíveis (nega-se o たい, não o verbo)",
        "でかけたくない — raiz ます (でかけ) + たくない (negativa de たい) ✔"
      ]
    },
    tags: ["たい", "negativo"]
  },
  {
    id: "gr-b-015",
    type: "grammar",
    q: "A「あした いっしょに えいがを （　）。」\nB「すみません、あしたは ちょっと いそがしいです。」",
    options: ["{見|み}ませんか", "{見|み}ましたか", "{見|み}ていますか", "{見|み}ませんでしたか"],
    answer: 0,
    exp: {
      pt: "A: Vamos assistir a um filme juntos amanhã?\nB: Desculpe, amanhã estou um pouco ocupado(a).",
      parts: [
        ["あした", "amanhã"],
        ["いっしょに", "juntos"],
        ["えいが", "filme"],
        ["を", "partícula de objeto direto"],
        ["見ませんか（みませんか）", "não quer ver? / vamos ver? (convite educado)"],
        ["すみません", "desculpe"],
        ["ちょっと", "um pouco (usado para recusar educadamente)"],
        ["いそがしいです", "estou ocupado(a)"]
      ],
      kanji: [
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver / assistir", ex: "見せる（みせる）= mostrar" }
      ],
      why: "A forma 「〜ませんか」 é usada para fazer convites educados ('Você não gostaria de…? / Vamos…?'), deixando espaço para a outra pessoa aceitar ou recusar gentilmente (como B faz com すみません、ちょっと…).",
      opts: [
        "見ませんか — convite educado adequado para あした いっしょに ✔",
        "見ましたか — passado ('você assistiu?'); incompatível com あした (amanhã)",
        "見ていますか — presente contínuo ('está assistindo?'); incompatível com あした",
        "見ませんでしたか — passado negativo ('não assistiu?'); incompatível com あした"
      ]
    },
    tags: ["ませんか", "convite"]
  },
  {
    id: "gr-b-016",
    type: "grammar",
    q: "A「にもつが おおいですね。{私|わたし}が （　）。」\nB「ありがとうございます。おねがいします。」",
    options: ["もちませんか", "もちましたか", "もちましょうか", "もっていますか"],
    answer: 2,
    exp: {
      pt: "A: Você está com muita bagagem, né. Quer que eu carregue?\nB: Muito obrigado(a). Por favor.",
      parts: [
        ["にもつ", "bagagem / volumes"],
        ["が", "partícula de sujeito"],
        ["おおいですね", "há muitos, né"],
        ["私（わたし）", "eu"],
        ["が", "partícula de sujeito (enfatizando 'eu')"],
        ["もちましょうか", "quer que eu carregue? / posso carregar? (oferecimento de ajuda)"],
        ["ありがとうございます", "muito obrigado(a)"],
        ["おねがいします", "por favor (aceitando a ajuda)"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私たち（わたしたち）= nós" }
      ],
      why: "A forma 「〜ましょうか」 com sujeito 私が é usada para oferecer ajuda ('Quer que eu faça…? / Deixe que eu…'). A resposta de B ('Obrigado, por favor') confirma que A ofereceu ajuda.",
      opts: [
        "もちませんか — serve para convidar outra pessoa, nunca para oferecer ajuda com 私が",
        "もちましたか — passado ('eu carreguei?'); sem sentido nesse diálogo",
        "もちましょうか — 'quer que eu carregue?' (oferecimento de ajuda) ✔",
        "もっていますか — 'eu estou segurando?'; não combina com o contexto"
      ]
    },
    tags: ["ましょうか", "ajuda"]
  },
  {
    id: "gr-b-017",
    type: "grammar",
    q: "A「すこし つかれましたね。」\nB「じゃあ、あの きっさてんで すこし （　）。」",
    options: ["{休|やす}みました", "{休|やす}みましょう", "{休|やす}みません", "{休|やす}んで います"],
    answer: 1,
    exp: {
      pt: "A: Ficamos um pouco cansados, né.\nB: Então, vamos descansar um pouco naquela cafeteria.",
      parts: [
        ["すこし", "um pouco"],
        ["つかれましたね", "ficamos cansados, né"],
        ["じゃあ", "então / nesse caso"],
        ["あの きっさてん", "aquela cafeteria"],
        ["で", "partícula de local da ação"],
        ["休みましょう（やすみましょう）", "vamos descansar! (proposta conjunta)"]
      ],
      kanji: [
        { k: "休", read: "やす(む) (kun) ／ キュウ (on)", mean: "descansar / folga", ex: "休み（やすみ）= folga / feriado" }
      ],
      why: "A forma 「〜ましょう」 expressa uma sugestão ou proposta entusiasmada para fazer algo juntos ('Vamos fazer…!'). Depois de じゃあ ('então'), encaixa-se perfeitamente para propor uma ação imediata.",
      opts: [
        "休みました — passado ('descansamos'); incompatível com じゃあ propondo algo agora",
        "休みましょう — 'vamos descansar' (sugestão conjunta com ましょう) ✔",
        "休みません — presente negativo ('não descansamos'); não faz sentido como proposta",
        "休んで います — contínuo ('estamos descansando'); não combina com a sugestão"
      ]
    },
    tags: ["ましょう", "proposta"]
  },
  {
    id: "gr-b-018",
    type: "grammar",
    q: "おとうとは いつも おんがくを （　）ながら べんきょうします。",
    options: ["{聞|き}く", "{聞|き}いて", "{聞|き}いた", "{聞|き}き"],
    answer: 3,
    exp: {
      pt: "Meu irmão mais novo sempre estuda enquanto ouve música.",
      parts: [
        ["おとうと", "irmão mais novo"],
        ["は", "partícula de tópico"],
        ["いつも", "sempre"],
        ["おんがく", "música"],
        ["を", "partícula de objeto direto"],
        ["聞きながら（ききながら）", "enquanto ouve (raiz ます + ながら)"],
        ["べんきょうします", "estuda"]
      ],
      kanji: [
        { k: "聞", read: "き(く) (kun) ／ ブン (on)", mean: "ouvir / perguntar", ex: "新聞（しんぶん）= jornal" }
      ],
      why: "O padrão 「verbo A (raiz ます) + ながら + verbo B」 indica duas ações feitas simultaneamente pelo mesmo sujeito ('fazer B enquanto faz A'). Da forma ます 聞きます, tira-se ます → 聞き + ながら = 聞きながら.",
      opts: [
        "聞く — forma de dicionário; não se liga a ながら",
        "聞いて — forma て; não se liga a ながら",
        "聞いた — forma た (passado); não se liga a ながら",
        "聞き — raiz da forma ます (聞きます → 聞き) + ながら ✔"
      ]
    },
    tags: ["ながら"]
  },
  {
    id: "gr-b-019",
    type: "grammar",
    q: "こうえんを あるき（　） ともだちと {話|はな}しました。",
    options: ["ながら", "てから", "まえに", "あとで"],
    answer: 0,
    exp: {
      pt: "Conversei com meu amigo enquanto caminhava pelo parque.",
      parts: [
        ["こうえん", "parque"],
        ["を", "partícula de percurso (com あるく)"],
        ["あるきながら", "enquanto caminhava (raiz ます + ながら)"],
        ["ともだち", "amigo(a)"],
        ["と", "partícula de companhia ('com')"],
        ["話しました（はなしました）", "conversei"]
      ],
      kanji: [
        { k: "話", read: "はな(す) (kun) ／ ワ (on)", mean: "falar / conversar", ex: "電話（でんわ）= telefone" }
      ],
      why: "Antes da lacuna temos あるき, que é a raiz da forma ます (あるきます → あるき). Entre as opções, apenas ながら se conecta à raiz ます, expressando ações simultâneas ('enquanto caminhava, conversei').",
      opts: [
        "ながら — conecta-se à raiz ます (あるき) e significa 'enquanto' ✔",
        "てから — exige forma て (あるいてから), não raiz ます",
        "まえに — exige forma de dicionário (あるく まえに), não raiz ます",
        "あとで — exige forma た (あるいた あとで), não raiz ます"
      ]
    },
    tags: ["ながら"]
  },
  {
    id: "gr-b-020",
    type: "grammar",
    q: "やすみの {日|ひ}は {本|ほん}を {読|よ}んだり、へやを そうじ（　） します。",
    options: ["して", "するたり", "したり", "した"],
    answer: 2,
    exp: {
      pt: "Nos dias de folga, eu faço coisas como ler livros e limpar o quarto.",
      parts: [
        ["やすみの 日（ひ）", "dia de folga"],
        ["は", "partícula de tópico"],
        ["本（ほん）を 読んだり（よんだり）", "coisas como ler livros"],
        ["へや", "quarto"],
        ["を", "partícula de objeto direto"],
        ["そうじしたり します", "limpar (e outras atividades) — padrão 〜たり〜たり します"]
      ],
      kanji: [
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia / sol", ex: "毎日（まいにち）= todos os dias" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro", ex: "本屋（ほんや）= livraria" },
        { k: "読", read: "よ(む) (kun) ／ ドク (on)", mean: "ler", ex: "読む（よむ）= ler" }
      ],
      why: "Para listar exemplos de ações ('fazer coisas como A e B'), usa-se 「verbo A (forma た) + り、verbo B (forma た) + り します」. Como a forma た de する é した, basta acrescentar り → したり.",
      opts: [
        "して — forma て; não fecha o par com 読んだり",
        "するたり — conjugação incorreta (juntou たり à forma de dicionário)",
        "したり — forma た de する (した) + り = したり ✔",
        "した — faltou o り para formar 〜たり"
      ]
    },
    tags: ["たり〜たり"]
  },
  {
    id: "gr-b-021",
    type: "grammar",
    q: "きのうは こうえんを さんぽしたり、しゃしんを とったり （　）。",
    options: ["しました", "います", "あります", "でした"],
    answer: 0,
    exp: {
      pt: "Ontem fiz coisas como passear no parque e tirar fotos.",
      parts: [
        ["きのう", "ontem"],
        ["は", "partícula de tópico"],
        ["こうえんを さんぽしたり", "passear pelo parque"],
        ["しゃしんを とったり", "tirar fotos"],
        ["しました", "fiz (verbo auxiliar する no passado para encerrar 〜たり〜たり)"]
      ],
      kanji: [],
      why: "A estrutura 「〜たり、〜たり」 sempre termina com o verbo する, que carrega o tempo verbal da frase toda. Como a frase começa com きのう (ontem), o final deve estar no passado: しました.",
      opts: [
        "しました — passado de する, obrigatório para fechar 〜たり〜たり com きのう ✔",
        "います — verbo de existência/estado; não se usa para fechar 〜たり〜たり",
        "あります — verbo de existência para coisas; incorreto com 〜たり〜たり",
        "でした — cópula no passado; 〜たり〜たり exige o verbo する, não です"
      ]
    },
    tags: ["たり〜たり"]
  },
  {
    id: "gr-b-022",
    type: "grammar",
    q: "パーティーで うたを （　）、おいしい りょうりを {食|た}べたり しました。",
    options: ["うたいり", "うたうたり", "うたいて", "うたったり"],
    answer: 3,
    exp: {
      pt: "Na festa, fizemos coisas como cantar músicas e comer pratos deliciosos.",
      parts: [
        ["パーティー", "festa"],
        ["で", "partícula de local da ação"],
        ["うた", "música / canção"],
        ["を", "partícula de objeto direto"],
        ["うたったり", "cantar (forma た de うたう + り)"],
        ["おいしい りょうり", "comida deliciosa"],
        ["を食べたり（たべたり） しました", "e comer (entre outras coisas)"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べる（たべる）= comer" }
      ],
      why: "A forma 〜たり é construída com a forma た do verbo + り. O verbo うたう (cantar) é do grupo 1 terminado em う; assim como na forma て (う → って), na forma た troca-se う por った: うたう → うたった → うたったり.",
      opts: [
        "うたいり — juntou り à raiz ます (incorreto)",
        "うたうたり — juntou たり à forma de dicionário (incorreto)",
        "うたいて — além de não ser forma たり, a forma て correta de うたう é うたって",
        "うたったり — forma た de うたう (うたった) + り ✔"
      ]
    },
    tags: ["たり〜たり"]
  },
  {
    id: "gr-b-023",
    type: "grammar",
    q: "きのうの よる、（　） {前|まえ}に {本|ほん}を {読|よ}みました。",
    options: ["ねた", "ねる", "ねて", "ねます"],
    answer: 1,
    exp: {
      pt: "Ontem à noite, li um livro antes de dormir.",
      parts: [
        ["きのうの よる", "ontem à noite"],
        ["ねる 前（まえ）に", "antes de dormir (forma de dicionário + 前に)"],
        ["本（ほん）", "livro"],
        ["を", "partícula de objeto direto"],
        ["読みました（よみました）", "li"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes / frente", ex: "午前（ごぜん）= manhã / a.m." },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro", ex: "日本語（にほんご）= língua japonesa" },
        { k: "読", read: "よ(む) (kun) ／ ドク (on)", mean: "ler", ex: "読みます（よみます）= lê" }
      ],
      why: "Antes de 「前に」 ('antes de…'), o verbo fica SEMPRE na forma de dicionário (não-passado), mesmo quando o verbo principal da frase está no passado (読みました). Pegadinha clássica do JLPT N5!",
      opts: [
        "ねた — forma passada た; nunca se usa antes de 前に (mesmo com きのう na frase)",
        "ねる — forma de dicionário obrigatória antes de 前に ✔",
        "ねて — forma て; não se combina com 前に",
        "ねます — forma polida ます; antes de 前に usa-se a forma de dicionário"
      ]
    },
    tags: ["前に"]
  },
  {
    id: "gr-b-024",
    type: "grammar",
    q: "テスト（　） {前|まえ}に、たくさん べんきょうしました。",
    options: ["が", "に", "の", "を"],
    answer: 2,
    exp: {
      pt: "Antes da prova, estudei bastante.",
      parts: [
        ["テスト", "prova / teste"],
        ["の 前（まえ）に", "antes de (substantivo + の 前に)"],
        ["たくさん", "muito / bastante"],
        ["べんきょうしました", "estudei"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes / frente", ex: "名前（なまえ）= nome" }
      ],
      why: "Quando usamos um substantivo (テスト) antes de 前に ('antes de…'), é obrigatório ligar os dois substantivos com a partícula の: 「substantivo + の + 前に」 → テストの 前に.",
      opts: [
        "が — partícula de sujeito; não liga substantivo a 前に",
        "に — não se coloca に antes de 前に",
        "の — liga o substantivo テスト ao substantivo 前 ('antes da prova') ✔",
        "を — partícula de objeto direto; não liga substantivo a 前に"
      ]
    },
    tags: ["前に", "particulas"]
  },
  {
    id: "gr-b-025",
    type: "grammar",
    q: "しごとが （　） あとで、ともだちと ばんごはんを {食|た}べます。",
    options: ["おわった", "おわる", "おわって", "おわります"],
    answer: 0,
    exp: {
      pt: "Depois que o trabalho terminar, vou jantar com meu amigo.",
      parts: [
        ["しごと", "trabalho"],
        ["が", "partícula de sujeito"],
        ["おわった あとで", "depois de terminar (forma た + あとで)"],
        ["ともだち", "amigo(a)"],
        ["と", "com"],
        ["ばんごはんを 食べます（たべます）", "vou jantar"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食事（しょくじ）= refeição" }
      ],
      why: "Antes de 「あとで」 ('depois de…'), o verbo fica SEMPRE na forma た, mesmo quando a frase inteira se refere ao futuro (食べます). É o oposto de 前に (que sempre pede forma de dicionário).",
      opts: [
        "おわった — forma た obrigatória antes de あとで (mesmo falando do futuro) ✔",
        "おわる — forma de dicionário; usa-se com 前に, nunca com あとで",
        "おわって — forma て; usa-se com から (おわってから), não com あとで",
        "おわります — forma polida ます; antes de あとで usa-se a forma た"
      ]
    },
    tags: ["たあとで"]
  },
  {
    id: "gr-b-026",
    type: "grammar",
    q: "（　） とき、よく こうえんで さんぽします。",
    options: ["ひま", "ひまの", "ひまな", "ひまに"],
    answer: 2,
    exp: {
      pt: "Quando estou livre, costumo passear no parque.",
      parts: [
        ["ひまな とき", "quando estou livre (adjetivo-な + な + とき)"],
        ["よく", "frequentemente / costumo"],
        ["こうえん", "parque"],
        ["で", "partícula de local da ação"],
        ["さんぽします", "passeio / faço caminhada"]
      ],
      kanji: [],
      why: "A palavra とき ('quando / momento') funciona como substantivo. Por isso, um adjetivo-な como ひま (livre / com tempo) precisa manter o な antes de とき: ひまな とき.",
      opts: [
        "ひま — faltou o な para ligar o adjetivo-な a とき",
        "ひまの — の é usado com substantivos (como 子どもの とき), não com adjetivos-な",
        "ひまな — adjetivo-な + な + とき = 'quando estou livre' ✔",
        "ひまに — に transforma em advérbio ou liga a なる; não modifica とき"
      ]
    },
    tags: ["とき", "adjetivo-na"]
  },
  {
    id: "gr-b-027",
    type: "grammar",
    q: "{子|こ}ども（　） とき、よく {山|やま}や {川|かわ}で あそびました。",
    options: ["の", "な", "に", "で"],
    answer: 0,
    exp: {
      pt: "Quando eu era criança, brincava muito nas montanhas e nos rios.",
      parts: [
        ["子ども（こども）の とき", "quando era criança (substantivo + の + とき)"],
        ["よく", "frequentemente / muito"],
        ["山（やま）や 川（かわ）", "montanhas, rios e afins (や = lista não exaustiva)"],
        ["で", "partícula de local da ação"],
        ["あそびました", "brincava / brinquei"]
      ],
      kanji: [
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança / filho", ex: "女の子（おんなのこ）= menina" },
        { k: "山", read: "やま (kun) ／ サン (on)", mean: "montanha", ex: "富士山（ふじさん）= Monte Fuji" },
        { k: "川", read: "かわ (kun) ／ セン (on)", mean: "rio", ex: "川（かわ）= rio" }
      ],
      why: "Como 子ども (criança) e とき (época/quando) são ambos substantivos, eles devem ser ligados pela partícula の: 「substantivo + の + とき」 → 子どもの とき ('na infância / quando era criança').",
      opts: [
        "の — liga o substantivo 子ども ao substantivo とき ✔",
        "な — usado apenas para adjetivos-な antes de とき (ex: ひまな とき)",
        "に — não liga substantivos antes de とき",
        "で — não liga substantivos antes de とき"
      ]
    },
    tags: ["とき", "particulas"]
  },
  {
    id: "gr-b-028",
    type: "grammar",
    q: "{家|いえ}へ （　） とき、スーパーで ぎゅうにゅうを {買|か}いました。",
    options: ["かえって", "かえる", "かえり", "かえるの"],
    answer: 1,
    exp: {
      pt: "Quando estava voltando para casa, comprei leite no supermercado.",
      parts: [
        ["家（いえ）", "casa"],
        ["へ", "partícula de direção"],
        ["かえる とき", "quando voltava / a caminho de casa (forma simples + とき)"],
        ["スーパー", "supermercado"],
        ["で", "partícula de local da ação"],
        ["ぎゅうにゅう", "leite"],
        ["を買いました（かいました）", "comprei"]
      ],
      kanji: [
        { k: "家", read: "いえ (kun) ／ カ (on)", mean: "casa / família", ex: "家族（かぞく）= família" },
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買う（かう）= comprar" }
      ],
      why: "Para conectar um verbo a とき ('quando…'), usa-se a forma simples (dicionário ou た) diretamente antes de とき, sem partícula の. Aqui, かえる とき indica 'no caminho de volta (antes de chegar em casa)'.",
      opts: [
        "かえって — forma て; não modifica とき",
        "かえる — forma de dicionário ligando-se diretamente a とき ('a caminho de casa') ✔",
        "かえり — raiz da forma ます; não se conecta a とき",
        "かえるの — verbo não usa の antes de とき (の é só para substantivos)"
      ]
    },
    tags: ["とき"]
  },
  {
    id: "gr-b-029",
    type: "grammar",
    q: "もう 6{時|じ}ですから、{外|そと}が （　） なりました。",
    options: ["くらい", "くらいに", "くらに", "くらく"],
    answer: 3,
    exp: {
      pt: "Como já são 6 horas, ficou escuro lá fora.",
      parts: [
        ["もう", "já"],
        ["6時（ろくじ）ですから", "porque são 6 horas"],
        ["外（そと）", "lado de fora / lá fora"],
        ["が", "partícula de sujeito"],
        ["くらく なりました", "ficou escuro (adjetivo-い sem い + く なりました)"]
      ],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora / tempo", ex: "時間（じかん）= tempo / horas" },
        { k: "外", read: "そと (kun) ／ ガイ (on)", mean: "fora / exterior", ex: "外国（がいこく）= país estrangeiro" }
      ],
      why: "Para expressar mudança de estado ('ficar… / tornar-se…') com um adjetivo-い, troca-se o い final por く antes de なる: くらい (escuro) → くらく なりました ('ficou escuro').",
      opts: [
        "くらい — adjetivo-い não vai direto antes de なる sem virar く",
        "くらいに — に é usado para adjetivos-な e substantivos, nunca para adjetivos-い",
        "くらに — forma inexistente; くらい é adjetivo-い, não adjetivo-な",
        "くらく — forma adverbial correta de くらい (い → く) + なりました ✔"
      ]
    },
    tags: ["くなる", "adjetivo-i"]
  },
  {
    id: "gr-b-030",
    type: "grammar",
    q: "へやを そうじしましたから、とても （　） なりました。",
    options: ["きれいに", "きれいく", "きれく", "きれいな"],
    answer: 0,
    exp: {
      pt: "Como limpei o quarto, ele ficou bem limpo.",
      parts: [
        ["へや", "quarto"],
        ["を", "partícula de objeto direto"],
        ["そうじしましたから", "porque limpei"],
        ["とても", "muito / bem"],
        ["きれいに なりました", "ficou limpo/bonito (adjetivo-な + に なりました)"]
      ],
      kanji: [],
      why: "Pegadinha clássica do JLPT N5! Embora きれい (limpo/bonito) termine em い, ele é um ADJETIVO-な (como ゆうめい e きらい). Com なる, adjetivos-な usam に (nunca く): きれい + に なりました.",
      opts: [
        "きれいに — adjetivo-な きれい + に なりました = 'ficou limpo' ✔",
        "きれいく — erro comum ao tratar きれい como se fosse adjetivo-い",
        "きれく — erro ao tirar o い de きれい como se fosse adjetivo-い",
        "きれいな — な liga adjetivo-な a substantivo, não ao verbo なる"
      ]
    },
    tags: ["になる", "adjetivo-na"]
  },
  {
    id: "gr-b-031",
    type: "grammar",
    q: "いもうとは {来年|らいねん} {大学生|だいがくせい}（　） なります。",
    options: ["が", "を", "に", "で"],
    answer: 2,
    exp: {
      pt: "Minha irmã mais nova vai se tornar universitária no ano que vem.",
      parts: [
        ["いもうと", "irmã mais nova"],
        ["は", "partícula de tópico"],
        ["来年（らいねん）", "ano que vem"],
        ["大学生（だいがくせい）", "estudante universitário(a)"],
        ["に なります", "vai se tornar (substantivo + に なる)"]
      ],
      kanji: [
        { k: "来", read: "く(る) (kun) ／ ライ (on)", mean: "vir / próximo", ex: "来週（らいしゅう）= semana que vem" },
        { k: "年", read: "とし (kun) ／ ネン (on)", mean: "ano", ex: "今年（ことし）= este ano" },
        { k: "大", read: "おお(きい) (kun) ／ ダイ (on)", mean: "grande", ex: "大学（だいがく）= universidade" },
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar / escola", ex: "学校（がっこう）= escola" },
        { k: "生", read: "い(きる) (kun) ／ セイ (on)", mean: "vida / nascer / estudante", ex: "先生（せんせい）= professor(a)" }
      ],
      why: "Para indicar o resultado de uma mudança com um substantivo ('tornar-se…'), usa-se 「substantivo + に なる」: 大学生に なります ('vai se tornar universitária').",
      opts: [
        "が — marca o sujeito, não o estado resultante de なる",
        "を — なる é um verbo intransitivo e não usa を",
        "に — marca o resultado da transformação com なる (大学生に なります) ✔",
        "で — indica local de ação ou meio, não resultado de mudança com なる"
      ]
    },
    tags: ["になる", "particulas"]
  },
  {
    id: "gr-b-032",
    type: "grammar",
    q: "きのうの パーティーは とても （　）。",
    options: ["たのしいでした", "たのしかったです", "たのしくでした", "たのしでした"],
    answer: 1,
    exp: {
      pt: "A festa de ontem foi muito divertida.",
      parts: [
        ["きのう", "ontem"],
        ["の", "partícula possessiva / de ligação"],
        ["パーティー", "festa"],
        ["は", "partícula de tópico"],
        ["とても", "muito"],
        ["たのしかったです", "foi divertida (passado afirmativo do adjetivo-い たのしい)"]
      ],
      kanji: [],
      why: "Para colocar um adjetivo-い no passado afirmativo polido, retira-se o い final e acrescenta-se かったです (nunca でした!): たのしい → たのしかったです.",
      opts: [
        "たのしいでした — erro clássico; adjetivos-い não usam でした no passado",
        "たのしかったです — passado afirmativo correto de たのしい (い → かったです) ✔",
        "たのしくでした — mistura incorreta da forma adverbial く com でした",
        "たのしでした — conjugação inexistente para adjetivo-い"
      ]
    },
    tags: ["adjetivo-i", "passado"]
  },
  {
    id: "gr-b-033",
    type: "grammar",
    q: "きのうは あまり （　）。",
    options: ["さむいじゃありませんでした", "さむいなかったです", "さむなかったです", "さむくなかったです"],
    answer: 3,
    exp: {
      pt: "Ontem não fez muito frio.",
      parts: [
        ["きのう", "ontem"],
        ["は", "partícula de tópico"],
        ["あまり", "não muito (sempre acompanhado de forma negativa)"],
        ["さむくなかったです", "não estava frio (passado negativo do adjetivo-い さむい)"]
      ],
      kanji: [],
      why: "O advérbio あまり exige negação, e きのう exige passado. Para formar o passado negativo de um adjetivo-い, troca-se い por くなかったです (ou くありませんでした): さむい → さむくなかったです.",
      opts: [
        "さむいじゃありませんでした — じゃありませんでした é para adjetivos-な e substantivos, não adjetivos-い",
        "さむいなかったです — faltou trocar o い por く antes de なかったです",
        "さむなかったです — tirou o い mas esqueceu o く obrigatório antes de なかったです",
        "さむくなかったです — passado negativo correto de さむい (い → くなかったです) ✔"
      ]
    },
    tags: ["adjetivo-i", "passado", "negativo"]
  },
  {
    id: "gr-b-034",
    type: "grammar",
    q: "A「きのうの {天気|てんき}は どうでしたか。」\nB「とても （　）。」",
    options: ["よかったです", "いかったです", "いいでした", "いいかったです"],
    answer: 0,
    exp: {
      pt: "A: Como estava o tempo ontem?\nB: Estava muito bom.",
      parts: [
        ["きのう", "ontem"],
        ["の", "de"],
        ["天気（てんき）", "tempo / clima"],
        ["は", "partícula de tópico"],
        ["どうでしたか", "como estava?"],
        ["とても", "muito"],
        ["よかったです", "estava bom (passado irregular de いい)"]
      ],
      kanji: [
        { k: "天", read: "あめ (kun) ／ テン (on)", mean: "céu", ex: "天気（てんき）= tempo / clima" },
        { k: "気", read: "キ ／ ケ (on)", mean: "espírito / ar / humor", ex: "元気（げんき）= saudável / animado" }
      ],
      why: "O adjetivo-い いい ('bom') é irregular: em todas as conjugações (negativo, passado, forma て, forma く), ele parte da raiz antiga よい → よくないです (não é bom), よかったです (foi bom), よくなかったです (não foi bom).",
      opts: [
        "よかったです — passado afirmativo irregular correto de いい (よい → よかったです) ✔",
        "いかったです — erro frequente ao conjugar a partir de いい em vez de よい",
        "いいでした — adjetivo-い nunca forma passado com でした",
        "いいかったです — forma inexistente; deve usar a raiz よ + かったです"
      ]
    },
    tags: ["adjetivo-i", "passado", "irregular"]
  },
  {
    id: "gr-b-035",
    type: "grammar",
    q: "きのうの よる、その レストランは {人|ひと}が すくなくて、あまり （　）。",
    options: ["にぎやかくないでした", "にぎやかくなかったです", "にぎやかじゃありませんでした", "にぎやかなじゃありませんでした"],
    answer: 2,
    exp: {
      pt: "Ontem à noite, aquele restaurante tinha poucas pessoas e não estava muito movimentado.",
      parts: [
        ["きのうの よる", "ontem à noite"],
        ["その レストラン", "aquele restaurante"],
        ["は", "partícula de tópico"],
        ["人（ひと）が すくなくて", "havia poucas pessoas e… (forma て de すくない)"],
        ["あまり", "não muito (exige negação)"],
        ["にぎやかじゃありませんでした", "não estava movimentado (passado negativo do adjetivo-な にぎやか)"]
      ],
      kanji: [
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "外国人（がいこくじん）= estrangeiro" }
      ],
      why: "O adjetivo にぎやか (movimentado/animado) é um adjetivo-な. O passado negativo polido dos adjetivos-な (e substantivos) é 「raiz + じゃありませんでした」 (ou ではありませんでした), sem usar な nem く.",
      opts: [
        "にぎやかくないでした — conjugou como adjetivo-い (e ainda usou ないでした, incorreto)",
        "にぎやかくなかったです — terminação くなかったです é só para adjetivos-い",
        "にぎやかじゃありませんでした — passado negativo correto de adjetivo-な ✔",
        "にぎやかなじゃありませんでした — nunca se mantém o な antes de じゃありませんでした"
      ]
    },
    tags: ["adjetivo-na", "passado", "negativo"]
  },
  {
    id: "gr-b-036",
    type: "grammar",
    q: "この まちは （　）、とても きれいです。",
    options: ["しずかくて", "しずかで", "しずかな", "しずかに"],
    answer: 1,
    exp: {
      pt: "Esta cidade é tranquila e muito bonita.",
      parts: [
        ["この まち", "esta cidade"],
        ["は", "partícula de tópico"],
        ["しずかで", "é tranquila e… (forma て do adjetivo-な しずか)"],
        ["とても", "muito"],
        ["きれいです", "é bonita / limpa (adjetivo-な)"]
      ],
      kanji: [],
      why: "Para ligar dois adjetivos em sequência ('é A e B'), adjetivos-い trocam い por くて (ex.: ひろくて), enquanto adjetivos-な e substantivos recebem で: しずか + で = しずかで、とても きれいです.",
      opts: [
        "しずかくて — くて é só para adjetivos-い; しずか é adjetivo-な",
        "しずかで — forma て correta de adjetivo-な (raiz + で) para ligar duas qualidades ✔",
        "しずかな — な liga o adjetivo-な diretamente a um substantivo (ex.: しずかな まち), não a outra oração",
        "しずかに — forma adverbial usada antes de verbos (ex.: しずかに はなす), não para ligar adjetivos"
      ]
    },
    tags: ["adjetivo-na", "て-form"]
  },
  {
    id: "gr-b-037",
    type: "grammar",
    q: "A「たんじょうびに {何|なに}が （　）ですか。」\nB「カメラと じてんしゃです。」",
    options: ["ほしく", "ほしたい", "ほした", "ほしい"],
    answer: 3,
    exp: {
      pt: "A: O que você quer de aniversário?\nB: Uma câmera e uma bicicleta.",
      parts: [
        ["たんじょうび", "aniversário"],
        ["に", "partícula indicando ocasião/data ('no aniversário')"],
        ["何（なに）", "o quê"],
        ["が", "partícula que acompanha ほしい"],
        ["ほしいですか", "você quer?"],
        ["カメラ と じてんしゃ", "câmera e bicicleta"],
        ["です", "é / são"]
      ],
      kanji: [
        { k: "何", read: "なに・なん (kun) ／ カ (on)", mean: "o quê / quantos", ex: "何時（なんじ）= que horas" }
      ],
      why: "Para perguntar que objeto alguém quer, usa-se 「何が ほしいですか」. Lembre a diferença: ほしい é para querer COISAS (substantivos) e funciona como adjetivo-い; 〜たい é para querer FAZER ações (verbos).",
      opts: [
        "ほしく — forma adverbial; não vem diretamente antes de ですか",
        "ほしたい — forma inexistente (mistura de ほしい com 〜たい)",
        "ほした — forma inexistente (o passado de ほしい é ほしかった, não ほした)",
        "ほしい — adjetivo-い 'desejado/querer' + ですか ✔"
      ]
    },
    tags: ["がほしい"]
  },
  {
    id: "gr-b-038",
    type: "grammar",
    q: "あしたは {日曜日|にちようび}ですから、ゆうびんきょくは やすみ（　）。",
    options: ["でしょう", "だでしょう", "なでしょう", "にでしょう"],
    answer: 0,
    exp: {
      pt: "Como amanhã é domingo, o correio provavelmente estará fechado.",
      parts: [
        ["あした", "amanhã"],
        ["は", "partícula de tópico"],
        ["日曜日（にちようび）ですから", "porque é domingo"],
        ["ゆうびんきょく", "correio (agência dos correios)"],
        ["は", "partícula de tópico"],
        ["やすみでしょう", "provavelmente estará fechado / de folga (substantivo + でしょう)"]
      ],
      kanji: [
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia / sol", ex: "今日（きょう）= hoje" },
        { k: "曜", read: "ヨウ (on)", mean: "dia da semana", ex: "月曜日（げつようび）= segunda-feira" }
      ],
      why: "「〜でしょう」 expressa suposição/probabilidade ('provavelmente…'). Com substantivos (やすみ) e adjetivos-な, liga-se でしょう DIRETAMENTE à palavra, SEM だ, SEM な e SEM に: やすみでしょう.",
      opts: [
        "でしょう — liga-se diretamente ao substantivo やすみ (sem だ) ✔",
        "だでしょう — nunca se usa だ antes de でしょう",
        "なでしょう — nunca se usa な antes de でしょう",
        "にでしょう — nunca se usa に antes de でしょう"
      ]
    },
    tags: ["でしょう"]
  },
  {
    id: "gr-b-039",
    type: "grammar",
    q: "たなかさんは {毎日|まいにち} よる おそくまで しごとを して いますから、とても （　）でしょう。",
    options: ["いそがしく", "いそがし", "いそがしい", "いそがしいだ"],
    answer: 2,
    exp: {
      pt: "O Sr./Sra. Tanaka trabalha até tarde da noite todos os dias, então provavelmente é muito ocupado(a).",
      parts: [
        ["たなかさん", "Sr./Sra. Tanaka"],
        ["は", "partícula de tópico"],
        ["毎日（まいにち）", "todos os dias"],
        ["よる おそくまで", "até tarde da noite"],
        ["しごとを して いますから", "porque está trabalhando / trabalha"],
        ["とても", "muito"],
        ["いそがしいでしょう", "provavelmente está ocupado(a) (adjetivo-い + でしょう)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia", ex: "日曜日（にちようび）= domingo" }
      ],
      why: "Antes de 「でしょう」 ('provavelmente'), adjetivos-い permanecem na sua forma simples de dicionário (com o い final e SEM だ): いそがしい + でしょう = いそがしいでしょう.",
      opts: [
        "いそがしく — forma adverbial く; não se liga diretamente a でしょう",
        "いそがし — faltou o い final do adjetivo-い",
        "いそがしい — forma simples do adjetivo-い + でしょう ✔",
        "いそがしいだ — adjetivos-い nunca recebem だ"
      ]
    },
    tags: ["でしょう", "adjetivo-i"]
  },
  {
    id: "gr-b-040",
    type: "grammar",
    q: "まりさんは りょうりを つくる（　） じょうずです。",
    options: ["のを", "のが", "のに", "ので"],
    answer: 1,
    exp: {
      pt: "A Mari é boa em cozinhar.",
      parts: [
        ["まりさん", "Mari"],
        ["は", "partícula de tópico"],
        ["りょうりを つくる の", "o ato de cozinhar (nominalização com の)"],
        ["が", "partícula usada com じょうずです"],
        ["じょうずです", "é boa / habilidosa"]
      ],
      kanji: [],
      why: "Para transformar um verbo em substantivo ('fazer comida' → 'cozinhar / o ato de cozinhar') antes de すき・きらい・じょうず・へた・はやい, usa-se 「verbo na forma de dicionário + のが」: つくるのが じょうずです.",
      opts: [
        "のを — じょうずです exige a partícula が, não を",
        "のが — nominaliza o verbo つくる com の e marca com が para じょうずです ✔",
        "のに — のに significa 'apesar de / para', não se usa com じょうずです",
        "ので — ので indica causa ('porque'), não combina com じょうずです"
      ]
    },
    tags: ["の-nominalizacao", "particulas"]
  },
  {
    id: "gr-b-041",
    type: "grammar",
    q: "キムさんは {日本語|にほんご}を {話|はな}す（　）が できます。",
    options: ["もの", "ひと", "ところ", "こと"],
    answer: 3,
    exp: {
      pt: "O(A) Sr.(a) Kim consegue falar japonês.",
      parts: [
        ["キムさん", "Sr./Sra. Kim"],
        ["は", "partícula de tópico"],
        ["日本語（にほんご）", "língua japonesa"],
        ["を", "partícula de objeto direto"],
        ["話す（はなす）", "falar (forma de dicionário)"],
        ["ことが できます", "consegue / sabe fazer (habilidade: verbo dicionário + ことが できます)"]
      ],
      kanji: [
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia / sol", ex: "日本（にほん）= Japão" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro / origem", ex: "日本語（にほんご）= língua japonesa" },
        { k: "語", read: "かた(る) (kun) ／ ゴ (on)", mean: "língua / palavra", ex: "英語（えいご）= língua inglesa" },
        { k: "話", read: "はな(す) (kun) ／ ワ (on)", mean: "falar / conversar", ex: "電話（でんわ）= telefone" }
      ],
      why: "Para expressar habilidade ou possibilidade ('saber / conseguir fazer algo'), usa-se a estrutura fixa do N5 「verbo na forma de dicionário + ことが できます」: 話すことが できます ('consegue falar').",
      opts: [
        "もの — refere-se a coisas concretas/objetos; não forma a expressão de habilidade com できます",
        "ひと — significa 'pessoa'; sem sentido na estrutura de habilidade com できます",
        "ところ — significa 'lugar / momento'; não substitui こと em ことが できます",
        "こと — nominaliza a ação na estrutura fixa 「verbo dicionário + ことが できます」 ✔"
      ]
    },
    tags: ["ことができる", "habilidade"]
  },
  {
    id: "gr-b-042",
    type: "grammar",
    q: "A「おなかが すきましたね。なにか {食|た}べる（　）が ありますか。」\nB「はい、パンと りんごが ありますよ。」",
    options: ["もの", "こと", "ひと", "ところ"],
    answer: 0,
    exp: {
      pt: "A: Deu fome, né. Tem alguma coisa para comer?\nB: Sim, tem pão e maçã.",
      parts: [
        ["おなかが すきましたね", "estamos com fome, né (expressão fixa)"],
        ["なにか", "alguma coisa / algo"],
        ["食べる（たべる） もの", "coisa para comer / comida"],
        ["が ありますか", "há / tem?"],
        ["パン と りんご", "pão e maçã"],
        ["が ありますよ", "há / tem, sim"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べ物（たべもの）= comida" }
      ],
      why: "もの (物) significa 'coisa concreta / objeto'. Combinado com um verbo na forma simples, forma expressões muito comuns do N5: 食べる もの ('algo para comer'), のむ もの ('algo para beber').",
      opts: [
        "もの — 'coisa concreta': 食べる もの = 'algo para comer' ✔",
        "こと — 'fato/coisa abstrata'; não serve para pão e maçã (itens concretos)",
        "ひと — 'pessoa'; sem sentido com 'pão e maçã'",
        "ところ — 'lugar'; 食べる ところ significaria 'lugar para comer', mas B responde com comidas"
      ]
    },
    tags: ["もの"]
  },
  {
    id: "gr-b-043",
    type: "grammar",
    q: "きょうしつに {学生|がくせい}が （　） います。",
    options: ["ににん", "ふたつ", "ふたり", "にまい"],
    answer: 2,
    exp: {
      pt: "Há dois estudantes na sala de aula.",
      parts: [
        ["きょうしつ", "sala de aula"],
        ["に", "partícula de lugar de existência (com います)"],
        ["学生（がくせい）", "estudante(s)"],
        ["が", "partícula de sujeito"],
        ["ふたり（二人）", "duas pessoas (leitura especial do contador de pessoas)"],
        ["います", "há / estão (para seres vivos)"]
      ],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar / escola", ex: "学校（がっこう）= escola" },
        { k: "生", read: "い(きる)・う(まれる) (kun) ／ セイ (on)", mean: "vida / nascer / estudante", ex: "先生（せんせい）= professor(a)" }
      ],
      why: "Para contar pessoas, 1 pessoa e 2 pessoas têm leituras especiais irregulares: ひとり (一人) e ふたり (二人) — nunca いちにん nem ににん. A partir de 3 pessoas usa-se 〜にん (さんにん, よにん…).",
      opts: [
        "ににん — leitura incorreta! Para duas pessoas diz-se sempre ふたり, nunca ににん",
        "ふたつ — contador geral 〜つ, usado para objetos inanimados, nunca para pessoas",
        "ふたり — leitura especial correta de 二人 ('duas pessoas') ✔",
        "にまい — contador 枚 é para objetos planos e finos (papel, selos, camisas), não pessoas"
      ]
    },
    tags: ["contadores", "ふたり"]
  },
  {
    id: "gr-b-044",
    type: "grammar",
    q: "こうえんに ねこが （　） います。",
    options: ["3まい", "3びき", "3だい", "3さつ"],
    answer: 1,
    exp: {
      pt: "Há três gatos no parque.",
      parts: [
        ["こうえん", "parque"],
        ["に", "partícula de lugar de existência (com います)"],
        ["ねこ", "gato(s)"],
        ["が", "partícula de sujeito"],
        ["3びき（さんびき）", "três animais pequenos (contador 匹 com rendaku após 3)"],
        ["います", "há / estão (para seres vivos)"]
      ],
      kanji: [],
      why: "Para contar animais pequenos — como gatos (ねこ), cachorros (いぬ), peixes e insetos — usa-se o contador 〜ひき (匹). Atenção à mudança sonora (rendaku) com o número 3: 3匹 lê-se さんびき (com び).",
      opts: [
        "3まい（さんまい）— contador 枚 é para objetos finos e planos (papel, pratos, camisas)",
        "3びき（さんびき）— contador 匹 para animais pequenos, com rendaku correto (さんびき) ✔",
        "3だい（さんだい）— contador 台 é para máquinas e veículos (carros, bicicletas)",
        "3さつ（さんさつ）— contador 冊 é para livros, cadernos e revistas"
      ]
    },
    tags: ["contadores", "ひき"]
  },
  {
    id: "gr-b-045",
    type: "grammar",
    q: "ゆうびんきょくで 80{円|えん}の きってを （　） {買|か}いました。",
    options: ["5ほん", "5だい", "5ひき", "5まい"],
    answer: 3,
    exp: {
      pt: "Comprei 5 selos de 80 ienes no correio.",
      parts: [
        ["ゆうびんきょく", "correio"],
        ["で", "partícula de local da ação"],
        ["80円（はちじゅうえん）の きって", "selos de 80 ienes"],
        ["を", "partícula de objeto direto"],
        ["5まい（ごまい）", "5 unidades (contador まい para objetos finos e planos; vai sem partícula após を)"],
        ["買いました（かいました）", "comprei"]
      ],
      kanji: [
        { k: "円", read: "エン (on)", mean: "iene", ex: "千円（せんえん）= mil ienes" },
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "Na estrutura 「substantivo + を + contador + verbo」, o contador entra direto antes do verbo (sem outra partícula). Para objetos finos e planos — como selos (きって), papel, camisas e pratos — usa-se o contador 〜まい: 5まい (ごまい).",
      opts: [
        "5ほん（ごほん）— contador 本 é para objetos compridos e cilíndricos (lápis, guarda-chuva, garrafa)",
        "5だい（ごだい）— contador 台 é para máquinas e veículos (carros, bicicletas, computadores)",
        "5ひき（ごひき）— contador 匹 é para animais pequenos (gatos, cachorros, peixes)",
        "5まい（ごまい）— contador 枚 para objetos planos e finos como selos (きって) ✔"
      ]
    },
    tags: ["contadores"]
  }
);

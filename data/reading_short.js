window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "rs-001",
    type: "reading_short",
    context: "（{日本語|にほんご}の {学校|がっこう}で）",
    passage: "<div class=\"memo\"><h4>おしらせ</h4><p>{明日|あした}（{金曜日|きんようび}）の {日本語|にほんご}の クラスは、201の きょうしつでは ありません。305の きょうしつで {勉強|べんきょう}します。{時間|じかん}は いつもと おなじ 10{時|じ}からです。きょうかしょと ノートを わすれないで {持|も}って {来|き}て ください。</p></div>",
    questions: [
      {
        q: "{明日|あした}の {日本語|にほんご}の クラスに ついて、{正|ただ}しい ものは どれですか。",
        options: [
          "201の きょうしつで 10{時|じ}から します。",
          "305の きょうしつで 9{時|じ}から します。",
          "305の きょうしつで 10{時|じ}から します。",
          "きょうかしょだけ {持|も}って {行|い}きます。"
        ],
        answer: 2,
        exp: {
          pt: "Sobre a aula de japonês de amanhã, qual alternativa está correta?",
          why: "O aviso diz 「305の きょうしつで 勉強します。時間は いつもと おなじ 10時からです。」 (Estudaremos na sala 305. O horário é o mesmo de sempre, a partir das 10h).",
          opts: [
            "Errada: o aviso diz explicitamente que NÃO será na sala 201 (201の きょうしつでは ありません).",
            "Errada: a sala 305 está certa, mas o horário é 10h, não 9h.",
            "Correta: a aula será na sala 305 a partir das 10h. ✔",
            "Errada: o aviso pede para levar livro didático E caderno (きょうかしょと ノート), não só o livro."
          ]
        }
      }
    ],
    exp: {
      pt: "(Na escola de japonês)\nAviso:\nA aula de japonês de amanhã (sexta-feira) não será na sala 201. Estudaremos na sala 305. O horário é o mesmo de sempre, a partir das 10h. Por favor, não se esqueçam de trazer o livro didático e o caderno.",
      vocab: [
        ["おしらせ", "aviso / comunicado"],
        ["明日（あした）", "amanhã"],
        ["金曜日（きんようび）", "sexta-feira"],
        ["きょうしつ", "sala de aula"],
        ["おなじ", "mesmo / igual"],
        ["きょうかしょ", "livro didático"],
        ["わすれないで", "sem esquecer (forma ないで de わすれる)"],
        ["持って来る（もってくる）", "trazer"]
      ],
      kanji: [
        { k: "明", read: "あか-るい (kun) ／ メイ (on)", mean: "claro / próximo", ex: "明日（あした）= amanhã" },
        { k: "金", read: "かね (kun) ／ キン (on)", mean: "ouro / dinheiro / sexta", ex: "金曜日（きんようび）= sexta-feira" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora / tempo", ex: "時間（じかん）= tempo / duração" },
        { k: "持", read: "も-つ (kun) ／ ジ (on)", mean: "segurar / levar / ter", ex: "持って来る（もってくる）= trazer" }
      ]
    },
    tags: ["aviso", "escola", "horário"]
  },
  {
    id: "rs-002",
    type: "reading_short",
    passage: "{私|わたし}は いつも {朝|あさ} 6{時|じ}{半|はん}に おきて、{家|いえ}で パンを {食|た}べます。それから {電車|でんしゃ}で {会社|かいしゃ}へ {行|い}きます。でも、{今日|きょう}は {日曜日|にちようび}ですから、9{時|じ}に おきました。{家|いえ}では {何|なに}も {食|た}べませんでした。{駅|えき}の {近|ちか}くの きっさてんで {友達|ともだち}と {朝|あさ}ごはんを {食|た}べました。",
    questions: [
      {
        q: "{今日|きょう}の {朝|あさ}、「{私|わたし}」は {何|なに}を しましたか。",
        options: [
          "きっさてんで {友達|ともだち}と {朝|あさ}ごはんを {食|た}べました。",
          "{家|いえ}で パンを {食|た}べて、{会社|かいしゃ}へ {行|い}きました。",
          "6{時|じ}{半|はん}に おきて、{駅|えき}へ {行|い}きました。",
          "{今日|きょう}の {朝|あさ}は {何|なに}も {食|た}べませんでした。"
        ],
        answer: 0,
        exp: {
          pt: "O que o narrador (\"eu\") fez hoje de manhã?",
          why: "O texto termina dizendo 「駅の 近くの きっさてんで 友達と 朝ごはんを 食べました。」 (Tomou café da manhã com um amigo na cafeteria perto da estação).",
          opts: [
            "Correta: hoje (domingo) ele tomou café da manhã com um amigo em uma cafeteria. ✔",
            "Errada: isso é o que ele faz normalmente (いつも), não hoje.",
            "Errada: hoje ele acordou às 9h (9時に おきました), não às 6h30.",
            "Errada: ele não comeu nada EM CASA (家では 何も 食べませんでした), mas comeu na cafeteria."
          ]
        }
      }
    ],
    exp: {
      pt: "Eu sempre acordo às 6h30 da manhã e como pão em casa. Depois, vou de trem para a empresa. Mas hoje é domingo, então acordei às 9h. Não comi nada em casa. Tomei café da manhã com um amigo em uma cafeteria perto da estação.",
      vocab: [
        ["いつも", "sempre"],
        ["おきて", "acordando (forma て de おきる)"],
        ["それから", "depois disso / em seguida"],
        ["日曜日（にちようび）", "domingo"],
        ["何も〜ない（なにも〜ない）", "nada (com verbo negativo)"],
        ["近く（ちかく）", "perto / redondezas"],
        ["きっさてん", "cafeteria"],
        ["朝ごはん（あさごはん）", "café da manhã"]
      ],
      kanji: [
        { k: "朝", read: "あさ (kun) ／ チョウ (on)", mean: "manhã", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "半", read: "なか-ば (kun) ／ ハン (on)", mean: "meio / metade", ex: "6時半（ろくじはん）= 6h30" },
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅の前（えきのまえ）= frente da estação" },
        { k: "近", read: "ちか-い (kun) ／ キン (on)", mean: "perto / próximo", ex: "近く（ちかく）= perto" }
      ]
    },
    tags: ["rotina", "fim de semana", "comida"]
  },
  {
    id: "rs-003",
    type: "reading_short",
    context: "（{家|いえ}の テーブルの {上|うえ}に メモが あります。）",
    passage: "<div class=\"memo\"><p>けんじへ</p><p>{今|いま}から スーパーへ やさいと {魚|さかな}を {買|か}いに {行|い}きます。5{時|じ}ごろ {帰|かえ}ります。れいぞうこの {中|なか}に ケーキと ぎゅうにゅうが あります。ケーキは {食|た}べても いいですが、ぎゅうにゅうは {晩|ばん}ごはんに {使|つか}いますから、{飲|の}まないで ください。</p><p style=\"text-align:right\">{母|はは}より</p></div>",
    questions: [
      {
        q: "この メモに ついて、{正|ただ}しい ものは どれですか。",
        options: [
          "{母|はは}は スーパーへ ケーキを {買|か}いに {行|い}きました。",
          "けんじさんは ぎゅうにゅうを {飲|の}んでも いいです。",
          "{母|はは}は 5{時|じ}に {家|いえ}を {出|で}ます。",
          "けんじさんは れいぞうこの ケーキを {食|た}べても いいです。"
        ],
        answer: 3,
        exp: {
          pt: "Sobre este bilhete, qual alternativa está correta?",
          why: "A mãe escreve 「れいぞうこの 中に ケーキと ぎゅうにゅうが あります。ケーキは 食べても いいですが…」 (Há bolo e leite na geladeira. Pode comer o bolo, mas...).",
          opts: [
            "Errada: a mãe foi ao supermercado comprar legumes e peixe (やさいと 魚), não bolo.",
            "Errada: ela pede para NÃO beber o leite (飲まないで ください), pois vai usá-lo no jantar.",
            "Errada: às 5h ela vai VOLTAR para casa (5時ごろ 帰ります), não sair.",
            "Correta: o bilhete autoriza Kenji a comer o bolo da geladeira (食べても いいです). ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "(Há um bilhete em cima da mesa de casa.)\nPara Kenji,\nVou agora ao supermercado comprar legumes e peixe. Volto por volta das 5h. Há bolo e leite na geladeira. Você pode comer o bolo, mas vou usar o leite no jantar, então por favor não beba.\nDe: Mamãe",
      vocab: [
        ["今から（いまから）", "agora / a partir de agora"],
        ["やさい", "legumes / verduras"],
        ["魚（さかな）", "peixe"],
        ["〜ごろ", "por volta de (horário)"],
        ["れいぞうこ", "geladeira"],
        ["ぎゅうにゅう", "leite"],
        ["晩ごはん（ばんごはん）", "jantar"],
        ["〜てもいい", "poder / ter permissão para"]
      ],
      kanji: [
        { k: "魚", read: "さかな・うお (kun) ／ ギョ (on)", mean: "peixe", ex: "魚屋（さかなや）= peixaria" },
        { k: "買", read: "か-う (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" },
        { k: "帰", read: "かえ-る (kun) ／ キ (on)", mean: "voltar / retornar", ex: "家に帰る（いえにかえる）= voltar para casa" },
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe", ex: "母（はは）= minha mãe" }
      ]
    },
    tags: ["bilhete", "família", "comida"]
  },
  {
    id: "rs-004",
    type: "reading_short",
    context: "（パン{屋|や}の ドアに かみが はって あります。）",
    passage: "<div class=\"memo\"><h4>おしらせ</h4><p>この {店|みせ}は いつも {火曜日|かようび}が {休|やす}みです。でも、{今週|こんしゅう}の {火曜日|かようび}（5{月|がつ}{5日|いつか}）は {午前|ごぜん} 9{時|じ}から {午後|ごご} 5{時|じ}まで パンを {売|う}ります。{水曜日|すいようび}（5{月|がつ}{6日|むいか}）は {休|やす}みです。よろしく おねがいします。</p></div>",
    questions: [
      {
        q: "{今週|こんしゅう}、この パン{屋|や}は {何曜日|なんようび}が {休|やす}みですか。",
        options: [
          "{火曜日|かようび}",
          "{水曜日|すいようび}",
          "{火曜日|かようび}と {水曜日|すいようび}",
          "{今週|こんしゅう}は {休|やす}みが ありません。"
        ],
        answer: 1,
        exp: {
          pt: "Nesta semana, em que dia da semana esta padaria está fechada?",
          why: "Embora normalmente feche às terças, o aviso diz que NESTA semana abrirá na terça (今週の 火曜日は … パンを 売ります) e fechará na quarta: 「水曜日（5月6日）は 休みです。」",
          opts: [
            "Errada: terça-feira é o dia de folga habitual (いつも), mas nesta semana estará aberta.",
            "Correta: nesta semana a padaria fechará na quarta-feira, 6 de maio. ✔",
            "Errada: na terça-feira vai vender pão das 9h às 17h.",
            "Errada: haverá folga sim, na quarta-feira."
          ]
        }
      }
    ],
    exp: {
      pt: "(Há um papel colado na porta da padaria.)\nAviso:\nEsta loja normalmente fecha às terças-feiras. Porém, nesta terça-feira (5 de maio) venderemos pão das 9h da manhã às 5h da tarde. Na quarta-feira (6 de maio) estaremos fechados. Contamos com sua compreensão.",
      vocab: [
        ["パン屋（パンや）", "padaria"],
        ["はってあります", "está colado (estado resultante de はる)"],
        ["火曜日（かようび）", "terça-feira"],
        ["休み（やすみ）", "folga / fechado"],
        ["今週（こんしゅう）", "esta semana"],
        ["午前（ごぜん）", "manhã / a.m."],
        ["午後（ごご）", "tarde / p.m."],
        ["売ります（うります）", "vender (forma educada de 売る)"]
      ],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja", ex: "お店（おみせ）= loja" },
        { k: "火", read: "ひ (kun) ／ カ (on)", mean: "fogo / terça", ex: "火曜日（かようび）= terça-feira" },
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água / quarta", ex: "水曜日（すいようび）= quarta-feira" },
        { k: "休", read: "やす-む (kun) ／ キュウ (on)", mean: "descansar / folga", ex: "夏休み（なつやすみ）= férias de verão" }
      ]
    },
    tags: ["aviso", "loja", "dias da semana"]
  },
  {
    id: "rs-005",
    type: "reading_short",
    passage: "{昨日|きのう}、{姉|あね}の たんじょうびの プレゼントを {買|か}いに デパートへ {行|い}きました。{姉|あね}は {赤|あか}い ものが {好|す}きですから、{赤|あか}い かばんを {見|み}ました。でも、8,000{円|えん}で すこし {高|たか}かったです。ですから、3,000{円|えん}の {赤|あか}い マフラーと 500{円|えん}の {小|ちい}さい {花|はな}を {買|か}いました。",
    questions: [
      {
        q: "「{私|わたし}」は {姉|あね}に {何|なに}を {買|か}いましたか。",
        options: [
          "{赤|あか}い かばんと {小|ちい}さい {花|はな}",
          "{赤|あか}い かばんと {赤|あか}い マフラー",
          "{赤|あか}い マフラーと {小|ちい}さい {花|はな}",
          "{赤|あか}い かばんだけ"
        ],
        answer: 2,
        exp: {
          pt: "O que o narrador (\"eu\") comprou para a irmã mais velha?",
          why: "A última frase afirma: 「ですから、3,000円の 赤い マフラーと 500円の 小さい 花を 買いました。」 (Por isso, comprei um cachecol vermelho de 3.000 ienes e uma flor pequena de 500 ienes).",
          opts: [
            "Errada: ele apenas olhou a bolsa vermelha, mas achou cara (8.000 ienes) e não comprou.",
            "Errada: não comprou a bolsa vermelha.",
            "Correta: comprou o cachecol vermelho e a flor pequena. ✔",
            "Errada: não comprou a bolsa vermelha."
          ]
        }
      }
    ],
    exp: {
      pt: "Ontem fui à loja de departamentos comprar um presente de aniversário para minha irmã mais velha. Como ela gosta de coisas vermelhas, olhei uma bolsa vermelha. Mas custava 8.000 ienes e era um pouco cara. Por isso, comprei um cachecol vermelho de 3.000 ienes e uma flor pequena de 500 ienes.",
      vocab: [
        ["昨日（きのう）", "ontem"],
        ["姉（あね）", "irmã mais velha (própria)"],
        ["たんじょうび", "aniversário"],
        ["デパート", "loja de departamentos"],
        ["赤い（あかい）", "vermelho"],
        ["高い（たかい）", "caro / alto"],
        ["マフラー", "cachecol"],
        ["花（はな）", "flor"]
      ],
      kanji: [
        { k: "姉", read: "あね (kun) ／ シ (on)", mean: "irmã mais velha", ex: "お姉さん（おねえさん）= irmã mais velha (de outro)" },
        { k: "赤", read: "あか・あか-い (kun) ／ セキ (on)", mean: "vermelho", ex: "赤い（あかい）= vermelho" },
        { k: "高", read: "たか-い (kun) ／ コウ (on)", mean: "alto / caro", ex: "高い（たかい）= caro" },
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "花見（はなみ）= apreciar flores" }
      ]
    },
    tags: ["compras", "família", "preço"]
  },
  {
    id: "rs-006",
    type: "reading_short",
    context: "（{会社|かいしゃ}で ヤンさんが {見|み}た メール）",
    passage: "<div class=\"memo\"><p>ヤンさん</p><p>こんにちは。さとうです。{昨日|きのう}、ヤンさんに かさを かりました。どうも ありがとう ございました。{今日|きょう}は かぜを ひきましたから、{会社|かいしゃ}を {休|やす}みます。{明日|あした}は {会社|かいしゃ}へ {行|い}きますから、その とき かさを かえします。</p><p style=\"text-align:right\">さとう</p></div>",
    questions: [
      {
        q: "さとうさんは いつ かさを かえしますか。",
        options: [
          "{明日|あした}",
          "{今日|きょう}",
          "{昨日|きのう}",
          "{来週|らいしゅう}"
        ],
        answer: 0,
        exp: {
          pt: "Quando o Sr. Sato vai devolver o guarda-chuva?",
          why: "Sato escreve: 「明日は 会社へ 行きますから、その とき かさを かえします。」 (Amanhã vou à empresa, então nessa hora devolvo o guarda-chuva).",
          opts: [
            "Correta: amanhã (明日), quando for trabalhar. ✔",
            "Errada: hoje ele está faltando ao trabalho por causa de um resfriado (会社を 休みます).",
            "Errada: ontem foi o dia em que ele pegou o guarda-chuva emprestado (かりました).",
            "Errada: o texto não menciona a semana que vem (来週)."
          ]
        }
      }
    ],
    exp: {
      pt: "(E-mail que Yan leu na empresa)\nYan,\nOlá. Aqui é o Sato. Ontem peguei seu guarda-chuva emprestado. Muito obrigado. Hoje peguei um resfriado, então vou faltar à empresa. Amanhã irei à empresa e, nessa hora, devolvo o guarda-chuva.\nSato",
      vocab: [
        ["かさ", "guarda-chuva"],
        ["かりました", "peguei emprestado (passado de かりる)"],
        ["かぜをひく", "pegar resfriado"],
        ["会社を休む（かいしゃをやすむ）", "faltar ao trabalho"],
        ["そのとき", "nessa hora / nessa ocasião"],
        ["かえします", "devolvo (forma educada de かえす)"]
      ],
      kanji: [
        { k: "会", read: "あ-う (kun) ／ カイ (on)", mean: "encontrar / reunião", ex: "会社（かいしゃ）= empresa" },
        { k: "社", read: "やしろ (kun) ／ シャ (on)", mean: "empresa / santuário", ex: "社員（しゃいん）= funcionário" },
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora / este", ex: "今日（きょう）= hoje" },
        { k: "行", read: "い-く (kun) ／ コウ (on)", mean: "ir", ex: "銀行（ぎんこう）= banco" }
      ]
    },
    tags: ["e-mail", "trabalho", "saúde"]
  },
  {
    id: "rs-007",
    type: "reading_short",
    context: "（としょかんで）",
    passage: "<div class=\"memo\"><h4>としょかんの ルール</h4><p>{本|ほん}は {一人|ひとり} 5さつまで、{2週間|にしゅうかん} かりる ことが できます。ざっしは かりる ことが できませんから、としょかんの {中|なか}で {読|よ}んで ください。また、としょかんの {中|なか}で {食|た}べたり {飲|の}んだり しないで ください。</p></div>",
    questions: [
      {
        q: "この としょかんに ついて、{正|ただ}しい ものは どれですか。",
        options: [
          "{本|ほん}は {一人|ひとり} 2さつまで かりる ことが できます。",
          "ざっしは {2週間|にしゅうかん} かりる ことが できます。",
          "としょかんの {中|なか}で お{茶|ちゃ}を {飲|の}んでも いいです。",
          "ざっしは としょかんの {中|なか}で {読|よ}みます。"
        ],
        answer: 3,
        exp: {
          pt: "Sobre esta biblioteca, qual alternativa está correta?",
          why: "O aviso afirma: 「ざっしは かりる ことが できませんから、としょかんの 中で 読んで ください。」 (Como não é possível pegar revistas emprestadas, leia-as dentro da biblioteca).",
          opts: [
            "Errada: pode-se pegar até 5 livros (5さつまで), não 2 livros.",
            "Errada: não é permitido pegar revistas emprestadas (ざっしは かりる ことが できません).",
            "Errada: é proibido comer ou beber dentro da biblioteca (食べたり 飲んだり しないで ください).",
            "Correta: as revistas devem ser lidas dentro da biblioteca. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "(Na biblioteca)\nRegras da biblioteca:\nCada pessoa pode pegar até 5 livros emprestados por 2 semanas. Como não é possível pegar revistas emprestadas, por favor leia-as dentro da biblioteca. Além disso, por favor não coma nem beba dentro da biblioteca.",
      vocab: [
        ["としょかん", "biblioteca"],
        ["一人（ひとり）", "uma pessoa"],
        ["〜さつ", "contador para livros/cadernos"],
        ["2週間（にしゅうかん）", "2 semanas"],
        ["ざっし", "revista"],
        ["〜ことができる", "poder / ser capaz de"],
        ["また", "além disso / também"],
        ["〜たり〜たりする", "fazer coisas como ~ e ~"]
      ],
      kanji: [
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro / origem", ex: "本屋（ほんや）= livraria" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "来週（らいしゅう）= semana que vem" },
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro / meio", ex: "部屋の中（へやのなか）= dentro do quarto" },
        { k: "読", read: "よ-む (kun) ／ ドク (on)", mean: "ler", ex: "読む（よむ）= ler" }
      ]
    },
    tags: ["aviso", "biblioteca", "regras"]
  },
  {
    id: "rs-008",
    type: "reading_short",
    passage: "{先週|せんしゅう}の {土曜日|どようび}、{友達|ともだち}と {山|やま}へ {行|い}きたかったです。でも、{朝|あさ}から {強|つよ}い {雨|あめ}が ふりましたから、{山|やま}へ {行|い}きませんでした。それで、{駅|えき}の {近|ちか}くで えいがを {見|み}ました。えいがの {後|あと}、おいしい ラーメンを {食|た}べて、{家|いえ}へ {帰|かえ}りました。",
    questions: [
      {
        q: "{先週|せんしゅう}の {土曜日|どようび}、「{私|わたし}」は どうして {山|やま}へ {行|い}きませんでしたか。",
        options: [
          "{友達|ともだち}が {来|こ}なかったからです。",
          "{雨|あめ}が ふったからです。",
          "えいがを {見|み}たかったからです。",
          "{時間|じかん}が なかったからです。"
        ],
        answer: 1,
        exp: {
          pt: "Por que o narrador (\"eu\") não foi à montanha no sábado passado?",
          why: "A segunda frase dá o motivo exato com から: 「朝から 強い 雨が ふりましたから、山へ 行きませんでした。」 (Porque choveu forte desde a manhã, não fui à montanha).",
          opts: [
            "Errada: o texto não diz que o amigo faltou.",
            "Correta: porque choveu (forte desde a manhã). ✔",
            "Errada: o cinema foi o plano alternativo por causa da chuva (それで), não o motivo para desistir da montanha.",
            "Errada: o texto não menciona falta de tempo."
          ]
        }
      }
    ],
    exp: {
      pt: "No sábado passado, eu queria ir à montanha com um amigo. Mas choveu forte desde a manhã, então não fomos à montanha. Por isso, assistimos a um filme perto da estação. Depois do filme, comemos um lámen delicioso e voltamos para casa.",
      vocab: [
        ["先週（せんしゅう）", "semana passada"],
        ["土曜日（どようび）", "sábado"],
        ["山（やま）", "montanha"],
        ["強い（つよい）", "forte"],
        ["雨がふる（あめがふる）", "chover"],
        ["それで", "por isso / então"],
        ["えいが", "filme / cinema"],
        ["〜の後（〜のあと）", "depois de ~"]
      ],
      kanji: [
        { k: "山", read: "やま (kun) ／ サン (on)", mean: "montanha", ex: "富士山（ふじさん）= Monte Fuji" },
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "大雨（おおあめ）= chuva forte" },
        { k: "見", read: "み-る (kun) ／ ケン (on)", mean: "ver / assistir", ex: "見る（みる）= ver" },
        { k: "後", read: "あと・うし-ろ (kun) ／ ゴ (on)", mean: "depois / atrás", ex: "午後（ごご）= tarde" }
      ]
    },
    tags: ["fim de semana", "clima", "lazer"]
  },
  {
    id: "rs-009",
    type: "reading_short",
    context: "（{学校|がっこう}の つくえの {上|うえ}で）",
    passage: "<div class=\"memo\"><p>{田中|たなか}さんへ</p><p>{今日|きょう}、{日本語|にほんご}の クラスの {後|あと}、きょうしつで いっしょに かんじを {勉強|べんきょう}しましょう。その {前|まえ}に、{私|わたし}は ゆうびんきょくへ {行|い}って、{国|くに}へ てがみを {出|だ}します。15{分|ふん}ぐらい かかりますから、きょうしつで {待|ま}って いて ください。</p><p style=\"text-align:right\">マリア</p></div>",
    questions: [
      {
        q: "マリアさんは {日本語|にほんご}の クラスの {後|あと}、はじめに どこへ {行|い}きますか。",
        options: [
          "{田中|たなか}さんの {家|いえ}",
          "としょかん",
          "ゆうびんきょく",
          "きょうしつ"
        ],
        answer: 2,
        exp: {
          pt: "Depois da aula de japonês, aonde Maria vai primeiro?",
          why: "Maria diz que quer estudar kanji na sala depois da aula, mas acrescenta: 「その 前に、私は ゆうびんきょくへ 行って、国へ てがみを 出します。」 (Antes disso, vou aos correios enviar uma carta para meu país).",
          opts: [
            "Errada: o bilhete não menciona ir à casa de Tanaka.",
            "Errada: a biblioteca não é mencionada no texto.",
            "Correta: primeiro ela vai aos correios (ゆうびんきょく) enviar uma carta. ✔",
            "Errada: ela vai à sala de aula DEPOIS de passar nos correios (onde Tanaka estará esperando)."
          ]
        }
      }
    ],
    exp: {
      pt: "(Em cima da carteira na escola)\nPara Tanaka,\nHoje, depois da aula de japonês, vamos estudar kanji juntos na sala de aula. Antes disso, vou aos correios enviar uma carta para o meu país. Vai levar cerca de 15 minutos, então por favor fique me esperando na sala de aula.\nMaria",
      vocab: [
        ["つくえ", "escrivaninha / carteira"],
        ["いっしょに", "juntos"],
        ["その前に（そのまえに）", "antes disso"],
        ["ゆうびんきょく", "correios"],
        ["国（くに）", "país"],
        ["てがみを出す（てがみをだす）", "enviar/postar uma carta"],
        ["かかります", "levar (tempo) / custar"],
        ["待っていてください（まっていてください）", "por favor, fique esperando"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes / frente", ex: "午前（ごぜん）= manhã" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "外国（がいこく）= país estrangeiro" },
        { k: "出", read: "だ-す・で-る (kun) ／ シュツ (on)", mean: "sair / enviar / pôr para fora", ex: "出口（でぐち）= saída" },
        { k: "待", read: "ま-つ (kun) ／ タイ (on)", mean: "esperar", ex: "待つ（まつ）= esperar" }
      ]
    },
    tags: ["bilhete", "escola", "estudo"]
  }
);

window.N5BANK.push(
  {
    id: "rs-010",
    type: "reading_short",
    context: "（アパートの いりぐちで）",
    passage: "<div class=\"memo\"><h4>ごみの {日|ひ}</h4><p>だいどころの ごみは {月曜日|げつようび}と {木曜日|もくようび}の {朝|あさ}、8{時|じ}{半|はん}までに {出|だ}して ください。ペットボトルは {水曜日|すいようび}の {朝|あさ}です。{水|みず}で あらってから {出|だ}して ください。{夜|よる}は ごみを {出|だ}さないで ください。</p></div>",
    questions: [
      {
        q: "ペットボトルは いつ {出|だ}しますか。",
        options: [
          "{水曜日|すいようび}の {朝|あさ}",
          "{月曜日|げつようび}の {朝|あさ}",
          "{木曜日|もくようび}の {朝|あさ}",
          "{水曜日|すいようび}の {夜|よる}"
        ],
        answer: 0,
        exp: {
          pt: "Quando se deve colocar as garrafas PET para fora?",
          why: "O aviso afirma claramente: 「ペットボトルは 水曜日の 朝です。」 (Garrafas PET são na quarta-feira de manhã).",
          opts: [
            "Correta: na quarta-feira de manhã (水曜日の 朝). ✔",
            "Errada: segunda-feira de manhã é dia de lixo de cozinha (だいどころの ごみ).",
            "Errada: quinta-feira de manhã também é dia de lixo de cozinha.",
            "Errada: o aviso proíbe colocar lixo à noite (夜は ごみを 出さないで ください)."
          ]
        }
      }
    ],
    exp: {
      pt: "(Na entrada do apartamento)\nDias do lixo:\nColoque o lixo da cozinha até as 8h30 da manhã às segundas e quintas-feiras. Garrafas PET são na quarta-feira de manhã. Por favor, lave-as com água antes de colocar para fora. Por favor, não coloque lixo à noite.",
      vocab: [
        ["アパート", "prédio de apartamentos"],
        ["いりぐち", "entrada"],
        ["ごみ", "lixo"],
        ["だいどころ", "cozinha"],
        ["〜までに", "até (prazo limite)"],
        ["出します（だします）", "colocar para fora / entregar"],
        ["ペットボトル", "garrafa PET"],
        ["あらってから", "depois de lavar (forma て + から)"]
      ],
      kanji: [
        { k: "月", read: "つき (kun) ／ ゲツ・ガツ (on)", mean: "lua / mês / segunda", ex: "月曜日（げつようび）= segunda-feira" },
        { k: "木", read: "き (kun) ／ モク (on)", mean: "árvore / madeira / quinta", ex: "木曜日（もくようび）= quinta-feira" },
        { k: "夜", read: "よる (kun) ／ ヤ (on)", mean: "noite", ex: "今夜（こんや）= esta noite" },
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água", ex: "水（みず）= água" }
      ]
    },
    tags: ["aviso", "apartamento", "rotina"]
  },
  {
    id: "rs-011",
    type: "reading_short",
    passage: "{先月|せんげつ}から {新|あたら}しい {家|いえ}に {住|す}んで います。{前|まえ}の {家|いえ}は {駅|えき}から {歩|ある}いて 5{分|ふん}で、べんりでしたが、すこし うるさかったです。{今|いま}の {家|いえ}は {駅|えき}から バスで 15{分|ふん} かかります。すこし {遠|とお}いですが、しずかで、{近|ちか}くに {大|おお}きい こうえんが ありますから、{好|す}きです。",
    questions: [
      {
        q: "{新|あたら}しい {家|いえ}は どんな {家|いえ}ですか。",
        options: [
          "{駅|えき}に {近|ちか}くて、べんりな {家|いえ}です。",
          "{駅|えき}から {歩|ある}いて 5{分|ふん}ですが、うるさい {家|いえ}です。",
          "{駅|えき}から {遠|とお}くて、{大|おお}きい こうえんが ありません。",
          "{駅|えき}から すこし {遠|とお}いですが、しずかな {家|いえ}です。"
        ],
        answer: 3,
        exp: {
          pt: "Como é a casa nova?",
          why: "Sobre a casa atual (今の 家), o texto diz: 「すこし 遠いですが、しずかで、近くに 大きい こうえんが ありますから、好きです。」 (É um pouco longe, mas é silenciosa e há um parque grande perto, por isso gosto dela).",
          opts: [
            "Errada: a casa que era perto da estação e conveniente era a casa anterior (前の 家).",
            "Errada: 5 minutos a pé e barulhenta era a casa anterior.",
            "Errada: há sim um parque grande perto da casa nova (近くに 大きい こうえんが あります).",
            "Correta: é um pouco longe da estação (15 min de ônibus), mas é silenciosa. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "Desde o mês passado estou morando em uma casa nova. A casa anterior ficava a 5 minutos a pé da estação e era conveniente, mas um pouco barulhenta. A casa atual fica a 15 minutos de ônibus da estação. É um pouco longe, mas é silenciosa e há um parque grande por perto, então eu gosto dela.",
      vocab: [
        ["先月（せんげつ）", "mês passado"],
        ["住んでいます（すんでいます）", "estou morando (estado de 住む)"],
        ["歩いて（あるいて）", "a pé / andando"],
        ["べんり", "conveniente / prático (adjetivo-な)"],
        ["うるさい", "barulhento"],
        ["遠い（とおい）", "longe / distante"],
        ["しずか", "silencioso / tranquilo (adjetivo-な)"],
        ["こうえん", "parque"]
      ],
      kanji: [
        { k: "新", read: "あたら-しい (kun) ／ シン (on)", mean: "novo", ex: "新聞（しんぶん）= jornal" },
        { k: "住", read: "す-む (kun) ／ ジュウ (on)", mean: "morar / residir", ex: "住む（すむ）= morar" },
        { k: "歩", read: "ある-く (kun) ／ ホ (on)", mean: "andar / caminhar", ex: "歩く（あるく）= andar" },
        { k: "遠", read: "とお-い (kun) ／ エン (on)", mean: "longe", ex: "遠い（とおい）= distante" }
      ]
    },
    tags: ["casa", "transporte", "adjetivos"]
  },
  {
    id: "rs-012",
    type: "reading_short",
    context: "（キムさんが もらった メール）",
    passage: "<div class=\"memo\"><p>キムさん</p><p>{今週|こんしゅう}の {土曜日|どようび}、いっしょに {晩|ばん}ごはんを {食|た}べませんか。{駅|えき}の {北口|きたぐち}の {近|ちか}くに おいしい {日本|にほん}りょうりの {店|みせ}が あります。6{時|じ}に {北口|きたぐち}で {会|あ}いましょう。あ、{私|わたし}の しごとは 5{時|じ}45{分|ふん}に おわりますから、6{時|じ}15{分|ふん}に しましょう。</p><p style=\"text-align:right\">{山田|やまだ}</p></div>",
    questions: [
      {
        q: "{二人|ふたり}は {何時|なんじ}に どこで {会|あ}いますか。",
        options: [
          "6{時|じ}に {駅|えき}の {北口|きたぐち}",
          "6{時|じ}15{分|ふん}に {駅|えき}の {北口|きたぐち}",
          "5{時|じ}45{分|ふん}に {日本|にほん}りょうりの {店|みせ}",
          "6{時|じ}15{分|ふん}に {日本|にほん}りょうりの {店|みせ}"
        ],
        answer: 1,
        exp: {
          pt: "A que horas e onde os dois vão se encontrar?",
          why: "Yamada primeiro propõe 「6時に 北口で 会いましょう」, mas logo corrige o horário: 「あ、私の しごとは 5時45分に おわりますから、6時15分に しましょう。」 (Ah, meu trabalho termina às 5h45, então vamos marcar às 6h15).",
          opts: [
            "Errada: às 6h foi a primeira ideia, corrigida para 6h15 porque o trabalho acaba às 5h45.",
            "Correta: o encontro ficou marcado para as 6h15 na saída norte da estação. ✔",
            "Errada: 5h45 é o horário em que termina o trabalho de Yamada, e o encontro é na saída norte, não no restaurante.",
            "Errada: o horário está certo (6h15), mas o local de encontro é a saída norte (北口), não o restaurante."
          ]
        }
      }
    ],
    exp: {
      pt: "(E-mail que Kim recebeu)\nKim,\nVamos jantar juntos neste sábado? Perto da saída norte da estação há um restaurante de comida japonesa delicioso. Vamos nos encontrar às 6h na saída norte. Ah, meu trabalho termina às 5h45, então vamos marcar para as 6h15.\nYamada",
      vocab: [
        ["〜ませんか", "vamos ~? (convite polido)"],
        ["北口（きたぐち）", "saída norte (da estação)"],
        ["日本りょうり（にほんりょうり）", "culinária japonesa"],
        ["会いましょう（あいましょう）", "vamos nos encontrar"],
        ["しごと", "trabalho"],
        ["おわります", "termina (forma educada de おわる)"],
        ["〜にしましょう", "vamos escolher / marcar ~"]
      ],
      kanji: [
        { k: "北", read: "きた (kun) ／ ホク (on)", mean: "norte", ex: "北口（きたぐち）= saída norte" },
        { k: "口", read: "くち (kun) ／ コウ (on)", mean: "boca / saída / entrada", ex: "入口（いりぐち）= entrada" },
        { k: "食", read: "た-べる (kun) ／ ショク (on)", mean: "comer / comida", ex: "食べ物（たべもの）= comida" },
        { k: "分", read: "わ-かる (kun) ／ フン・プン (on)", mean: "minuto / entender", ex: "15分（じゅうごふん）= 15 minutos" }
      ]
    },
    tags: ["e-mail", "encontro", "horário"]
  },
  {
    id: "rs-013",
    type: "reading_short",
    context: "（{会社|かいしゃ}の しょくどうで）",
    passage: "<div class=\"memo\"><h4>おしらせ</h4><p>{昼|ひる}ごはんの {時間|じかん}は 11{時|じ}{半|はん}から {午後|ごご} 2{時|じ}までです。{今日|きょう}の ランチは 600{円|えん}で、コーヒーも いっしょに {飲|の}む ことが できます。{食|た}べた {後|あと}、おさらと コップは でぐちの となりに {持|も}って {行|い}って ください。</p></div>",
    questions: [
      {
        q: "この しょくどうに ついて、{正|ただ}しい ものは どれですか。",
        options: [
          "{午後|ごご} 3{時|じ}に {昼|ひる}ごはんを {食|た}べる ことが できます。",
          "{今日|きょう}の ランチでは コーヒーを {飲|の}む ことが できません。",
          "{食|た}べた {後|あと}、おさらを でぐちの となりに {持|も}って {行|い}きます。",
          "{昼|ひる}ごはんは 11{時|じ}から はじまります。"
        ],
        answer: 2,
        exp: {
          pt: "Sobre este refeitório, qual alternativa está correta?",
          why: "O aviso pede: 「食べた 後、おさらと コップは でぐちの となりに 持って 行って ください。」 (Depois de comer, leve o prato e o copo para o lado da saída).",
          opts: [
            "Errada: o almoço vai apenas até as 14h (午後 2時まで), não até as 15h.",
            "Errada: o almoço de hoje de 600 ienes inclui café (コーヒーも いっしょに 飲む ことが できます).",
            "Correta: após comer, deve-se levar o prato para o lado da saída. ✔",
            "Errada: o almoço começa às 11h30 (11時半から), não às 11h."
          ]
        }
      }
    ],
    exp: {
      pt: "(No refeitório da empresa)\nAviso:\nO horário do almoço é das 11h30 às 2h da tarde. O almoço de hoje custa 600 ienes e você também pode tomar café junto. Depois de comer, por favor leve o prato e o copo para o lado da saída.",
      vocab: [
        ["しょくどう", "refeitório / cantina"],
        ["昼ごはん（ひるごはん）", "almoço"],
        ["ランチ", "almoço / prato executivo"],
        ["おさら", "prato"],
        ["コップ", "copo"],
        ["でぐち", "saída"],
        ["となり", "ao lado / vizinho"],
        ["持って行く（もっていく）", "levar"]
      ],
      kanji: [
        { k: "昼", read: "ひる (kun) ／ チュウ (on)", mean: "meio-dia / almoço", ex: "昼休み（ひるやすみ）= intervalo de almoço" },
        { k: "円", read: "まる-い (kun) ／ エン (on)", mean: "iene / círculo", ex: "600円（ろっぴゃくえん）= 600 ienes" },
        { k: "飲", read: "の-む (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" },
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午後（ごご）= tarde / p.m." }
      ]
    },
    tags: ["aviso", "trabalho", "comida"]
  },
  {
    id: "rs-014",
    type: "reading_short",
    passage: "{私|わたし}の {家|いえ}には ポチという {小|ちい}さい {白|しろ}い いぬが います。{月曜日|げつようび}から {土曜日|どようび}までは、{毎朝|まいあさ} {弟|おとうと}が {学校|がっこう}へ {行|い}く {前|まえ}に こうえんで ポチと さんぽを します。でも、{日曜日|にちようび}は {弟|おとうと}が おそくまで ねますから、{私|わたし}が ポチと さんぽを します。",
    questions: [
      {
        q: "{日曜日|にちようび}、だれが いぬと さんぽを しますか。",
        options: [
          "「{私|わたし}」",
          "{弟|おとうと}",
          "「{私|わたし}」と {弟|おとうと}",
          "だれも さんぽを しません。"
        ],
        answer: 0,
        exp: {
          pt: "Aos domingos, quem passeia com o cachorro?",
          why: "A última frase esclarece: 「でも、日曜日は 弟が おそくまで ねますから、私が ポチと さんぽを します。」 (Mas aos domingos meu irmão mais novo dorme até tarde, então EU passeio com o Pochi).",
          opts: [
            "Correta: aos domingos é o narrador (「私」) quem passeia com o cachorro. ✔",
            "Errada: o irmão mais novo passeia de segunda a sábado, mas no domingo dorme até tarde.",
            "Errada: eles não passeiam juntos no domingo; o irmão está dormindo.",
            "Errada: o narrador passeia com o cachorro no domingo."
          ]
        }
      }
    ],
    exp: {
      pt: "Na minha casa há um cachorro pequeno e branco chamado Pochi. De segunda a sábado, todas as manhãs, meu irmão mais novo passeia com o Pochi no parque antes de ir para a escola. Mas aos domingos meu irmão dorme até tarde, então eu passeio com o Pochi.",
      vocab: [
        ["〜という", "chamado ~"],
        ["白い（しろい）", "branco"],
        ["いぬ", "cachorro"],
        ["毎朝（まいあさ）", "todas as manhãs"],
        ["弟（おとうと）", "irmão mais novo (próprio)"],
        ["さんぽをする", "passear / caminhar"],
        ["おそくまで", "até tarde"],
        ["ねます", "dorme (forma educada de ねる)"]
      ],
      kanji: [
        { k: "小", read: "ちい-さい (kun) ／ ショウ (on)", mean: "pequeno", ex: "小さい（ちいさい）= pequeno" },
        { k: "白", read: "しろ・しろ-い (kun) ／ ハク (on)", mean: "branco", ex: "白い（しろい）= branco" },
        { k: "弟", read: "おとうと (kun) ／ テイ (on)", mean: "irmão mais novo", ex: "弟（おとうと）= meu irmão mais novo" },
        { k: "土", read: "つち (kun) ／ ド (on)", mean: "terra / sábado", ex: "土曜日（どようび）= sábado" }
      ]
    },
    tags: ["família", "animais", "rotina"]
  },
  {
    id: "rs-015",
    type: "reading_short",
    context: "（{会社|かいしゃ}の つくえの {上|うえ}で）",
    passage: "<div class=\"memo\"><p>リーさん</p><p>2{時|じ}ごろ、さくら{会社|かいしゃ}の もりさんから でんわが ありました。「{来週|らいしゅう}の しごとに ついて {話|はな}したいです」と {言|い}いました。{今日|きょう}の 5{時|じ}までに、もりさんに でんわを かけて ください。でんわばんごうは でんわの となりの {白|しろ}い かみに {書|か}いて あります。</p><p style=\"text-align:right\">すずき</p></div>",
    questions: [
      {
        q: "リーさんは この メモを {見|み}て、{何|なに}を しますか。",
        options: [
          "{来週|らいしゅう}、さくら{会社|かいしゃ}へ {行|い}きます。",
          "すずきさんに でんわを かけます。",
          "{白|しろ}い かみに でんわばんごうを {書|か}きます。",
          "{今日|きょう}の 5{時|じ}までに もりさんに でんわを かけます。"
        ],
        answer: 3,
        exp: {
          pt: "Ao ver este bilhete, o que Lee vai fazer?",
          why: "Suzuki pede diretamente: 「今日の 5時までに、もりさんに でんわを かけて ください。」 (Por favor, ligue para o Sr. Mori até as 5h de hoje).",
          opts: [
            "Errada: o bilhete não diz para ir à empresa Sakura na semana que vem.",
            "Errada: Suzuki foi quem deixou o recado; quem ligou e espera retorno é Mori.",
            "Errada: o número de telefone JÁ está escrito no papel branco (書いて あります).",
            "Correta: Lee deve ligar para Mori até as 5h de hoje. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "(Em cima da mesa na empresa)\nLee,\nPor volta das 2h, houve uma ligação do Sr. Mori, da empresa Sakura. Ele disse: \"Quero conversar sobre o trabalho da semana que vem.\" Por favor, ligue para o Sr. Mori até as 5h de hoje. O número de telefone está escrito no papel branco ao lado do telefone.\nSuzuki",
      vocab: [
        ["でんわがある", "haver uma ligação"],
        ["〜について", "sobre / a respeito de"],
        ["でんわをかける", "fazer uma ligação / telefonar"],
        ["でんわばんごう", "número de telefone"],
        ["かみ", "papel"],
        ["書いてあります（かいてあります）", "está escrito (estado resultante)"]
      ],
      kanji: [
        { k: "来", read: "く-る (kun) ／ ライ (on)", mean: "vir / próximo", ex: "来週（らいしゅう）= semana que vem" },
        { k: "話", read: "はな-す (kun) ／ ワ (on)", mean: "falar / conversar", ex: "電話（でんわ）= telefone" },
        { k: "言", read: "い-う (kun) ／ ゲン (on)", mean: "dizer", ex: "言葉（ことば）= palavra" },
        { k: "書", read: "か-く (kun) ／ ショ (on)", mean: "escrever", ex: "辞書（じしょ）= dicionário" }
      ]
    },
    tags: ["bilhete", "trabalho", "telefone"]
  },
  {
    id: "rs-016",
    type: "reading_short",
    context: "（びょういんの いりぐちで）",
    passage: "<div class=\"memo\"><h4>びょういんの {時間|じかん}</h4><p>{午前|ごぜん} 9{時|じ}〜12{時|じ} ／ {午後|ごご} 2{時|じ}〜6{時|じ}</p><p>{木曜日|もくようび}と {日曜日|にちようび}は {休|やす}みです。{土曜日|どようび}は {午前|ごぜん}だけ あいて います。{午後|ごご}は {休|やす}みです。12{時|じ}から 2{時|じ}までは {昼休|ひるやす}みです。よろしく おねがいします。</p></div>",
    questions: [
      {
        q: "この びょういんは いつ あいて いますか。",
        options: [
          "{木曜日|もくようび}の {午前|ごぜん} 10{時|じ}",
          "{土曜日|どようび}の {午前|ごぜん} 10{時|じ}",
          "{土曜日|どようび}の {午後|ごご} 3{時|じ}",
          "{火曜日|かようび}の {午後|ごご} 1{時|じ}"
        ],
        answer: 1,
        exp: {
          pt: "Quando esta clínica/hospital está aberta?",
          why: "O aviso informa que o expediente da manhã é das 9h às 12h e que 「土曜日は 午前だけ あいて います。」 (Aos sábados fica aberto somente de manhã). Portanto, sábado às 10h está aberto.",
          opts: [
            "Errada: quinta-feira é dia de folga (木曜日と 日曜日は 休みです).",
            "Correta: sábado de manhã, entre 9h e 12h, está aberto. ✔",
            "Errada: sábado à tarde é fechado (午後は 休みです).",
            "Errada: das 12h às 14h (incluindo 13h) é intervalo de almoço (昼休みです)."
          ]
        }
      }
    ],
    exp: {
      pt: "(Na entrada do hospital/clínica)\nHorário do hospital:\nManhã: 9h às 12h ／ Tarde: 14h às 18h\nQuintas-feiras e domingos são fechados. Aos sábados abrimos somente pela manhã. À tarde é fechado. Das 12h às 14h é intervalo de almoço. Contamos com sua compreensão.",
      vocab: [
        ["びょういん", "hospital / clínica"],
        ["午前（ごぜん）", "manhã / a.m."],
        ["午後（ごご）", "tarde / p.m."],
        ["〜だけ", "apenas / somente"],
        ["あいています", "está aberto (estado de あく)"],
        ["昼休み（ひるやすみ）", "intervalo de almoço"]
      ],
      kanji: [
        { k: "木", read: "き (kun) ／ モク (on)", mean: "árvore / quinta", ex: "木曜日（もくようび）= quinta-feira" },
        { k: "日", read: "ひ・か (kun) ／ ニチ (on)", mean: "sol / dia / domingo", ex: "日曜日（にちようび）= domingo" },
        { k: "昼", read: "ひる (kun) ／ チュウ (on)", mean: "meio-dia", ex: "昼休み（ひるやすみ）= intervalo de almoço" },
        { k: "休", read: "やす-む (kun) ／ キュウ (on)", mean: "descansar / folga", ex: "休み（やすみ）= folga / fechado" }
      ]
    },
    tags: ["aviso", "saúde", "horário"]
  },
  {
    id: "rs-017",
    type: "reading_short",
    passage: "{私|わたし}は 3かげつ {前|まえ}から ピアノを ならって います。{毎日|まいにち} {夜|よる}、{家|いえ}で 30{分|ぷん} れんしゅうします。それから、{毎週|まいしゅう} {木曜日|もくようび}の {夕方|ゆうがた}に {先生|せんせい}の {家|いえ}へ {行|い}きます。ピアノは まだ むずかしいですが、{来年|らいねん}までに {好|す}きな {日本|にほん}の うたを ひきたいです。",
    questions: [
      {
        q: "「{私|わたし}」は {一週間|いっしゅうかん}に {何回|なんかい} {先生|せんせい}の {家|いえ}へ {行|い}きますか。",
        options: [
          "{毎日|まいにち}",
          "{2回|にかい}",
          "{1回|いっかい}",
          "{3回|さんかい}"
        ],
        answer: 2,
        exp: {
          pt: "Quantas vezes por semana o narrador (\"eu\") vai à casa da professora?",
          why: "O texto diz: 「毎週 木曜日の 夕方に 先生の 家へ 行きます。」 (Toda semana, na quinta-feira ao entardecer, vou à casa da professora). Ou seja, 1 vez por semana.",
          opts: [
            "Errada: todos os dias (毎日) ele pratica em casa por 30 minutos, não na casa da professora.",
            "Errada: o texto menciona apenas quinta-feira, não 2 vezes.",
            "Correta: vai toda quinta-feira, ou seja, 1 vez por semana (1回). ✔",
            "Errada: o número 3 aparece em \"3 meses atrás\" (3かげつ 前), não na frequência semanal."
          ]
        }
      }
    ],
    exp: {
      pt: "Estou aprendendo piano há 3 meses. Todas as noites eu pratico por 30 minutos em casa. Além disso, toda quinta-feira no fim da tarde vou à casa da professora. Piano ainda é difícil, mas quero conseguir tocar minha música japonesa favorita até o ano que vem.",
      vocab: [
        ["〜かげつ", "contador para meses (duração)"],
        ["ならっています", "estou aprendendo (com professor)"],
        ["れんしゅうします", "pratico"],
        ["毎週（まいしゅう）", "toda semana"],
        ["夕方（ゆうがた）", "fim da tarde / entardecer"],
        ["まだ", "ainda"],
        ["うた", "canção / música"],
        ["ひきたい", "quero tocar (instrumento de corda/teclado, de ひく)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎週（まいしゅう）= toda semana" },
        { k: "夕", read: "ゆう (kun)", mean: "entardecer", ex: "夕方（ゆうがた）= fim da tarde" },
        { k: "年", read: "とし (kun) ／ ネン (on)", mean: "ano", ex: "来年（らいねん）= ano que vem" },
        { k: "好", read: "す-き (kun) ／ コウ (on)", mean: "gostar", ex: "好き（すき）= gostar / favorito" }
      ]
    },
    tags: ["hobbies", "música", "frequência"]
  },
  {
    id: "rs-018",
    type: "reading_short",
    context: "（アンナさんから たかはしさんへの メール）",
    passage: "<div class=\"memo\"><p>たかはしさん</p><p>おげんきですか。{先週|せんしゅう}の {日曜日|にちようび}、かぞくと きょうとへ {行|い}きました。{古|ふる}い おてらが とても きれいで、しゃしんを たくさん とりました。{来週|らいしゅう}の {月曜日|げつようび}、{学校|がっこう}へ しゃしんと きょうとの お{茶|ちゃ}を {持|も}って {行|い}きます。いっしょに しゃしんを {見|み}ましょう。</p><p style=\"text-align:right\">アンナ</p></div>",
    questions: [
      {
        q: "アンナさんは {来週|らいしゅう}の {月曜日|げつようび}、{学校|がっこう}へ {何|なに}を {持|も}って {行|い}きますか。",
        options: [
          "しゃしんと お{茶|ちゃ}",
          "しゃしんだけ",
          "お{茶|ちゃ}と おかし",
          "カメラと お{茶|ちゃ}"
        ],
        answer: 0,
        exp: {
          pt: "O que Anna vai levar para a escola na segunda-feira que vem?",
          why: "Anna escreve claramente: 「来週の 月曜日、学校へ しゃしんと きょうとの お茶を 持って 行きます。」 (Na segunda-feira que vem, vou levar as fotos e o chá de Kyoto para a escola).",
          opts: [
            "Correta: ela vai levar as fotos e o chá de Kyoto. ✔",
            "Errada: além das fotos, ela também vai levar chá (お茶).",
            "Errada: o texto não menciona doces/lanches (おかし).",
            "Errada: ela vai levar as fotos (しゃしん), não uma câmera."
          ]
        }
      }
    ],
    exp: {
      pt: "(E-mail de Anna para Takahashi)\nTakahashi,\nComo você está? No domingo passado fui a Kyoto com minha família. Os templos antigos eram muito bonitos e tiramos muitas fotos. Na segunda-feira que vem, vou levar as fotos e chá de Kyoto para a escola. Vamos ver as fotos juntos.\nAnna",
      vocab: [
        ["おげんきですか", "como você está?"],
        ["かぞく", "família"],
        ["古い（ふるい）", "antigo / velho (coisas)"],
        ["おてら", "templo budista"],
        ["しゃしんをとる", "tirar foto"],
        ["たくさん", "muitos / bastante"],
        ["お茶（おちゃ）", "chá (verde)"]
      ],
      kanji: [
        { k: "古", read: "ふる-い (kun) ／ コ (on)", mean: "antigo / velho", ex: "古い（ふるい）= antigo" },
        { k: "茶", read: "チャ (on)", mean: "chá", ex: "お茶（おちゃ）= chá verde" },
        { k: "学", read: "まな-ぶ (kun) ／ ガク (on)", mean: "estudar / escola", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" }
      ]
    },
    tags: ["e-mail", "viagem", "escola"]
  }
);

window.N5BANK.push(
  {
    id: "rs-019",
    type: "reading_short",
    context: "（プールの いりぐちで）",
    passage: "<div class=\"memo\"><h4>プールの お{金|かね}</h4><p>{大人|おとな} 400{円|えん} ／ {子|こ}ども 200{円|えん}</p><p>プールに {入|はい}る ときは、ぼうしを かぶって ください。ぼうしを {持|も}って いない {人|ひと}は、いりぐちで 100{円|えん}で かりる ことが できます。プールに {入|はい}る {前|まえ}に シャワーを あびて ください。</p></div>",
    questions: [
      {
        q: "ぼうしを {持|も}って いない {大人|おとな}は、ぜんぶで いくら はらいますか。",
        options: [
          "300{円|えん}",
          "400{円|えん}",
          "600{円|えん}",
          "500{円|えん}"
        ],
        answer: 3,
        exp: {
          pt: "Quanto paga no total um adulto que não tem touca?",
          why: "A entrada para adulto custa 400 ienes (大人 400円) e quem não tem touca pode alugar uma na entrada por 100 ienes (ぼうしを 持って いない 人は、いりぐちで 100円で かりる ことが できます). Total: 400 + 100 = 500 ienes.",
          opts: [
            "Errada: 300 ienes seria o total de uma criança (200) + aluguel da touca (100).",
            "Errada: 400 ienes é o preço de um adulto que já tem touca.",
            "Errada: 600 ienes não corresponde à soma de adulto (400) + touca (100).",
            "Correta: 400 ienes (entrada de adulto) + 100 ienes (aluguel da touca) = 500 ienes. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "(Na entrada da piscina)\nPreços da piscina:\nAdulto: 400 ienes ／ Criança: 200 ienes\nAo entrar na piscina, por favor use touca. Quem não tiver touca pode alugar uma na entrada por 100 ienes. Por favor, tome banho de chuveiro antes de entrar na piscina.",
      vocab: [
        ["プール", "piscina"],
        ["お金（おかね）", "dinheiro / valor"],
        ["大人（おとな）", "adulto"],
        ["子ども（こども）", "criança"],
        ["ぼうしをかぶる", "usar chapéu / touca"],
        ["シャワーをあびる", "tomar banho de chuveiro"],
        ["ぜんぶで", "ao todo / no total"],
        ["はらいます", "pagar (forma educada de はらう)"]
      ],
      kanji: [
        { k: "大", read: "おお-きい (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大人（おとな）= adulto" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "大人（おとな）= adulto (leitura especial)" },
        { k: "子", read: "こ (kun) ／ シ (on)", mean: "criança / filho", ex: "子ども（こども）= criança" },
        { k: "入", read: "はい-る・い-れる (kun) ／ ニュウ (on)", mean: "entrar / colocar", ex: "入口（いりぐち）= entrada" }
      ]
    },
    tags: ["aviso", "esporte", "preço"]
  },
  {
    id: "rs-020",
    type: "reading_short",
    passage: "{私|わたし}は {日本|にほん}へ {来|く}る {前|まえ}、ぜんぜん りょうりを しませんでした。いつも レストランや コンビニで {食|た}べ{物|もの}を {買|か}って いました。でも、{今|いま}は {毎日|まいにち} {家|いえ}で りょうりを します。{安|やす}くて、とても {楽|たの}しいからです。{昨日|きのう}は カレーを {作|つく}って、となりの {部屋|へや}の {友達|ともだち}にも あげました。",
    questions: [
      {
        q: "「{私|わたし}」は {今|いま}、どうして {家|いえ}で りょうりを しますか。",
        options: [
          "{家|いえ}の {近|ちか}くに コンビニが ないからです。",
          "{安|やす}くて、{楽|たの}しいからです。",
          "レストランの りょうりが おいしくないからです。",
          "となりの {友達|ともだち}に あげたいからです。"
        ],
        answer: 1,
        exp: {
          pt: "Por que o narrador (\"eu\") cozinha em casa agora?",
          why: "Logo após dizer que cozinha em casa todos os dias, o texto dá o motivo com 〜からです: 「安くて、とても 楽しいからです。」 (Porque é barato e muito divertido).",
          opts: [
            "Errada: o texto não diz que não há loja de conveniência perto de casa.",
            "Correta: porque cozinhar em casa é barato e divertido (安くて、とても 楽しいからです). ✔",
            "Errada: o texto não afirma que a comida de restaurante seja ruim.",
            "Errada: dar curry ao amigo vizinho foi algo que fez ontem, não o motivo de cozinhar todo dia."
          ]
        }
      }
    ],
    exp: {
      pt: "Antes de vir para o Japão, eu não cozinhava nada. Sempre comprava comida em restaurantes ou lojas de conveniência. Mas agora cozinho em casa todos os dias. É porque é barato e muito divertido. Ontem fiz curry e também dei um pouco para um amigo do quarto ao lado.",
      vocab: [
        ["ぜんぜん〜ない", "nada / de jeito nenhum"],
        ["りょうりをする", "cozinhar"],
        ["コンビニ", "loja de conveniência"],
        ["食べ物（たべもの）", "comida"],
        ["安い（やすい）", "barato"],
        ["楽しい（たのしい）", "divertido"],
        ["作って（つくって）", "fazendo / preparando (forma て de 作る)"],
        ["部屋（へや）", "quarto / cômodo"]
      ],
      kanji: [
        { k: "安", read: "やす-い (kun) ／ アン (on)", mean: "barato / calmo", ex: "安い（やすい）= barato" },
        { k: "楽", read: "たの-しい (kun) ／ ラク・ガク (on)", mean: "divertido / música", ex: "音楽（おんがく）= música" },
        { k: "作", read: "つく-る (kun) ／ サク (on)", mean: "fazer / criar", ex: "作文（さくぶん）= redação" },
        { k: "物", read: "もの (kun) ／ ブツ・モツ (on)", mean: "coisa / objeto", ex: "食べ物（たべもの）= comida" }
      ]
    },
    tags: ["comida", "rotina", "motivo"]
  },
  {
    id: "rs-021",
    type: "reading_short",
    context: "（{日本語|にほんご}の {学校|がっこう}で）",
    passage: "<div class=\"memo\"><p>みなさんへ</p><p>{来週|らいしゅう}の {金曜日|きんようび}、クラスの {後|あと}で 102の きょうしつで パーティーを します。ジュースと お{茶|ちゃ}は {学校|がっこう}が {買|か}いますから、{持|も}って {来|こ}なくても いいです。みなさんは、{国|くに}の {食|た}べ{物|もの}か おかしを {一|ひと}つ {持|も}って {来|き}て ください。</p><p style=\"text-align:right\">はやし</p></div>",
    questions: [
      {
        q: "{学生|がくせい}は パーティーに {何|なに}を {持|も}って {行|い}きますか。",
        options: [
          "ジュースと お{茶|ちゃ}",
          "お{茶|ちゃ}と おかし",
          "{国|くに}の {食|た}べ{物|もの}か おかし",
          "{何|なに}も {持|も}って {行|い}きません。"
        ],
        answer: 2,
        exp: {
          pt: "O que os estudantes vão levar para a festa?",
          why: "O bilhete instrui: 「みなさんは、国の 食べ物か おかしを 一つ 持って 来て ください。」 (Vocês, por favor, tragam uma comida do seu país ou um doce/lanche).",
          opts: [
            "Errada: a escola vai comprar suco e chá, então não é preciso trazer (持って 来なくても いいです).",
            "Errada: chá não precisa levar, pois a escola providenciará.",
            "Correta: cada aluno deve levar uma comida do seu país ou um doce/lanche. ✔",
            "Errada: os alunos precisam levar comida ou doce, não ir de mãos vazias."
          ]
        }
      }
    ],
    exp: {
      pt: "(Na escola de japonês)\nPara todos,\nNa sexta-feira da semana que vem, depois da aula, faremos uma festa na sala 102. Como a escola vai comprar suco e chá, não precisam trazer. Vocês, por favor, tragam uma comida do seu país ou um doce/lanche.\nHayashi",
      vocab: [
        ["みなさん", "todos / pessoal"],
        ["パーティー", "festa"],
        ["〜なくてもいい", "não precisa ~"],
        ["〜か〜", "~ ou ~"],
        ["おかし", "doces / salgadinhos / lanches"],
        ["一つ（ひとつ）", "um (contador geral)"]
      ],
      kanji: [
        { k: "一", read: "ひと-つ (kun) ／ イチ (on)", mean: "um", ex: "一つ（ひとつ）= um" },
        { k: "金", read: "かね (kun) ／ キン (on)", mean: "ouro / sexta", ex: "金曜日（きんようび）= sexta-feira" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "国（くに）= país" },
        { k: "生", read: "い-きる (kun) ／ セイ (on)", mean: "vida / nascer / aluno", ex: "学生（がくせい）= estudante" }
      ]
    },
    tags: ["bilhete", "escola", "festa"]
  },
  {
    id: "rs-022",
    type: "reading_short",
    context: "（ふくの {店|みせ}の {前|まえ}で）",
    passage: "<div class=\"memo\"><h4>{夏|なつ}の セール</h4><p>7{月|がつ}{1日|ついたち}から 7{月|がつ}{10日|とおか}まで、この {店|みせ}の シャツは ぜんぶ 1,000{円|えん} {安|やす}く なります。また、この {間|あいだ}に シャツを 2まい {買|か}った {人|ひと}には、{小|ちい}さい かばんを {一|ひと}つ あげます。ぜひ {来|き}て ください。</p></div>",
    questions: [
      {
        q: "{小|ちい}さい かばんを もらう ことが できる {人|ひと}は だれですか。",
        options: [
          "7{月|がつ}{1日|ついたち}から {10日|とおか}の {間|あいだ}に シャツを 2まい {買|か}った {人|ひと}",
          "7{月|がつ}{1日|ついたち}から {10日|とおか}の {間|あいだ}に シャツを 1まい {買|か}った {人|ひと}",
          "7{月|がつ}{11日|じゅういちにち}に シャツを 2まい {買|か}った {人|ひと}",
          "この {店|みせ}へ {来|き}た {人|ひと} みんな"
        ],
        answer: 0,
        exp: {
          pt: "Quem pode ganhar a bolsa pequena?",
          why: "O aviso diz: 「7月1日から 7月10日まで… また、この 間に シャツを 2まい 買った 人には、小さい かばんを 一つ あげます。」 (De 1 a 10 de julho... Além disso, quem comprar 2 camisas durante esse período ganhará uma bolsa pequena).",
          opts: [
            "Correta: quem comprar 2 camisas entre 1 e 10 de julho ganha a bolsa pequena. ✔",
            "Errada: é preciso comprar 2 camisas (2まい), não apenas 1.",
            "Errada: dia 11 de julho já é depois do fim da promoção (que vai até 10 de julho).",
            "Errada: não é para todos que visitam a loja; é necessário comprar 2 camisas durante a promoção."
          ]
        }
      }
    ],
    exp: {
      pt: "(Em frente à loja de roupas)\nPromoção de verão:\nDe 1º a 10 de julho, todas as camisas desta loja ficarão 1.000 ienes mais baratas. Além disso, para quem comprar 2 camisas durante esse período, daremos uma bolsa pequena. Venham nos visitar!",
      vocab: [
        ["ふく", "roupa"],
        ["夏（なつ）", "verão"],
        ["セール", "promoção / liquidação"],
        ["ぜんぶ", "tudo / todos"],
        ["安くなります（やすくなります）", "fica mais barato"],
        ["この間（このあいだ）", "durante esse período"],
        ["〜まい", "contador para objetos finos/planos (camisas, papel)"],
        ["ぜひ", "sem falta / com certeza (em convites)"]
      ],
      kanji: [
        { k: "夏", read: "なつ (kun) ／ カ (on)", mean: "verão", ex: "夏休み（なつやすみ）= férias de verão" },
        { k: "十", read: "とお (kun) ／ ジュウ (on)", mean: "dez", ex: "10日（とおか）= dia 10" },
        { k: "間", read: "あいだ・ま (kun) ／ カン (on)", mean: "intervalo / entre", ex: "時間（じかん）= tempo" },
        { k: "千", read: "ち (kun) ／ セン (on)", mean: "mil", ex: "1,000円（せんえん）= 1.000 ienes" }
      ]
    },
    tags: ["aviso", "compras", "datas"]
  },
  {
    id: "rs-023",
    type: "reading_short",
    passage: "{私|わたし}は {今|いま}、とうきょうで {日本語|にほんご}を {勉強|べんきょう}して います。かんじを {読|よ}む のは まだ むずかしいですから、{毎日|まいにち} {電車|でんしゃ}の {中|なか}で すこしずつ やさしい {日本語|にほんご}の {本|ほん}を {読|よ}んで います。{来月|らいげつ}、{国|くに}から {父|ちち}と {母|はは}が {来|き}ますから、いっしょに とうきょうを {見|み}たいです。",
    questions: [
      {
        q: "「{私|わたし}」は {電車|でんしゃ}の {中|なか}で {毎日|まいにち} {何|なに}を して いますか。",
        options: [
          "{父|ちち}と {母|はは}に てがみを {書|か}いて います。",
          "むずかしい {新聞|しんぶん}を {読|よ}んで います。",
          "{日本語|にほんご}の テープを {聞|き}いて います。",
          "やさしい {日本語|にほんご}の {本|ほん}を {読|よ}んで います。"
        ],
        answer: 3,
        exp: {
          pt: "O que o narrador (\"eu\") faz todos os dias dentro do trem?",
          why: "O texto afirma: 「毎日 電車の 中で すこしずつ やさしい 日本語の 本を 読んで います。」 (Todos os dias, dentro do trem, leio aos poucos um livro fácil de japonês).",
          opts: [
            "Errada: o pai e a mãe virão no mês que vem, mas o texto não fala de escrever cartas.",
            "Errada: ele lê um livro FÁCIL (やさしい 本), não um jornal difícil.",
            "Errada: o texto não menciona ouvir fitas/áudios.",
            "Correta: lê aos poucos um livro fácil de japonês dentro do trem. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "Atualmente estou estudando japonês em Tóquio. Como ler kanji ainda é difícil, todos os dias dentro do trem eu leio aos poucos um livro fácil de japonês. No mês que vem meu pai e minha mãe virão do meu país, então quero passear por Tóquio com eles.",
      vocab: [
        ["かんじ", "kanji"],
        ["〜のは", "o fato de ~ (nominalizador の)"],
        ["むずかしい", "difícil"],
        ["すこしずつ", "pouco a pouco / aos poucos"],
        ["やさしい", "fácil (ou gentil)"],
        ["来月（らいげつ）", "mês que vem"],
        ["父（ちち）", "pai (próprio)"]
      ],
      kanji: [
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電車（でんしゃ）= trem" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro / veículo", ex: "車（くるま）= carro" },
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai", ex: "父（ちち）= meu pai" },
        { k: "語", read: "かた-る (kun) ／ ゴ (on)", mean: "língua / idioma", ex: "日本語（にほんご）= língua japonesa" }
      ]
    },
    tags: ["estudo", "transporte", "família"]
  },
  {
    id: "rs-024",
    type: "reading_short",
    context: "（{先生|せんせい}から ワンさんへの メール）",
    passage: "<div class=\"memo\"><p>ワンさん</p><p>{明日|あした}の テニスの れんしゅうは、{午後|ごご} 3{時|じ}からでは ありません。{明日|あした}の {午後|ごご}は {雨|あめ}に なりますから、{午前|ごぜん} 10{時|じ}から 12{時|じ}まで {学校|がっこう}で れんしゅうします。タオルと {飲|の}み{物|もの}を {持|も}って {来|き}て ください。</p><p style=\"text-align:right\">わたなべ</p></div>",
    questions: [
      {
        q: "{明日|あした}の テニスの れんしゅうは {何時|なんじ}からですか。",
        options: [
          "{午後|ごご} 3{時|じ}から",
          "{午前|ごぜん} 10{時|じ}から",
          "12{時|じ}から",
          "{明日|あした}は れんしゅうが ありません。"
        ],
        answer: 1,
        exp: {
          pt: "A partir de que horas será o treino de tênis de amanhã?",
          why: "O professor explica que não será mais às 15h por causa da chuva e informa o novo horário: 「午前 10時から 12時まで 学校で れんしゅうします。」 (Treinaremos na escola das 10h às 12h da manhã).",
          opts: [
            "Errada: o e-mail diz logo no início que NÃO será a partir das 15h (午後 3時からでは ありません).",
            "Correta: o treino foi mudado para começar às 10h da manhã (午前 10時から). ✔",
            "Errada: 12h é o horário em que o treino TERMINA (12時まで), não quando começa.",
            "Errada: o treino não foi cancelado, apenas antecipado para a manhã."
          ]
        }
      }
    ],
    exp: {
      pt: "(E-mail do professor para Wang)\nWang,\nO treino de tênis de amanhã não será a partir das 3h da tarde. Como vai chover amanhã à tarde, treinaremos na escola das 10h às 12h da manhã. Por favor, traga uma toalha e bebida.\nWatanabe",
      vocab: [
        ["テニス", "tênis"],
        ["れんしゅう", "treino / prática"],
        ["雨になります（あめになります）", "vai chover / o tempo vai ficar chuvoso"],
        ["タオル", "toalha"],
        ["飲み物（のみもの）", "bebida"]
      ],
      kanji: [
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "anterior / à frente", ex: "先生（せんせい）= professor" },
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "雨（あめ）= chuva" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes / frente", ex: "午前（ごぜん）= manhã / a.m." },
        { k: "後", read: "あと (kun) ／ ゴ (on)", mean: "depois / atrás", ex: "午後（ごご）= tarde / p.m." }
      ]
    },
    tags: ["e-mail", "esporte", "clima"]
  },
  {
    id: "rs-025",
    type: "reading_short",
    context: "（ビルの エレベーターの {前|まえ}で）",
    passage: "<div class=\"memo\"><h4>おしらせ</h4><p>{今日|きょう}の {午後|ごご} 1{時|じ}から 3{時|じ}まで、そうじを しますから、この エレベーターは {使|つか}う ことが できません。その {時間|じかん}は かいだんを {使|つか}って ください。3{時|じ}から また {使|つか}う ことが できます。よろしく おねがいします。</p></div>",
    questions: [
      {
        q: "{今日|きょう}の {午後|ごご} 2{時|じ}に 5かいへ {行|い}きたい {人|ひと}は、どう しますか。",
        options: [
          "エレベーターを {使|つか}います。",
          "{午後|ごご} 1{時|じ}まで {待|ま}ちます。",
          "かいだんを {使|つか}います。",
          "5かいへ {行|い}く ことが できません。"
        ],
        answer: 2,
        exp: {
          pt: "O que faz uma pessoa que quer ir ao 5º andar hoje às 2h da tarde?",
          why: "As 2h da tarde estão dentro do intervalo das 13h às 15h, quando o elevador está interditado. O aviso orienta: 「その 時間は かいだんを 使って ください。」 (Nesse horário, por favor use as escadas).",
          opts: [
            "Errada: das 13h às 15h o elevador não pode ser usado (使う ことが できません).",
            "Errada: 14h já é depois das 13h, e o elevador só volta a funcionar às 15h.",
            "Correta: deve usar as escadas (かいだんを 使います). ✔",
            "Errada: é possível ir ao 5º andar usando as escadas."
          ]
        }
      }
    ],
    exp: {
      pt: "(Em frente ao elevador do prédio)\nAviso:\nHoje, da 1h às 3h da tarde, faremos limpeza, por isso não é possível usar este elevador. Durante esse horário, por favor use as escadas. A partir das 3h será possível usá-lo novamente. Contamos com sua compreensão.",
      vocab: [
        ["ビル", "prédio / edifício"],
        ["エレベーター", "elevador"],
        ["そうじをします", "fazer limpeza"],
        ["使います（つかいます）", "usar (forma educada de 使う)"],
        ["かいだん", "escada"],
        ["また", "novamente / de novo"],
        ["〜かい", "contador para andares de prédio"]
      ],
      kanji: [
        { k: "使", read: "つか-う (kun) ／ シ (on)", mean: "usar", ex: "使う（つかう）= usar" },
        { k: "三", read: "みっ-つ (kun) ／ サン (on)", mean: "três", ex: "3時（さんじ）= 3 horas" },
        { k: "五", read: "いつ-つ (kun) ／ ゴ (on)", mean: "cinco", ex: "5日（いつか）= dia 5" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "一人（ひとり）= uma pessoa" }
      ]
    },
    tags: ["aviso", "prédio", "horário"]
  },
  {
    id: "rs-026",
    type: "reading_short",
    passage: "{今年|ことし}の {夏休|なつやす}みに、{大学|だいがく}の {友達|ともだち} {二人|ふたり}と おきなわへ りょこうに {行|い}きました。{海|うみ}が とても きれいで、{毎日|まいにち} {泳|およ}いだり、おいしい {魚|さかな}を {食|た}べたり しました。さいごの {日|ひ}に かぞくの おみやげに Tシャツを {買|か}いました。また {来年|らいねん}の {夏|なつ}も {行|い}きたいです。",
    questions: [
      {
        q: "「{私|わたし}」は {何人|なんにん}で おきなわへ {行|い}きましたか。",
        options: [
          "{3人|さんにん}",
          "{2人|ふたり}",
          "{1人|ひとり}",
          "{4人|よにん}"
        ],
        answer: 0,
        exp: {
          pt: "Em quantas pessoas o narrador (\"eu\") foi para Okinawa?",
          why: "A primeira frase diz: 「大学の 友達 二人と おきなわへ りょこうに 行きました。」 (Fui viajar para Okinawa COM dois amigos da universidade). Somando o narrador + 2 amigos, foram 3 pessoas (3人).",
          opts: [
            "Correta: o narrador mais dois amigos totalizam 3 pessoas (3人). ✔",
            "Errada: pegadinha clássica do JLPT! 二人 (2 pessoas) é só o número de amigos; precisa somar o narrador.",
            "Errada: ele não viajou sozinho (1人), mas com dois amigos.",
            "Errada: o texto menciona dois amigos, totalizando 3 pessoas, não 4."
          ]
        }
      }
    ],
    exp: {
      pt: "Nas férias de verão deste ano, fui viajar para Okinawa com dois amigos da universidade. O mar era muito bonito, e todos os dias nós nadávamos e comíamos peixe delicioso. No último dia, comprei camisetas de lembrança para a minha família. Quero ir de novo no verão do ano que vem.",
      vocab: [
        ["今年（ことし）", "este ano"],
        ["夏休み（なつやすみ）", "férias de verão"],
        ["大学（だいがく）", "universidade"],
        ["りょこう", "viagem"],
        ["海（うみ）", "mar"],
        ["泳いだり（およいだり）", "nadar (forma たり de 泳ぐ)"],
        ["さいごの日（さいごのひ）", "último dia"],
        ["おみやげ", "lembrancinha / suvenir"]
      ],
      kanji: [
        { k: "海", read: "うみ (kun) ／ カイ (on)", mean: "mar", ex: "海（うみ）= mar" },
        { k: "泳", read: "およ-ぐ (kun) ／ エイ (on)", mean: "nadar", ex: "泳ぐ（およぐ）= nadar" },
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友達（ともだち）= amigo" },
        { k: "二", read: "ふた-つ (kun) ／ ニ (on)", mean: "dois", ex: "二人（ふたり）= duas pessoas" }
      ]
    },
    tags: ["viagem", "férias", "contadores"]
  }
);

window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "or-a-001", type: "orthography",
    q: "この しろい [[わいしゃつ]]を ください。",
    options: ["ワイシャソ", "ワイシャツ", "ウイシャソ", "ウイシャツ"], answer: 1,
    exp: {
      pt: "Por favor, quero esta camisa social branca.",
      parts: [["この", "este/esta (antes de substantivo)"], ["しろい（白い）", "branco/branca (adjetivo-い)"], ["ワイシャツ", "camisa social (do inglês 'white shirt')"], ["を", "partícula de objeto direto"], ["ください", "por favor, me dê (ao pedir/comprar algo)"]],
      why: "「わいしゃつ」 em katakana escreve-se ワイシャツ. Atenção a duas pegadinhas clássicas do JLPT N5: ワ (wa) não tem o tracinho no topo (diferente de ウ = u), e ツ (tsu) tem os dois tracinhos quase verticais e o traço longo desce de cima para baixo (diferente de ソ = so, que tem só um tracinho).",
      opts: ["ワイシャソ — termina em ソ (so) em vez de ツ (tsu); leria 'waishaso'", "ワイシャツ = camisa social ✔", "ウイシャソ — troca ワ por ウ (u) e ツ por ソ (so)", "ウイシャツ — começa com ウ (u, tem traço no topo) em vez de ワ (wa)"]
    },
    tags: ["ワイシャツ"]
  },
  {
    id: "or-a-002", type: "orthography",
    q: "きのうの ばん、ともだちと [[れすとらん]]で ごはんを たべました。",
    options: ["レストラン", "レストラソ", "レヌトラン", "レヌトラソ"], answer: 0,
    exp: {
      pt: "Ontem à noite, comi em um restaurante com um amigo.",
      parts: [["きのうの ばん（昨日の晩）", "ontem à noite"], ["ともだち（友だち）", "amigo(a)"], ["と", "com (companhia)"], ["レストラン", "restaurante"], ["で", "partícula de local da ação"], ["ごはん（ご飯）", "refeição, comida"], ["を", "partícula de objeto direto"], ["たべました（食べました）", "comi — passado educado de 食べる"]],
      why: "「れすとらん」 escreve-se レストラン. Os distratores exploram dois pares muito confundidos no katakana: ス (su, sem traço cruzando o meio) vs ヌ (nu, com um tracinho cruzando), e ン (n, traço sobe da esquerda para a direita) vs ソ (so, traço desce de cima para baixo).",
      opts: ["レストラン = restaurante ✔", "レストラソ — termina em ソ (so) em vez de ン (n); leria 'resutoraso'", "レヌトラン — usa ヌ (nu, com traço cruzado) em vez de ス (su)", "レヌトラソ — erra tanto ヌ (em vez de ス) quanto ソ (em vez de ン)"]
    },
    tags: ["レストラン"]
  },
  {
    id: "or-a-003", type: "orthography",
    q: "かぎは うわぎの [[ぽけっと]]に はいって います。",
    options: ["ポケツト", "ボケット", "ポケット", "ボケツト"], answer: 2,
    exp: {
      pt: "A chave está dentro do bolso do casaco.",
      parts: [["かぎ", "chave"], ["は", "partícula de tópico"], ["うわぎ（上着）", "casaco, jaqueta"], ["の", "partícula de posse ('do')"], ["ポケット", "bolso"], ["に", "em/dentro de (local onde está)"], ["はいって います（入っています）", "está dentro — estado resultante de 入る"]],
      why: "「ぽけっと」 escreve-se ポケット. É preciso usar o handakuten (bolinha ゜) em ポ (po, não ボ = bo) e o pequeno ッ (sokuon, consoante dupla) antes de ト. Com ツ grande ficaria 'poketsuto'.",
      opts: ["ポケツト — usa ツ grande (tsu) em vez do pequeno ッ (sokuon)", "ボケット — usa dakuten ボ (bo) em vez da bolinha ポ (po)", "ポケット = bolso ✔", "ボケツト — erra ボ (em vez de ポ) e usa ツ grande (em vez de ッ)"]
    },
    tags: ["ポケット"]
  },
  {
    id: "or-a-004", type: "orthography",
    q: "にもつが おもいですから、[[たくしー]]で かえりましょう。",
    options: ["タクシ", "タクツー", "タクツ", "タクシー"], answer: 3,
    exp: {
      pt: "Como a bagagem está pesada, vamos voltar de táxi.",
      parts: [["にもつ（荷物）", "bagagem"], ["が", "partícula de sujeito"], ["おもいですから（重いですから）", "porque está pesada (重い + から = causa)"], ["タクシー", "táxi"], ["で", "partícula de meio de transporte"], ["かえりましょう（帰りましょう）", "vamos voltar — forma volitiva educada de 帰る"]],
      why: "「たくしー」 escreve-se タクシー. Observe dois pontos: シ (shi) tem os dois tracinhos mais horizontais e o traço longo sobe de baixo para cima (diferente de ツ = tsu), e a vogal longa no fim precisa do traço ー.",
      opts: ["タクシ — falta o traço de vogal longa ー no final", "タクツー — troca シ (shi) por ツ (tsu); leria 'takutsū'", "タクツ — troca シ por ツ e ainda omite o som longo ー", "タクシー = táxi ✔"]
    },
    tags: ["タクシー"]
  },
  {
    id: "or-a-005", type: "orthography",
    q: "かばんの なかに [[はんかち]]が あります。",
    options: ["ハンカチ", "ハソカチ", "ハンカテ", "ハソカテ"], answer: 0,
    exp: {
      pt: "Há um lenço dentro da bolsa.",
      parts: [["かばん", "bolsa, pasta"], ["の なかに（の中に）", "dentro de"], ["ハンカチ", "lenço (do inglês 'handkerchief')"], ["が", "partícula de sujeito"], ["あります", "há/existe (para objetos inanimados)"]],
      why: "「はんかち」 escreve-se ハンカチ. Atenção a ン (n) vs ソ (so) na segunda letra, e a チ (chi — primeiro traço inclinado e traço vertical curvo no meio) vs テ (te — dois traços retos em cima).",
      opts: ["ハンカチ = lenço ✔", "ハソカチ — usa ソ (so) em vez de ン (n); leria 'hasokachi'", "ハンカテ — termina em テ (te) em vez de チ (chi); leria 'hankate'", "ハソカテ — erra tanto ソ (em vez de ン) quanto テ (em vez de チ)"]
    },
    tags: ["ハンカチ"]
  },
  {
    id: "or-a-006", type: "orthography",
    q: "その [[かめら]]で しゃしんを とって ください。",
    options: ["カナラ", "カメフ", "カメラ", "カナフ"], answer: 2,
    exp: {
      pt: "Por favor, tire uma foto com essa câmera.",
      parts: [["その", "esse/essa"], ["カメラ", "câmera fotográfica"], ["で", "partícula de instrumento/meio ('com')"], ["しゃしん（写真）", "foto, fotografia"], ["を", "partícula de objeto direto"], ["とって ください（撮ってください）", "por favor tire — forma ～てください de 撮る"]],
      why: "「かめら」 escreve-se カメラ. Cuidado para não confundir メ (me — traço diagonal cruzando) com ナ (na — traço horizontal e vertical), nem ラ (ra — tem um traço curto em cima) com フ (fu — sem o traço de cima).",
      opts: ["カナラ — troca メ (me) por ナ (na); leria 'kanara'", "カメフ — troca ラ (ra) por フ (fu, falta o traço superior); leria 'kamefu'", "カメラ = câmera ✔", "カナフ — erra tanto ナ (em vez de メ) quanto フ (em vez de ラ)"]
    },
    tags: ["カメラ"]
  },
  {
    id: "or-a-007", type: "orthography",
    q: "せんせいの ことばを [[のーと]]に かきました。",
    options: ["ソート", "ノート", "ノト", "ソト"], answer: 1,
    exp: {
      pt: "Escrevi as palavras do professor no caderno.",
      parts: [["せんせい（先生）", "professor(a)"], ["の", "partícula de posse ('do')"], ["ことば（言葉）", "palavras"], ["を", "partícula de objeto direto"], ["ノート", "caderno (do inglês 'notebook')"], ["に", "em (destino/superfície onde se escreve)"], ["かきました（書きました）", "escrevi — passado educado de 書く"]],
      why: "「のーと」 escreve-se ノート. A primeira letra é ノ (no — apenas um traço curvo descendo para a esquerda, sem o ponto que existe em ソ = so), seguida obrigatoriamente pelo traço de vogal longa ー.",
      opts: ["ソート — começa com ソ (so, tem um ponto extra) em vez de ノ (no)", "ノート = caderno ✔", "ノト — falta o traço de vogal longa ー; leria 'noto'", "ソト — usa ソ (em vez de ノ) e omite o som longo ー"]
    },
    tags: ["ノート"]
  },
  {
    id: "or-a-008", type: "orthography",
    q: "あたたかい [[こーひー]]を いっぱい のみたいです。",
    options: ["コーヒ", "ゴーヒー", "ゴーヒ", "コーヒー"], answer: 3,
    exp: {
      pt: "Quero beber uma xícara de café quente.",
      parts: [["あたたかい（温かい）", "quente (bebidas/comidas)"], ["コーヒー", "café"], ["を", "partícula de objeto direto"], ["いっぱい（一杯）", "uma xícara/um copo (contador 杯 com sokuon e handakuon: いち＋はい → いっぱい)"], ["のみたいです（飲みたいです）", "quero beber — 飲む na forma ～たい (desejo)"]],
      why: "「こーひー」 escreve-se コーヒー, com DUAS vogais longas (ー depois de コ e ー depois de ヒ) e sem dakuten em コ (que é 'ko', não 'go' = ゴ).",
      opts: ["コーヒ — falta o segundo traço de vogal longa ー no final", "ゴーヒー — coloca dakuten em ゴ (go) em vez de コ (ko)", "ゴーヒ — erra ゴ (em vez de コ) e ainda falta o ー final", "コーヒー = café ✔"]
    },
    tags: ["コーヒー"]
  },
  {
    id: "or-a-009", type: "orthography",
    q: "れいぞうこに つめたい [[じゅーす]]が ありますよ。",
    options: ["ジュース", "ジユース", "シュース", "シユース"], answer: 0,
    exp: {
      pt: "Tem suco gelado na geladeira, viu.",
      parts: [["れいぞうこ（冷蔵庫）", "geladeira"], ["に", "em (local de existência)"], ["つめたい（冷たい）", "gelado, frio (ao toque/paladar)"], ["ジュース", "suco"], ["が", "partícula de sujeito"], ["ありますよ", "há/tem + partícula よ (informando o ouvinte)"]],
      why: "「じゅーす」 escreve-se ジュース. Precisa de dakuten em ジ (ji, não シ = shi) e do pequeno ュ (yōon, formando 'ju'). Com ユ grande ficaria 'jiyūsu'.",
      opts: ["ジュース = suco ✔", "ジユース — usa ユ grande (yu) em vez do pequeno ュ; leria 'jiyūsu'", "シュース — falta dakuten em シ (shi); leria 'shūsu'", "シユース — falta dakuten em シ e usa ユ grande em vez de ュ"]
    },
    tags: ["ジュース"]
  },
  {
    id: "or-a-010", type: "orthography",
    q: "たんじょうびに ちちに [[ねくたい]]を あげました。",
    options: ["ネケタイ", "ホクタイ", "ネクタイ", "ホケタイ"], answer: 2,
    exp: {
      pt: "No aniversário, dei uma gravata para o meu pai.",
      parts: [["たんじょうび（誕生日）", "aniversário"], ["に", "em (data/ocasião)"], ["ちち（父）", "(meu) pai"], ["に", "para (destinatário)"], ["ネクタイ", "gravata (do inglês 'necktie')"], ["を", "partícula de objeto direto"], ["あげました", "dei — passado educado de あげる"]],
      why: "「ねくたい」 escreve-se ネクタイ. Atenção a dois pares parecidos: ネ (ne) vs ホ (ho — tem um traço horizontal reto cruzando e dois pontos separados nos lados), e ク (ku — só dois traços) vs ケ (ke — três traços).",
      opts: ["ネケタイ — usa ケ (ke) em vez de ク (ku); leria 'neketai'", "ホクタイ — usa ホ (ho) em vez de ネ (ne); leria 'hokutai'", "ネクタイ = gravata ✔", "ホケタイ — troca ネ por ホ e ク por ケ"]
    },
    tags: ["ネクタイ"]
  },
  {
    id: "or-a-011", type: "orthography",
    q: "りょこうの とき、うみの ちかくの [[ほてる]]に とまりました。",
    options: ["ホチル", "ホテル", "オテル", "オチル"], answer: 1,
    exp: {
      pt: "Durante a viagem, me hospedei em um hotel perto do mar.",
      parts: [["りょこうの とき（旅行の時）", "na época/durante a viagem"], ["うみの ちかくの（海の近くの）", "perto do mar"], ["ホテル", "hotel"], ["に", "em (local de hospedagem)"], ["とまりました（泊まりました）", "hospedei-me — passado educado de 泊まる"]],
      why: "「ほてる」 escreve-se ホテル. Compare ホ (ho — tem dois tracinhos laterais embaixo do traço horizontal) com オ (o — só um traço diagonal para a esquerda), e テ (te — dois traços retos em cima) com チ (chi — traço de cima inclinado e perna curva).",
      opts: ["ホチル — troca テ (te) por チ (chi); leria 'hochiru'", "ホテル = hotel ✔", "オテル — troca ホ (ho) por オ (o); leria 'oteru'", "オチル — troca ホ por オ e テ por チ"]
    },
    tags: ["ホテル"]
  },
  {
    id: "or-a-012", type: "orthography",
    q: "やまださんは どんな [[すぽーつ]]が すきですか。",
    options: ["スポーシ", "ヌポーツ", "ヌポーシ", "スポーツ"], answer: 3,
    exp: {
      pt: "De que tipo de esporte o Sr. Yamada gosta?",
      parts: [["やまださん（山田さん）", "Sr./Sra. Yamada"], ["は", "partícula de tópico"], ["どんな", "que tipo de"], ["スポーツ", "esporte(s)"], ["が", "partícula de objeto de 好き"], ["すきですか（好きですか）", "gosta? (adjetivo-な 好き + ですか)"]],
      why: "「すぽーつ」 escreve-se スポーツ. Fique atento ao começo ス (su, diferente de ヌ = nu que tem um traço cruzado) e ao final ツ (tsu — dois tracinhos verticais e traço descendo, diferente de シ = shi).",
      opts: ["スポーシ — termina em シ (shi) em vez de ツ (tsu); leria 'supōshi'", "ヌポーツ — começa com ヌ (nu) em vez de ス (su); leria 'nupōtsu'", "ヌポーシ — erra tanto ヌ (em vez de ス) quanto シ (em vez de ツ)", "スポーツ = esporte ✔"]
    },
    tags: ["スポーツ"]
  },
  {
    id: "or-a-013", type: "orthography",
    q: "どようびに ははと [[でぱーと]]へ かいものに いきます。",
    options: ["デパート", "デバート", "テパート", "テバート"], answer: 0,
    exp: {
      pt: "No sábado vou fazer compras na loja de departamentos com a minha mãe.",
      parts: [["どようび（土曜日）", "sábado"], ["に", "em (dia da semana)"], ["はは（母）", "(minha) mãe"], ["と", "com"], ["デパート", "loja de departamentos (department store)"], ["へ", "para (direção)"], ["かいものに いきます（買い物に行きます）", "vou fazer compras (substantivo + に + 行く = finalidade)"]],
      why: "「でぱーと」 escreve-se デパート. É preciso distinguir bem dakuten (゛) e handakuten (゜): デ (de, com ゛) e パ (pa, com bolinha ゜, diferente de バ = ba).",
      opts: ["デパート = loja de departamentos ✔", "デバート — usa dakuten バ (ba) em vez de パ (pa); leria 'debāto'", "テパート — falta dakuten em テ (te); leria 'tepāto'", "テバート — falta dakuten em テ e usa バ em vez de パ"]
    },
    tags: ["デパート"]
  },
  {
    id: "or-a-014", type: "orthography",
    q: "あの [[えれべーたー]]で ごかいへ いきましょう。",
    options: ["エレペーター", "エルベーター", "エレベーター", "エルペーター"], answer: 2,
    exp: {
      pt: "Vamos ao 5º andar naquele elevador.",
      parts: [["あの", "aquele"], ["エレベーター", "elevador"], ["で", "partícula de meio ('de/por')"], ["ごかい（5階）", "5º andar"], ["へ", "para (direção)"], ["いきましょう（行きましょう）", "vamos — forma volitiva educada de 行く"]],
      why: "「えれべーたー」 escreve-se エレベーター. Atenção a レ (re — apenas um traço em forma de gancho, diferente de ル = ru que tem dois traços) e a ベ (be — com dakuten ゛, diferente de ペ = pe com bolinha ゜).",
      opts: ["エレペーター — usa handakuten ペ (pe) em vez de ベ (be); leria 'erepētā'", "エルベーター — usa ル (ru) em vez de レ (re); leria 'erubētā'", "エレベーター = elevador ✔", "エルペーター — erra tanto ル (em vez de レ) quanto ペ (em vez de ベ)"]
    },
    tags: ["エレベーター"]
  },
  {
    id: "or-a-015", type: "orthography",
    q: "つくえの うえに [[こっぷ]]が みっつ あります。",
    options: ["コツプ", "コップ", "コッブ", "コツブ"], answer: 1,
    exp: {
      pt: "Há três copos em cima da mesa.",
      parts: [["つくえの うえに（机の上に）", "em cima da mesa/escrivaninha"], ["コップ", "copo (do holandês 'kop')"], ["が", "partícula de sujeito"], ["みっつ（三つ）", "três unidades (contador nativo ～つ)"], ["あります", "há/existem"]],
      why: "「こっぷ」 escreve-se コップ. Usa o pequeno ッ (sokuon) antes de プ, e プ leva handakuten (bolinha ゜ = pu, não ブ = bu).",
      opts: ["コツプ — usa ツ grande (tsu) em vez do pequeno ッ; leria 'kotsupu'", "コップ = copo ✔", "コッブ — usa dakuten ブ (bu) em vez de プ (pu); leria 'kobbu'", "コツブ — usa ツ grande e ainda troca プ por ブ"]
    },
    tags: ["コップ"]
  },
  {
    id: "or-a-016", type: "orthography",
    q: "らいねんの [[かれんだー]]を かいました。",
    options: ["カレソダー", "カルンダー", "カルソダー", "カレンダー"], answer: 3,
    exp: {
      pt: "Comprei o calendário do ano que vem.",
      parts: [["らいねん（来年）", "ano que vem"], ["の", "partícula de ligação ('de/do')"], ["カレンダー", "calendário"], ["を", "partícula de objeto direto"], ["かいました（買いました）", "comprei — passado educado de 買う"]],
      why: "「かれんだー」 escreve-se カレンダー. Cuidado com dois pares clássicos: レ (re — um só traço) vs ル (ru — dois traços), e ン (n — sobe da esquerda para a direita) vs ソ (so — desce de cima para baixo).",
      opts: ["カレソダー — troca ン (n) por ソ (so); leria 'karesodā'", "カルンダー — troca レ (re) por ル (ru); leria 'karundā'", "カルソダー — erra tanto ル (em vez de レ) quanto ソ (em vez de ン)", "カレンダー = calendário ✔"]
    },
    tags: ["カレンダー"]
  },
  {
    id: "or-a-017", type: "orthography",
    q: "まいあさ おきてから [[しゃわー]]を あびます。",
    options: ["シャワー", "シヤワー", "シャウー", "シヤウー"], answer: 0,
    exp: {
      pt: "Todas as manhãs, depois de acordar, tomo banho de chuveiro.",
      parts: [["まいあさ（毎朝）", "todas as manhãs"], ["おきてから（起きてから）", "depois de acordar (forma ～て + から)"], ["シャワー", "chuveiro / ducha"], ["を", "partícula de objeto direto"], ["あびます（浴びます）", "tomo banho de ducha (expressão シャワーを浴びる)"]],
      why: "「しゃわー」 escreve-se シャワー. É essencial usar o pequeno ャ (formando 'sha', não ヤ grande = 'shiya') e ワ (wa — sem o tracinho no topo, diferente de ウ = u).",
      opts: ["シャワー = chuveiro/ducha ✔", "シヤワー — usa ヤ grande (ya) em vez do pequeno ャ; leria 'shiyawā'", "シャウー — troca ワ (wa) por ウ (u, tem traço no topo); leria 'shaū'", "シヤウー — usa ヤ grande e ainda troca ワ por ウ"]
    },
    tags: ["シャワー"]
  },
  {
    id: "or-a-018", type: "orthography",
    q: "すみません、くろい [[ぼーるぺん]]を かして ください。",
    options: ["ボールペソ", "ボールベン", "ボールペン", "ボールベソ"], answer: 2,
    exp: {
      pt: "Com licença, por favor me empreste uma caneta esferográfica preta.",
      parts: [["すみません", "com licença / desculpe"], ["くろい（黒い）", "preto/preta (adjetivo-い)"], ["ボールペン", "caneta esferográfica (do inglês 'ballpoint pen')"], ["を", "partícula de objeto direto"], ["かして ください（貸してください）", "por favor empreste — forma ～てください de 貸す"]],
      why: "「ぼーるぺん」 escreve-se ボールペン. Atenção ao final: ペ leva handakuten (bolinha ゜ = pe, diferente de ベ = be com ゛), e o último caractere é ン (n), não ソ (so).",
      opts: ["ボールペソ — termina em ソ (so) em vez de ン (n); leria 'bōrupeso'", "ボールベン — usa dakuten ベ (be) em vez de ペ (pe); leria 'bōruben'", "ボールペン = caneta esferográfica ✔", "ボールベソ — erra tanto ベ (em vez de ペ) quanto ソ (em vez de ン)"]
    },
    tags: ["ボールペン"]
  },
  {
    id: "or-a-019", type: "orthography",
    q: "にほんには たかい [[やま]]が たくさん あります。",
    options: ["出", "土", "上", "山"], answer: 3,
    exp: {
      pt: "No Japão há muitas montanhas altas.",
      parts: [["にほん（日本）", "Japão"], ["には", "em (local de existência に + tópico は)"], ["たかい（高い）", "alto/alta (adjetivo-い)"], ["山（やま）", "montanha"], ["が", "partícula de sujeito"], ["たくさん", "muitos/muitas"], ["あります", "há / existem (para coisas inanimadas)"]],
      kanji: [
        { k: "山", read: "やま (kun) ／ サン (on)", mean: "montanha", ex: "富士山（ふじさん）= Monte Fuji" },
        { k: "出", read: "で(る)・だ(す) (kun) ／ シュツ (on)", mean: "sair, tirar", ex: "出口（でぐち）= saída" }
      ],
      why: "「やま」 escreve-se 山 — um pictograma clássico de três picos de montanha. Não confunda com 出 (sair), que parece dois 山 empilhados, nem com 土 (terra) ou 上 (em cima).",
      opts: ["出 — 出（で）る = sair; parece dois 山 empilhados", "土 — 土（つち）= terra/solo (土曜日 どようび = sábado)", "上 — 上（うえ）= em cima, parte superior", "山 = やま (montanha) ✔"]
    },
    tags: ["山"]
  },
  {
    id: "or-a-020", type: "orthography",
    q: "この [[かわ]]は みずが きれいです。",
    options: ["三", "川", "州", "小"], answer: 1,
    exp: {
      pt: "A água deste rio é limpa.",
      parts: [["この", "este"], ["川（かわ）", "rio"], ["は", "partícula de tópico"], ["みず（水）", "água"], ["が", "partícula de sujeito"], ["きれいです", "é limpa/bonita (adjetivo-な きれい)"]],
      kanji: [
        { k: "川", read: "かわ (kun) ／ セン (on)", mean: "rio", ex: "山川（やまかわ）= montanhas e rios (também sobrenome)" },
        { k: "三", read: "み(っつ) (kun) ／ サン (on)", mean: "três", ex: "三日（みっか）= dia 3 / três dias" }
      ],
      why: "「かわ」 escreve-se 川 — três linhas verticais que representam o fluxo da água correndo. Diferente de 三 (três traços horizontais) e de 州 (que tem três pontos extras indicando bancos de areia).",
      opts: ["三 — 三（さん）= número três (traços horizontais)", "川 = かわ (rio) ✔", "州 — 州（しゅう）= estado, província (tem três pontinhos extras)", "小 — 小（ちい）さい = pequeno"]
    },
    tags: ["川"]
  },
  {
    id: "or-a-021", type: "orthography",
    q: "にわに しろい [[はな]]が さいて います。",
    options: ["花", "茶", "草", "化"], answer: 0,
    exp: {
      pt: "Flores brancas estão desabrochando no jardim.",
      parts: [["にわ（庭）", "jardim, quintal"], ["に", "em (local)"], ["しろい（白い）", "branco/branca"], ["花（はな）", "flor"], ["が", "partícula de sujeito"], ["さいて います（咲いています）", "estão florescendo — estado de 咲く"]],
      kanji: [
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "花見（はなみ）= contemplação das flores" },
        { k: "茶", read: "チャ・サ (on)", mean: "chá", ex: "お茶（おちゃ）= chá (japonês)" }
      ],
      why: "「はな」 (flor) escreve-se 花: o radical de planta 艹 (くさかんむり) em cima + 化 embaixo. 茶 (chá) e 草 (grama) também têm 艹 no topo, mas partes inferiores diferentes.",
      opts: ["花 = はな (flor) ✔", "茶 — お茶（おちゃ）= chá; parte inferior diferente", "草 — 草（くさ）= grama, erva (艹 + 早)", "化 — 化（カ）= transformar; falta o radical de planta 艹 no topo"]
    },
    tags: ["花"]
  },
  {
    id: "or-a-022", type: "orthography",
    q: "わたしは にくより [[さかな]]の ほうが すきです。",
    options: ["鳥", "角", "魚", "黒"], answer: 2,
    exp: {
      pt: "Eu gosto mais de peixe do que de carne.",
      parts: [["わたし（私）", "eu"], ["は", "partícula de tópico"], ["にくより（肉より）", "do que carne (comparação AよりBのほうが)"], ["魚（さかな）", "peixe"], ["の ほうが", "o lado de ~ (indica preferência na comparação)"], ["すきです（好きです）", "gosto (adjetivo-な 好き)"]],
      kanji: [
        { k: "魚", read: "さかな・うお (kun) ／ ギョ (on)", mean: "peixe", ex: "魚屋（さかなや）= peixaria" },
        { k: "鳥", read: "とり (kun) ／ チョウ (on)", mean: "pássaro, ave", ex: "鳥（とり）= pássaro" }
      ],
      why: "「さかな」 escreve-se 魚: cabeça (⺈) + corpo com escamas (田) + cauda (灬 = quatro pontinhos embaixo). 鳥 (pássaro) e 黒 (preto) também terminam em 灬, por isso são distratores frequentes na prova.",
      opts: ["鳥 — 鳥（とり）= pássaro; também termina com 灬, mas o corpo é diferente", "角 — 角（かど）= esquina, canto; não tem os quatro pontinhos 灬", "魚 = さかな (peixe) ✔", "黒 — 黒（くろ）い = preto (里 + 灬)"]
    },
    tags: ["魚"]
  },
  {
    id: "or-a-023", type: "orthography",
    q: "きょうは いい [[てんき]]ですね。",
    options: ["夫気", "天気", "大気", "太気"], answer: 1,
    exp: {
      pt: "Hoje o tempo está bom, não é?",
      parts: [["きょう（今日）", "hoje"], ["は", "partícula de tópico"], ["いい", "bom (adjetivo-い)"], ["天気（てんき）", "tempo (clima)"], ["ですね", "é, não é? (busca concordância)"]],
      kanji: [
        { k: "天", read: "テン (on)", mean: "céu, paraíso", ex: "天気（てんき）= tempo (clima)" },
        { k: "気", read: "キ・ケ (on)", mean: "espírito, ar, energia", ex: "元気（げんき）= saudável, animado" }
      ],
      why: "「てんき」 escreve-se 天気 (céu + ar/energia = clima). Cuidado com a primeira letra 天: tem DOIS traços horizontais e o traço central NÃO ultrapassa o traço de cima (se ultrapassar, vira 夫 = marido; se tiver só um traço horizontal, vira 大 = grande).",
      opts: ["夫気 — 夫（おっと）= marido (o traço central ultrapassa em cima); não é 天気", "天気 = てんき (tempo/clima) ✔", "大気 — 大気（たいき）= atmosfera; falta o traço superior de 天", "太気 — 太（ふと）い = grosso/gordo (tem um ponto embaixo); não existe como てんき"]
    },
    tags: ["天気"]
  },
  {
    id: "or-a-024", type: "orthography",
    q: "まいあさ [[でんしゃ]]で かいしゃへ いきます。",
    options: ["雷車", "雪車", "電東", "電車"], answer: 3,
    exp: {
      pt: "Todas as manhãs vou para a empresa de trem.",
      parts: [["まいあさ（毎朝）", "todas as manhãs"], ["電車（でんしゃ）", "trem (elétrico)"], ["で", "partícula de meio de transporte"], ["かいしゃ（会社）", "empresa"], ["へ", "para (direção)"], ["いきます（行きます）", "vou — 行く na forma ～ます"]],
      kanji: [
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電話（でんわ）= telefone" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro, veículo", ex: "自転車（じてんしゃ）= bicicleta" }
      ],
      why: "「でんしゃ」 escreve-se 電車 (eletricidade + veículo). Observe 電: tem o radical de chuva ⻗ em cima e um elemento parecido com 田 cuja perna central desce e faz curva para a direita (sem a curva vira 雷 = trovão). E 車 (veículo) não tem as duas perninhas diagonais de 東 (leste).",
      opts: ["雷車 — 雷（かみなり）= trovão; falta a curva para a direita na base de 電", "雪車 — 雪（ゆき）= neve (⻗ + ヨ); não é 電", "電東 — troca 車 (veículo) por 東（ひがし）= leste", "電車 = でんしゃ (trem) ✔"]
    },
    tags: ["電車"]
  },
  {
    id: "or-a-025", type: "orthography",
    q: "あには おおきい [[かいしゃ]]で はたらいて います。",
    options: ["会社", "公社", "会仕", "公仕"], answer: 0,
    exp: {
      pt: "Meu irmão mais velho trabalha em uma empresa grande.",
      parts: [["あに（兄）", "(meu) irmão mais velho"], ["は", "partícula de tópico"], ["おおきい（大きい）", "grande (adjetivo-い)"], ["会社（かいしゃ）", "empresa"], ["で", "em (local de trabalho)"], ["はたらいて います（働いています）", "trabalha / está trabalhando — 働く na forma ～ている"]],
      kanji: [
        { k: "会", read: "あ(う) (kun) ／ カイ (on)", mean: "encontrar, reunião, associação", ex: "会（あ）う = encontrar-se" },
        { k: "社", read: "シャ (on)", mean: "empresa, sociedade, santuário", ex: "会社員（かいしゃいん）= funcionário de empresa" }
      ],
      why: "「かいしゃ」 escreve-se 会社. Pegadinha clássica do JLPT N5: 会 tem o 'telhado' unido no topo (人) com dois traços dentro (diferente de 公 = público, aberto no topo), e 社 tem o radical 礻 + 土 (diferente de 仕 = servir, de 仕事 しごと).",
      opts: ["会社 = かいしゃ (empresa) ✔", "公社 — troca 会 por 公（コウ = público, aberto em cima）", "会仕 — troca 社 por 仕 (de 仕事 しごと = trabalho)", "公仕 — troca os dois kanji (公 em vez de 会 e 仕 em vez de 社)"]
    },
    tags: ["会社"]
  },
  {
    id: "or-a-026", type: "orthography",
    q: "いえから [[がっこう]]まで あるいて じゅっぷんです。",
    options: ["学交", "字校", "学校", "字交"], answer: 2,
    exp: {
      pt: "De casa até a escola são dez minutos a pé.",
      parts: [["いえから（家から）", "de casa (ponto de partida)"], ["学校（がっこう）", "escola"], ["まで", "até (ponto de chegada)"], ["あるいて（歩いて）", "a pé / caminhando (forma ～て de 歩く)"], ["じゅっぷんです（10分です）", "são 10 minutos (sokuon em じゅっぷん)"]],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar, ciência", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "高校（こうこう）= ensino médio" }
      ],
      why: "「がっこう」 escreve-se 学校 (ガク + コウ sofre sokuon → がっこう). Atenção: 学 tem três tracinhos no topo (ツ) sobre 冖 + 子 (diferente de 字 = letra, que tem telhado 宀 + 子), e 校 tem o radical de árvore 木 à esquerda de 交 (não 交 sozinho).",
      opts: ["学交 — falta o radical 木 (árvore) à esquerda em 校; 交 sozinho é 'cruzar/trocar'", "字校 — troca 学 por 字（じ = caractere/letra）", "学校 = がっこう (escola) ✔", "字交 — erra os dois kanji (字 em vez de 学 e 交 em vez de 校)"]
    },
    tags: ["学校"]
  },
  {
    id: "or-a-027", type: "orthography",
    q: "ここに [[なまえ]]を かいて ください。",
    options: ["各前", "名前", "名後", "各後"], answer: 1,
    exp: {
      pt: "Por favor, escreva seu nome aqui.",
      parts: [["ここに", "aqui (local onde se escreve)"], ["名前（なまえ）", "nome"], ["を", "partícula de objeto direto"], ["かいて ください（書いてください）", "por favor escreva — forma ～てください de 書く"]],
      kanji: [
        { k: "名", read: "な (kun) ／ メイ (on)", mean: "nome, fama", ex: "有名（ゆうめい）= famoso" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "frente, antes", ex: "午前（ごぜん）= manhã (a.m.)" }
      ],
      why: "「なまえ」 escreve-se 名前 (名 = な + 前 = まえ). Cuidado para não confundir 名 (夕 + 口) com 各 (夂 + 口, 'cada'), nem 前 (antes/frente) com seu antônimo 後 (atrás/depois).",
      opts: ["各前 — troca 名 por 各（カク = cada）, que tem 夂 em vez de 夕 em cima", "名前 = なまえ (nome) ✔", "名後 — troca 前 (frente/antes) pelo antônimo 後（うし）ろ (atrás)", "各後 — erra os dois kanji (各 em vez de 名 e 後 em vez de 前)"]
    },
    tags: ["名前"]
  },
  {
    id: "or-a-028", type: "orthography",
    q: "ちちは まいあさ [[しんぶん]]を よみます。",
    options: ["新間", "親聞", "親間", "新聞"], answer: 3,
    exp: {
      pt: "Meu pai lê o jornal todas as manhãs.",
      parts: [["ちち（父）", "(meu) pai"], ["は", "partícula de tópico"], ["まいあさ（毎朝）", "todas as manhãs"], ["新聞（しんぶん）", "jornal"], ["を", "partícula de objeto direto"], ["よみます（読みます）", "lê — 読む na forma ～ます"]],
      kanji: [
        { k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新（あたら）しい = novo" },
        { k: "聞", read: "き(く) (kun) ／ ブン・モン (on)", mean: "ouvir, escutar, perguntar", ex: "聞（き）く = ouvir / perguntar" }
      ],
      why: "「しんぶん」 escreve-se 新聞 ('novo' + 'ouvir' = notícias/jornal). Dois pares clássicos de confusão: 新 (lado direito 斤 = machado) vs 親 (lado direito 見 = ver, de 両親 = pais); e 聞 (耳 = orelha dentro do portão 門) vs 間 (日 = sol dentro de 門, de 時間 = tempo).",
      opts: ["新間 — troca 聞 (orelha 耳 no portão) por 間 (sol 日 no portão, de 時間)", "親聞 — troca 新 (novo, com 斤) por 親 (pais, com 見)", "親間 — erra os dois kanji (親 em vez de 新 e 間 em vez de 聞)", "新聞 = しんぶん (jornal) ✔"]
    },
    tags: ["新聞"]
  },
  {
    id: "or-a-029", type: "orthography",
    q: "あなたの [[くに]]は いま なつですか。",
    options: ["国", "図", "団", "玉"], answer: 0,
    exp: {
      pt: "No seu país agora é verão?",
      parts: [["あなたの", "seu/sua"], ["国（くに）", "país"], ["は", "partícula de tópico"], ["いま（今）", "agora"], ["なつですか（夏ですか）", "é verão?"]],
      kanji: [
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país, nação", ex: "外国（がいこく）= país estrangeiro" },
        { k: "図", read: "ズ・ト (on)", mean: "desenho, mapa, plano", ex: "図書館（としょかん）= biblioteca" }
      ],
      why: "「くに」 escreve-se 国: uma moldura fechada 囗 (fronteira) com 玉 (joia/tesouro) dentro. Não confunda com 玉 sozinho (sem a moldura) nem com 図 (mapa/desenho) e 団 (grupo), que também usam a moldura 囗.",
      opts: ["国 = くに (país) ✔", "図 — 図（ズ・ト）= mapa/desenho (地図 ちず = mapa; 図書館 としょかん = biblioteca)", "団 — 団（ダン）= grupo/associação (囗 + 寸)", "玉 — 玉（たま）= bola/joia; falta a moldura externa 囗"]
    },
    tags: ["国"]
  },
  {
    id: "or-a-030", type: "orthography",
    q: "さむいですから、[[そと]]へ でないで ください。",
    options: ["多", "名", "外", "夕"], answer: 2,
    exp: {
      pt: "Como está frio, por favor não saia lá para fora.",
      parts: [["さむいですから（寒いですから）", "porque está frio"], ["外（そと）", "fora, lado de fora"], ["へ", "para (direção)"], ["でないで ください（出ないでください）", "por favor não saia — forma ～ないでください de 出る"]],
      kanji: [
        { k: "外", read: "そと・ほか (kun) ／ ガイ (on)", mean: "fora, exterior", ex: "外国人（がいこくじん）= estrangeiro" },
        { k: "多", read: "おお(い) (kun) ／ タ (on)", mean: "muito, numeroso", ex: "多（おお）い = muito(s)" }
      ],
      why: "「そと」 escreve-se 外: 夕 à esquerda + 卜 à direita. Os distratores compartilham o componente 夕: 多 (dois 夕 = muito), 名 (夕 + 口 = nome) e 夕 sozinho (entardecer).",
      opts: ["多 — 多（おお）い = muito (dois 夕 empilhados)", "名 — 名前（なまえ）= nome (夕 + 口)", "外 = そと (fora) ✔", "夕 — 夕（ゆう）= entardecer (夕方 ゆうがた); falta o lado direito 卜"]
    },
    tags: ["外"]
  },
  {
    id: "or-a-031", type: "orthography",
    q: "ゆうべから [[あめ]]が ふって います。",
    options: ["雪", "雨", "電", "雲"], answer: 1,
    exp: {
      pt: "Está chovendo desde ontem à noite.",
      parts: [["ゆうべ", "ontem à noite"], ["から", "desde"], ["雨（あめ）", "chuva"], ["が", "partícula de sujeito"], ["ふって います（降っています）", "está caindo (chovendo) — 降る na forma ～ている"]],
      kanji: [
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "大雨（おおあめ）= chuva forte" },
        { k: "雪", read: "ゆき (kun) ／ セツ (on)", mean: "neve", ex: "雪（ゆき）が 降（ふ）る = nevar" }
      ],
      why: "「あめ」 escreve-se 雨 — pictograma das gotas caindo do céu sob uma nuvem/telhado. 雪 (neve), 電 (eletricidade) e 雲 (nuvem) usam 雨 como radical superior (⻗) com outra parte embaixo.",
      opts: ["雪 — 雪（ゆき）= neve (⻗ + ヨ)", "雨 = あめ (chuva) ✔", "電 — 電（デン）= eletricidade (電車 でんしゃ = trem)", "雲 — 雲（くも）= nuvem (⻗ + 云)"]
    },
    tags: ["雨"]
  },
  {
    id: "or-a-032", type: "orthography",
    q: "きょうは [[そら]]が とても あおいです。",
    options: ["安", "室", "字", "空"], answer: 3,
    exp: {
      pt: "Hoje o céu está muito azul.",
      parts: [["きょう（今日）", "hoje"], ["は", "partícula de tópico"], ["空（そら）", "céu"], ["が", "partícula de sujeito"], ["とても", "muito"], ["あおいです（青いです）", "é azul (adjetivo-い 青い)"]],
      kanji: [
        { k: "空", read: "そら・あ(く) (kun) ／ クウ (on)", mean: "céu, vazio", ex: "空港（くうこう）= aeroporto" },
        { k: "安", read: "やす(い) (kun) ／ アン (on)", mean: "barato, tranquilo", ex: "安（やす）い = barato" }
      ],
      why: "「そら」 escreve-se 空: o radical de caverna/espaço 穴 em cima + 工 embaixo. 安 (barato), 室 (sala) e 字 (letra) têm o telhado 宀 em cima (sem os dois tracinhos extras de 穴) e partes inferiores diferentes.",
      opts: ["安 — 安（やす）い = barato (宀 + 女)", "室 — 室（シツ）= sala (教室 きょうしつ = sala de aula)", "字 — 字（じ）= letra, caractere (漢字 かんじ = kanji)", "空 = そら (céu) ✔"]
    },
    tags: ["空"]
  },
  {
    id: "or-a-033", type: "orthography",
    q: "あたらしい ホテルは [[えき]]の ちかくに あります。",
    options: ["駅", "馬", "駐", "験"], answer: 0,
    exp: {
      pt: "O hotel novo fica perto da estação.",
      parts: [["あたらしい（新しい）", "novo"], ["ホテル", "hotel"], ["は", "partícula de tópico"], ["駅（えき）", "estação (de trem)"], ["の ちかくに（の近くに）", "perto de"], ["あります", "fica / há (localização)"]],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação (de trem)", ex: "駅前（えきまえ）= em frente à estação" },
        { k: "馬", read: "うま (kun) ／ バ (on)", mean: "cavalo", ex: "馬（うま）= cavalo" }
      ],
      why: "「えき」 escreve-se 駅: o radical 馬 (cavalo, lembrando os antigos postos de correio e cavalos) à esquerda + 尺 à direita. 馬 sozinho significa 'cavalo'; 駐 e 験 também usam 馬 à esquerda, mas com outros componentes à direita.",
      opts: ["駅 = えき (estação) ✔", "馬 — 馬（うま）= cavalo; falta o componente 尺 à direita", "駐 — 駐（チュウ）= estacionar (駐車場 ちゅうしゃじょう = estacionamento)", "験 — 験（ケン）= testar, provar (試験 しけん = exame/prova)"]
    },
    tags: ["駅"]
  },
  {
    id: "or-a-034", type: "orthography",
    q: "この [[みち]]を まっすぐ いって ください。",
    options: ["首", "通", "道", "近"], answer: 2,
    exp: {
      pt: "Por favor, siga reto por esta rua.",
      parts: [["この", "esta/este"], ["道（みち）", "rua, caminho, estrada"], ["を", "partícula de trajeto percorrido (com verbos de movimento)"], ["まっすぐ", "reto, em linha reta"], ["いって ください（行ってください）", "por favor vá/siga — forma ～てください de 行く"]],
      kanji: [
        { k: "道", read: "みち (kun) ／ ドウ (on)", mean: "caminho, rua, via", ex: "水道（すいどう）= água encanada" },
        { k: "近", read: "ちか(い) (kun) ／ キン (on)", mean: "perto, próximo", ex: "近（ちか）い = perto" }
      ],
      why: "「みち」 escreve-se 道: o radical de caminho/movimento 辶 (しんにゅう) envolvendo 首 (cabeça/direção). 首 sozinho significa 'pescoço'; 通 e 近 também usam 辶, mas têm outro interior.",
      opts: ["首 — 首（くび）= pescoço; falta o radical de caminho 辶", "通 — 通（とお）る = passar / 通（かよ）う = frequentar", "道 = みち (caminho/rua) ✔", "近 — 近（ちか）い = perto (辶 + 斤)"]
    },
    tags: ["道"]
  },
  {
    id: "or-a-035", type: "orthography",
    q: "あそこの [[みせ]]で パンを かいました。",
    options: ["広", "店", "度", "病"], answer: 1,
    exp: {
      pt: "Comprei pão naquela loja ali.",
      parts: [["あそこの", "de lá / aquela ali"], ["店（みせ）", "loja"], ["で", "em (local da ação)"], ["パン", "pão"], ["を", "partícula de objeto direto"], ["かいました（買いました）", "comprei — passado educado de 買う"]],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja, estabelecimento", ex: "喫茶店（きっさてん）= cafeteria" },
        { k: "広", read: "ひろ(い) (kun) ／ コウ (on)", mean: "amplo, espaçoso", ex: "広（ひろ）い = amplo, espaçoso" }
      ],
      why: "「みせ」 escreve-se 店: o radical de telhado/construção 广 (まだれ) + 占 embaixo. 広 (amplo) e 度 (vez/grau) também têm 广, e 病 (doença) usa o radical parecido 疒.",
      opts: ["広 — 広（ひろ）い = amplo, espaçoso (广 + ム)", "店 = みせ (loja) ✔", "度 — 度（ド）= vez, grau (今度 こんど = desta/próxima vez)", "病 — 病（ビョウ）= doença (病院 びょういん = hospital; radical 疒)"]
    },
    tags: ["店"]
  },
  {
    id: "or-a-036", type: "orthography",
    q: "としょかんで にほんごの [[ほん]]を かりました。",
    options: ["木", "休", "体", "本"], answer: 3,
    exp: {
      pt: "Peguei emprestado um livro de japonês na biblioteca.",
      parts: [["としょかん（図書館）", "biblioteca"], ["で", "em (local da ação)"], ["にほんご（日本語）", "língua japonesa"], ["の", "partícula de ligação ('de')"], ["本（ほん）", "livro"], ["を", "partícula de objeto direto"], ["かりました（借りました）", "peguei emprestado — passado educado de 借りる"]],
      kanji: [
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem, contador de objetos compridos", ex: "日本（にほん）= Japão" },
        { k: "木", read: "き (kun) ／ モク・ボク (on)", mean: "árvore, madeira", ex: "木曜日（もくようび）= quinta-feira" }
      ],
      why: "「ほん」 escreve-se 本: o kanji 木 (árvore) com um traço horizontal marcando a raiz/base ('origem' → livro). Não confunda com 木 (árvore, sem o traço embaixo), 休 (descansar = pessoa 亻 + árvore 木) ou 体 (corpo = pessoa 亻 + 本).",
      opts: ["木 — 木（き）= árvore; falta o traço horizontal na base", "休 — 休（やす）む = descansar (亻 + 木)", "体 — 体（からだ）= corpo (亻 + 本)", "本 = ほん (livro) ✔"]
    },
    tags: ["本"]
  }
);

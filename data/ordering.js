window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "od-001", type: "ordering",
    q: "A「すみません、つぎの {{blanks}} まがって ください。」\nB「はい、わかりました。」",
    pieces: ["しんごう", "を", "{右|みぎ}", "に"],
    star: 2,
    exp: {
      pt: "A: \"Com licença, por favor vire à direita no próximo semáforo.\" / B: \"Sim, entendido.\"",
      full: "つぎの しんごうを 右に まがって ください。",
      parts: [
        ["すみません", "com licença / desculpe"],
        ["つぎの", "próximo(a) (つぎ + の)"],
        ["しんごう", "semáforo"],
        ["を", "partícula que marca o ponto onde se vira"],
        ["右（みぎ）", "direita"],
        ["に", "partícula de direção (para a direita)"],
        ["まがって ください", "por favor, vire (まがる na forma-て + ください)"],
        ["はい、わかりました", "sim, entendi"]
      ],
      kanji: [
        { k: "右", read: "みぎ (kun) ／ ウ・ユウ (on)", mean: "direita", ex: "右手（みぎて）= mão direita" }
      ],
      why: "A estrutura para indicar onde virar é 「[ponto] を [direção] に まがる」. Assim: 1ª 「しんごう」 (substantivo ligado a 「つぎの」), 2ª 「を」 (marca o ponto de referência), 3ª 「右」 (direção — posição do ★), 4ª 「に」 (liga a direção ao verbo 「まがって」)."
    }
  },
  {
    id: "od-002", type: "ordering",
    q: "{駅|えき}の {{blanks}} ざっしを {買|か}いました。",
    pieces: ["{近|ちか}く", "に", "ある", "{本屋|ほんや}で"],
    star: 1,
    exp: {
      pt: "Comprei uma revista na livraria que fica perto da estação.",
      full: "駅の 近くに ある 本屋で ざっしを 買いました。",
      parts: [
        ["駅（えき）の", "da estação"],
        ["近く（ちかく）", "perto / proximidades (substantivo)"],
        ["に", "partícula de localização (com ある)"],
        ["ある", "existir / ficar (forma de dicionário modificando 本屋)"],
        ["本屋（ほんや）で", "na livraria (で marca o local da ação)"],
        ["ざっしを", "revista (objeto direto)"],
        ["買いました（かいました）", "comprei (passado educado de 買う)"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação de trem", ex: "駅前（えきまえ）= em frente à estação" },
        { k: "近", read: "ちか(い) (kun) ／ キン (on)", mean: "perto", ex: "近い（ちかい）= perto" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro / origem", ex: "本（ほん）= livro" },
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買い物（かいもの）= compras" }
      ],
      why: "Em japonês, a oração que descreve um substantivo vem ANTES dele, na forma simples. 「駅の 近くに ある」 (que fica perto da estação) modifica 「本屋」: 1ª 「近く」 (liga-se a 「駅の」), 2ª 「に」 (localização com 「ある」 — posição do ★), 3ª 「ある」 (verbo na forma de dicionário antes do substantivo), 4ª 「本屋で」 (local onde a compra aconteceu)."
    }
  },
  {
    id: "od-003", type: "ordering",
    q: "これは きのう {駅|えき}の {{blanks}} {時計|とけい}です。",
    pieces: ["まえ", "の", "{店|みせ}で", "{買|か}った"],
    star: 0,
    exp: {
      pt: "Este é o relógio que comprei ontem na loja em frente à estação.",
      full: "これは きのう 駅の まえの 店で 買った 時計です。",
      parts: [
        ["これは", "isto (tópico)"],
        ["きのう", "ontem"],
        ["駅（えき）の まえの", "em frente à estação"],
        ["店（みせ）で", "na loja (で indica local da ação)"],
        ["買った（かった）", "que comprei (forma-た modificando 時計)"],
        ["時計（とけい）です", "é um relógio (leitura especial de 時+計)"]
      ],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja", ex: "お店（おみせ）= loja" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "tempo / hora", ex: "時計（とけい）= relógio (leitura especial)" },
        { k: "計", read: "はか(る) (kun) ／ ケイ (on)", mean: "medir / calcular", ex: "時計（とけい）= relógio" }
      ],
      why: "A cadeia modificadora vem antes de 「時計」: 1ª 「まえ」 (frente, ligada a 「駅の」 — posição do ★), 2ª 「の」 (liga 「駅の まえ」 ao substantivo seguinte), 3ª 「店で」 (na loja — local onde ocorreu a compra), 4ª 「買った」 (forma passada simples que modifica diretamente 「時計」)."
    }
  },
  {
    id: "od-004", type: "ordering",
    q: "テーブルの {上|うえ}に {{blanks}} あります。",
    pieces: ["{赤|あか}くて", "まるい", "りんご", "が"],
    star: 3,
    exp: {
      pt: "Há uma maçã vermelha e redonda em cima da mesa.",
      full: "テーブルの 上に 赤くて まるい りんごが あります。",
      parts: [
        ["テーブルの 上（うえ）に", "em cima da mesa"],
        ["赤くて（あかくて）", "vermelha e… (forma-て de 赤い)"],
        ["まるい", "redonda (adjetivo-い)"],
        ["りんご", "maçã"],
        ["が", "partícula de sujeito (com あります)"],
        ["あります", "há / existe (para objetos inanimados)"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima / acima", ex: "上手（じょうず）= habilidoso" },
        { k: "赤", read: "あか(い) (kun) ／ セキ (on)", mean: "vermelho", ex: "赤い（あかい）= vermelho" }
      ],
      why: "Para ligar dois adjetivos-い antes de um substantivo, o primeiro vai para a forma-て (い → くて) e o segundo fica na forma de dicionário: 1ª 「赤くて」 (conecta ao adjetivo seguinte), 2ª 「まるい」 (modifica o substantivo), 3ª 「りんご」 (substantivo), 4ª 「が」 (marca o sujeito de 「あります」 — posição do ★)."
    }
  },
  {
    id: "od-005", type: "ordering",
    q: "A「どんな へやが いいですか。」\nB「{{blanks}} へやが いいです。」",
    pieces: ["{駅|えき}から", "{近|ちか}くて", "しずか", "な"],
    star: 2,
    exp: {
      pt: "A: \"Que tipo de quarto você prefere?\" / B: \"Prefiro um quarto perto da estação e silencioso.\"",
      full: "駅から 近くて しずかな へやが いいです。",
      parts: [
        ["どんな", "que tipo de"],
        ["へやが いいですか", "qual quarto é bom / prefere?"],
        ["駅（えき）から", "a partir da estação / da estação"],
        ["近くて（ちかくて）", "perto e… (forma-て de 近い)"],
        ["しずかな", "silencioso(a) (adjetivo-な + な antes de substantivo)"],
        ["へやが いいです", "um quarto… é bom / prefiro um quarto…"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "東京駅（とうきょうえき）= Estação de Tóquio" },
        { k: "近", read: "ちか(い) (kun) ／ キン (on)", mean: "perto", ex: "近く（ちかく）= proximidades" }
      ],
      why: "A expressão 「駅から 近い」 significa \"perto da estação\". Para ligar a outro adjetivo antes de 「へや」, usamos a forma-て: 1ª 「駅から」 (modifica 「近くて」), 2ª 「近くて」 (adjetivo-い na forma-て), 3ª 「しずか」 (adjetivo-な — posição do ★), 4ª 「な」 (obrigatório entre um adjetivo-な e o substantivo 「へや」)."
    }
  },
  {
    id: "od-006", type: "ordering",
    q: "{日曜日|にちようび}に {友|とも}だちと {{blanks}} {行|い}きます。",
    pieces: ["{日本|にほん}の", "{映画|えいが}", "を", "{見|み}に"],
    star: 0,
    exp: {
      pt: "No domingo vou assistir a um filme japonês com meu amigo.",
      full: "日曜日に 友だちと 日本の 映画を 見に 行きます。",
      parts: [
        ["日曜日（にちようび）に", "no domingo"],
        ["友だち（ともだち）と", "com um amigo"],
        ["日本（にほん）の 映画（えいが）を", "filme japonês (objeto direto de 見る)"],
        ["見に（みに）", "para assistir (raiz ます de 見る + に de propósito)"],
        ["行きます（いきます）", "vou (verbo de movimento)"]
      ],
      kanji: [
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia / sol", ex: "日曜日（にちようび）= domingo" },
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友だち（ともだち）= amigo" },
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver / assistir", ex: "見る（みる）= ver" },
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "行く（いく）= ir" }
      ],
      why: "Para expressar o propósito de ir a algum lugar, usa-se 「[objeto] を [verbo raiz-ます] に 行きます」. Assim: 1ª 「日本の」 (modifica o substantivo seguinte — posição do ★), 2ª 「映画」 (filme), 3ª 「を」 (marca o objeto direto de 「見る」), 4ª 「見に」 (propósito imediatamente antes de 「行きます」)."
    }
  },
  {
    id: "od-007", type: "ordering",
    q: "わたしは {夏|なつ}より {{blanks}} すきです。",
    pieces: ["{冬|ふゆ}", "の", "ほう", "が"],
    star: 1,
    exp: {
      pt: "Eu gosto mais do inverno do que do verão.",
      full: "わたしは 夏より 冬の ほうが すきです。",
      parts: [
        ["わたしは", "eu (tópico)"],
        ["夏（なつ）より", "do que o verão (より = mais do que)"],
        ["冬（ふゆ）の ほうが", "o inverno (lado preferido na comparação)"],
        ["すきです", "gosto (adjetivo-な; usa が para o alvo)"]
      ],
      kanji: [
        { k: "夏", read: "なつ (kun) ／ カ (on)", mean: "verão", ex: "夏休み（なつやすみ）= férias de verão" },
        { k: "冬", read: "ふゆ (kun) ／ トウ (on)", mean: "inverno", ex: "冬休み（ふゆやすみ）= férias de inverno" }
      ],
      why: "Na estrutura de comparação 「A より B の ほうが [adjetivo]」 (B é mais ... do que A), 「の ほう が」 forma um bloco fixo após o substantivo preferido: 1ª 「冬」 (o lado preferido), 2ª 「の」 (liga o substantivo a 「ほう」 — posição do ★), 3ª 「ほう」 (lado/opção), 4ª 「が」 (partícula pedida por 「すきです」)."
    }
  },
  {
    id: "od-008", type: "ordering",
    q: "くだものの {{blanks}} いちばん すきです。",
    pieces: ["なか", "で", "りんご", "が"],
    star: 3,
    exp: {
      pt: "Entre as frutas, maçã é a que eu mais gosto.",
      full: "くだものの なかで りんごが いちばん すきです。",
      parts: [
        ["くだものの", "das frutas"],
        ["なかで", "entre / dentro de (grupo de comparação)"],
        ["りんご", "maçã"],
        ["が", "partícula de objeto de 好き"],
        ["いちばん すきです", "gosto mais (superlativo)"]
      ],
      kanji: [],
      why: "O superlativo em japonês segue o molde 「[grupo] の なかで [item] が いちばん [adjetivo]」: 1ª 「なか」 (liga-se a 「くだものの」), 2ª 「で」 (delimita o grupo de comparação), 3ª 「りんご」 (o item escolhido), 4ª 「が」 (partícula usada com 「すきです」 — posição do ★)."
    }
  },
  {
    id: "od-009", type: "ordering",
    q: "{学校|がっこう}は {午前|ごぜん} 9{時|じ} {{blanks}} です。",
    pieces: ["から", "{午後|ごご}", "3{時|じ}", "まで"],
    star: 2,
    exp: {
      pt: "A escola é das 9h da manhã até as 3h da tarde.",
      full: "学校は 午前 9時から 午後 3時まで です。",
      parts: [
        ["学校（がっこう）は", "a escola (tópico)"],
        ["午前（ごぜん）9時（くじ）", "9 horas da manhã (atenção: くじ, não きゅうじ)"],
        ["から", "a partir de / das"],
        ["午後（ごご）3時（さんじ）", "3 horas da tarde"],
        ["まで", "até"],
        ["です", "é (cópula educada)"]
      ],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar", ex: "学生（がくせい）= estudante" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" },
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午前（ごぜん）= manhã (AM)" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes / frente", ex: "名前（なまえ）= nome" },
        { k: "後", read: "うし(ろ)・あと (kun) ／ ゴ (on)", mean: "depois / atrás", ex: "午後（ごご）= tarde (PM)" }
      ],
      why: "O intervalo de tempo usa sempre 「[início] から [fim] まで」. Assim: 1ª 「から」 (segue 「午前 9時」), 2ª 「午後」 (período da tarde, antes da hora), 3ª 「3時」 (horário final — posição do ★), 4ª 「まで」 (fecha o intervalo antes de 「です」)."
    }
  },
  {
    id: "od-010", type: "ordering",
    q: "{日本|にほん}へ {{blanks}} {日本語|にほんご}を べんきょうしました。",
    pieces: ["{来|く}る", "まえ", "に", "{国|くに}で"],
    star: 0,
    exp: {
      pt: "Estudei japonês no meu país antes de vir para o Japão.",
      full: "日本へ 来る まえに 国で 日本語を べんきょうしました。",
      parts: [
        ["日本（にほん）へ", "para o Japão"],
        ["来る（くる）", "vir (forma de dicionário usada antes de まえに)"],
        ["まえに", "antes de (sempre após forma de dicionário)"],
        ["国（くに）で", "no meu país (で indica local da ação)"],
        ["日本語（にほんご）を", "língua japonesa (objeto direto)"],
        ["べんきょうしました", "estudei"]
      ],
      kanji: [
        { k: "来", read: "く(る) (kun) ／ ライ (on)", mean: "vir", ex: "来週（らいしゅう）= semana que vem" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "外国（がいこく）= país estrangeiro" },
        { k: "語", read: "かた(る) (kun) ／ ゴ (on)", mean: "língua / idioma", ex: "英語（えいご）= língua inglesa" }
      ],
      why: "A expressão 「[verbo na forma de dicionário] まえに」 significa \"antes de ...\", mesmo quando a frase principal está no passado. Logo: 1ª 「来る」 (verbo de movimento que completa 「日本へ」 — posição do ★), 2ª 「まえ」 (antes), 3ª 「に」 (partícula de 「まえに」), 4ª 「国で」 (local onde ocorreu o estudo na oração principal)."
    }
  },
  {
    id: "od-011", type: "ordering",
    q: "ばんごはんを {{blanks}} テレビを {見|み}ます。",
    pieces: ["{食|た}べた", "あと", "で", "いつも"],
    star: 1,
    exp: {
      pt: "Depois de jantar, eu sempre assisto TV.",
      full: "ばんごはんを 食べた あとで いつも テレビを 見ます。",
      parts: [
        ["ばんごはんを", "jantar (objeto direto de 食べる)"],
        ["食べた（たべた）", "comi / ter comido (forma-た usada antes de あとで)"],
        ["あとで", "depois de"],
        ["いつも", "sempre"],
        ["テレビを 見ます（みます）", "assisto TV"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べ物（たべもの）= comida" },
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver", ex: "見ます（みます）= ver / assistir" }
      ],
      why: "Diferente de 「まえに」 (que pede forma de dicionário), 「あとで」 (depois de) exige o verbo na forma-た: 1ª 「食べた」 (liga-se a 「ばんごはんを」), 2ª 「あと」 (depois — posição do ★), 3ª 「で」 (completa 「あとで」), 4ª 「いつも」 (advérbio de frequência que inicia a oração principal 「テレビを 見ます」)."
    }
  },
  {
    id: "od-012", type: "ordering",
    q: "{父|ちち}は {毎朝|まいあさ} {{blanks}} {新聞|しんぶん}を {読|よ}みます。",
    pieces: ["コーヒー", "を", "{飲|の}み", "ながら"],
    star: 3,
    exp: {
      pt: "Meu pai lê jornal todas as manhãs enquanto toma café.",
      full: "父は 毎朝 コーヒーを 飲みながら 新聞を 読みます。",
      parts: [
        ["父（ちち）は", "meu pai (tópico)"],
        ["毎朝（まいあさ）", "todas as manhãs"],
        ["コーヒーを", "café (objeto direto)"],
        ["飲みながら（のみながら）", "enquanto bebe (raiz ます de 飲む + ながら)"],
        ["新聞（しんぶん）を 読みます（よみます）", "lê o jornal"]
      ],
      kanji: [
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai (próprio)", ex: "お父さん（おとうさん）= pai (educado)" },
        { k: "毎", read: "マイ (on)", mean: "todo / cada", ex: "毎日（まいにち）= todos os dias" },
        { k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" },
        { k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新聞（しんぶん）= jornal" },
        { k: "聞", read: "き(く) (kun) ／ ブン (on)", mean: "ouvir", ex: "聞く（きく）= ouvir / perguntar" },
        { k: "読", read: "よ(む) (kun) ／ ドク (on)", mean: "ler", ex: "読む（よむ）= ler" }
      ],
      why: "A forma 「[raiz-ます] + ながら」 indica duas ações feitas ao mesmo tempo pela mesma pessoa (a ação principal fica no final da frase): 1ª 「コーヒー」 (objeto), 2ª 「を」 (marca o objeto direto), 3ª 「飲み」 (raiz-ます de 「飲む」), 4ª 「ながら」 (enquanto — posição do ★)."
    }
  },
  {
    id: "od-013", type: "ordering",
    q: "{日曜日|にちようび}は {家|いえ}で {本|ほん}を {読|よ}んだり、{{blanks}} します。",
    pieces: ["こうえんの", "なか", "を", "さんぽしたり"],
    star: 2,
    exp: {
      pt: "Aos domingos, faço coisas como ler livros em casa e passear no parque.",
      full: "日曜日は 家で 本を 読んだり、こうえんの なかを さんぽしたり します。",
      parts: [
        ["日曜日（にちようび）は", "aos domingos"],
        ["家（いえ）で", "em casa"],
        ["本（ほん）を 読んだり（よんだり）", "coisas como ler livros"],
        ["こうえんの なかを", "pelo parque (を marca o espaço percorrido)"],
        ["さんぽしたり します", "faço coisas como passear (〜たり 〜たり します)"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家族（かぞく）= família" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro", ex: "本屋（ほんや）= livraria" }
      ],
      why: "O padrão 「〜たり、〜たり します」 lista exemplos de ações e sempre termina com 「します」. Na segunda ação: 1ª 「こうえんの」 (do parque), 2ª 「なか」 (interior, ligado a 「こうえんの」), 3ª 「を」 (partícula de percurso usada com 「さんぽする」 — posição do ★), 4ª 「さんぽしたり」 (fecha o par com 「読んだり」 antes de 「します」)."
    }
  },
  {
    id: "od-014", type: "ordering",
    q: "わたしは まだ {{blanks}} ありません。",
    pieces: ["{日本|にほん}へ", "{行|い}った", "こと", "が"],
    star: 0,
    exp: {
      pt: "Eu ainda nunca fui ao Japão.",
      full: "わたしは まだ 日本へ 行った ことが ありません。",
      parts: [
        ["わたしは", "eu (tópico)"],
        ["まだ", "ainda (com negativo = ainda não)"],
        ["日本（にほん）へ", "ao Japão / para o Japão"],
        ["行った（いった）", "fui (forma-た de 行く)"],
        ["ことが ありません", "não tenho a experiência de (nunca fiz)"]
      ],
      kanji: [
        { k: "日", read: "ひ (kun) ／ ニチ・ニ (on)", mean: "sol / dia", ex: "日本（にほん）= Japão" },
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "行った（いった）= fui (irregular na forma-た)" }
      ],
      why: "Para falar de experiências passadas usa-se 「[verbo forma-た] ことが あります／ありません」: 1ª 「日本へ」 (destino do movimento — posição do ★), 2ª 「行った」 (verbo na forma-た que modifica 「こと」), 3ª 「こと」 (substantivo \"fato/experiência\"), 4ª 「が」 (partícula obrigatória antes de 「ありません」)."
    }
  },
  {
    id: "od-015", type: "ordering",
    q: "{母|はは}は {{blanks}} じょうずです。",
    pieces: ["ピアノ", "を", "ひく", "のが"],
    star: 1,
    exp: {
      pt: "Minha mãe toca piano muito bem.",
      full: "母は ピアノを ひく のが じょうずです。",
      parts: [
        ["母（はは）は", "minha mãe (tópico)"],
        ["ピアノを", "piano (objeto direto)"],
        ["ひく", "tocar instrumento de corda/tecla (forma de dicionário)"],
        ["のが", "o ato de… (の nominaliza o verbo + が de じょうず)"],
        ["じょうずです", "é habilidosa / boa em"]
      ],
      kanji: [
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe (própria)", ex: "お母さん（おかあさん）= mãe (educado)" }
      ],
      why: "Para dizer que alguém é bom em fazer uma ação, nominalizamos o verbo na forma de dicionário com 「の」 e usamos 「が じょうずです」: 1ª 「ピアノ」 (instrumento), 2ª 「を」 (objeto direto — posição do ★), 3ª 「ひく」 (verbo na forma de dicionário), 4ª 「のが」 (nominalizador + partícula antes de 「じょうずです」)."
    }
  },
  {
    id: "od-016", type: "ordering",
    q: "A「すみません、ここに {{blanks}} いいですか。」\nB「ええ、どうぞ。」",
    pieces: ["{名前|なまえ}", "を", "{書|か}いて", "も"],
    star: 3,
    exp: {
      pt: "A: \"Com licença, posso escrever meu nome aqui?\" / B: \"Sim, pode ficar à vontade.\"",
      full: "ここに 名前を 書いても いいですか。",
      parts: [
        ["ここに", "aqui (local onde o resultado da escrita fica)"],
        ["名前（なまえ）を", "nome (objeto direto)"],
        ["書いても（かいても）", "mesmo escrevendo / escrever (forma-て de 書く + も)"],
        ["いいですか", "está tudo bem? / posso…?"],
        ["ええ、どうぞ", "sim, por favor / fique à vontade"]
      ],
      kanji: [
        { k: "名", read: "な (kun) ／ メイ (on)", mean: "nome", ex: "有名（ゆうめい）= famoso" },
        { k: "書", read: "か(く) (kun) ／ ショ (on)", mean: "escrever", ex: "書く（かく）= escrever" }
      ],
      why: "Para pedir permissão usa-se 「[verbo forma-て] も いいですか」: 1ª 「名前」 (substantivo), 2ª 「を」 (objeto direto), 3ª 「書いて」 (forma-て de 「書く」), 4ª 「も」 (liga 「書いて」 a 「いいですか」 — posição do ★)."
    }
  },
  {
    id: "od-017", type: "ordering",
    q: "この へやで {{blanks}} いけません。",
    pieces: ["しゃしん", "を", "とって", "は"],
    star: 2,
    exp: {
      pt: "Não se pode tirar fotos nesta sala.",
      full: "この へやで しゃしんを とっては いけません。",
      parts: [
        ["この へやで", "nesta sala (で marca o local da ação)"],
        ["しゃしんを", "foto(s) (objeto direto)"],
        ["とっては", "tirar (forma-て de とる + は)"],
        ["いけません", "não pode / é proibido (〜ては いけません)"]
      ],
      kanji: [],
      why: "A proibição em japonês usa a estrutura 「[verbo forma-て] は いけません」: 1ª 「しゃしん」 (foto), 2ª 「を」 (objeto direto de 「とる」), 3ª 「とって」 (forma-て de 「とる」 — posição do ★), 4ª 「は」 (partícula que completa 「〜ては いけません」)."
    }
  },
  {
    id: "od-018", type: "ordering",
    q: "まだ {{blanks}} ください。",
    pieces: ["へやの", "でんき", "を", "けさないで"],
    star: 0,
    exp: {
      pt: "Por favor, ainda não apague a luz do quarto.",
      full: "まだ へやの でんきを けさないで ください。",
      parts: [
        ["まだ", "ainda"],
        ["へやの でんきを", "a luz do quarto"],
        ["けさないで ください", "por favor, não apague (forma-ない de けす + で ください)"]
      ],
      kanji: [],
      why: "Para pedir educadamente que alguém NÃO faça algo, usa-se 「[forma-ない] で ください」: 1ª 「へやの」 (do quarto — posição do ★), 2ª 「でんき」 (luz/eletricidade, ligada a 「へやの」), 3ª 「を」 (objeto direto), 4ª 「けさないで」 (forma negativa antes de 「ください」)."
    }
  },
  {
    id: "od-019", type: "ordering",
    q: "A「あついですね。」\nB「じゃあ、{{blanks}} ください。」",
    pieces: ["あそこの", "まど", "を", "あけて"],
    star: 1,
    exp: {
      pt: "A: \"Está quente, né?\" / B: \"Então, por favor abra aquela janela ali.\"",
      full: "じゃあ、あそこの まどを あけて ください。",
      parts: [
        ["あついですね", "está calor, né?"],
        ["じゃあ", "então / nesse caso"],
        ["あそこの", "de lá / aquela ali"],
        ["まどを", "janela (objeto direto)"],
        ["あけて ください", "por favor, abra (forma-て de あける + ください)"]
      ],
      kanji: [],
      why: "Para fazer um pedido educado usamos 「[objeto] を [forma-て] ください」: 1ª 「あそこの」 (modifica o substantivo seguinte), 2ª 「まど」 (janela — posição do ★), 3ª 「を」 (objeto direto), 4ª 「あけて」 (forma-て antes de 「ください」)."
    }
  },
  {
    id: "od-020", type: "ordering",
    q: "のどが かわきましたから、{{blanks}} {飲|の}みたいです。",
    pieces: ["なにか", "つめたい", "もの", "を"],
    star: 3,
    exp: {
      pt: "Porque estou com sede, quero beber alguma coisa gelada.",
      full: "のどが かわきましたから、なにか つめたい ものを 飲みたいです。",
      parts: [
        ["のどが かわきました", "estou com sede (lit.: a garganta secou)"],
        ["から", "porque / por isso"],
        ["なにか", "alguma coisa"],
        ["つめたい もの", "coisa gelada (adjetivo-い + もの)"],
        ["を", "partícula de objeto direto"],
        ["飲みたいです（のみたいです）", "quero beber (raiz ます de 飲む + たいです)"]
      ],
      kanji: [
        { k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber", ex: "飲む（のむ）= beber" }
      ],
      why: "A expressão 「なにか + [adjetivo] + もの」 significa \"alguma coisa [adjetivo]\" e segue sempre essa ordem fixa (nunca 「つめたい なにか」): 1ª 「なにか」, 2ª 「つめたい」 (modifica 「もの」), 3ª 「もの」 (coisa), 4ª 「を」 (objeto direto antes de 「飲みたいです」 — posição do ★)."
    }
  },
  {
    id: "od-021", type: "ordering",
    q: "{毎日|まいにち} れんしゅうしましたから、{日本語|にほんご} {{blanks}} なりました。",
    pieces: ["が", "まえ", "より", "じょうずに"],
    star: 2,
    exp: {
      pt: "Porque pratiquei todos os dias, fiquei melhor em japonês do que antes.",
      full: "毎日 れんしゅうしましたから、日本語が まえより じょうずに なりました。",
      parts: [
        ["毎日（まいにち）", "todos os dias"],
        ["れんしゅうしましたから", "porque pratiquei"],
        ["日本語（にほんご）が", "língua japonesa (が marca o alvo de じょうず)"],
        ["まえより", "do que antes (まえ + より)"],
        ["じょうずに なりました", "fiquei habilidoso (adjetivo-な + に + なる)"]
      ],
      kanji: [
        { k: "毎", read: "マイ (on)", mean: "cada / todo", ex: "毎週（まいしゅう）= toda semana" },
        { k: "語", read: "かた(る) (kun) ／ ゴ (on)", mean: "língua / palavra", ex: "日本語（にほんご）= japonês" }
      ],
      why: "Para indicar mudança de estado com adjetivo-な, usa-se 「[adjetivo-な] に なります」: 1ª 「が」 (partícula pedida por 「じょうず」 após 「日本語」), 2ª 「まえ」 (antes), 3ª 「より」 (\"do que\", formando 「まえより」 — posição do ★), 4ª 「じょうずに」 (liga-se diretamente a 「なりました」)."
    }
  },
  {
    id: "od-022", type: "ordering",
    q: "にわの {{blanks}} なりました。",
    pieces: ["{木|き}", "が", "とても", "{大|おお}きく"],
    star: 0,
    exp: {
      pt: "A árvore do jardim ficou muito grande.",
      full: "にわの 木が とても 大きく なりました。",
      parts: [
        ["にわの", "do jardim"],
        ["木（き）が", "a árvore (sujeito)"],
        ["とても", "muito"],
        ["大きく（おおきく）なりました", "ficou grande (adjetivo-い: い → く + なる)"]
      ],
      kanji: [
        { k: "木", read: "き (kun) ／ モク (on)", mean: "árvore / madeira", ex: "木曜日（もくようび）= quinta-feira" },
        { k: "大", read: "おお(きい) (kun) ／ ダイ・タイ (on)", mean: "grande", ex: "大きい（おおきい）= grande" }
      ],
      why: "Com adjetivos-い, a mudança de estado usa 「い → く + なります」: 1ª 「木」 (substantivo ligado a 「にわの」 — posição do ★), 2ª 「が」 (sujeito da mudança), 3ª 「とても」 (modifica 「大きく」), 4ª 「大きく」 (forma adverbial imediatamente antes de 「なりました」)."
    }
  },
  {
    id: "od-023", type: "ordering",
    q: "A「あしたの ごご、{{blanks}} か。」\nB「ええ、いいですね。」",
    pieces: ["{新|あたら}しい", "きっさてん", "へ", "{行|い}きません"],
    star: 1,
    exp: {
      pt: "A: \"Amanhã à tarde, não quer ir à cafeteria nova?\" / B: \"Sim, ótima ideia!\"",
      full: "あしたの ごご、新しい きっさてんへ 行きませんか。",
      parts: [
        ["あしたの ごご", "amanhã à tarde"],
        ["新しい（あたらしい）", "novo(a) (adjetivo-い)"],
        ["きっさてん", "cafeteria"],
        ["へ", "para (partícula de direção)"],
        ["行きませんか（いきませんか）", "vamos…? / não quer ir…? (convite educado)"],
        ["ええ、いいですね", "sim, parece ótimo"]
      ],
      kanji: [
        { k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新しい（あたらしい）= novo" },
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "行きます（いきます）= ir" }
      ],
      why: "「〜ませんか」 faz um convite educado. A cadeia do destino segue a ordem natural: 1ª 「新しい」 (adjetivo que modifica 「きっさてん」), 2ª 「きっさてん」 (substantivo de lugar — posição do ★), 3ª 「へ」 (direção), 4ª 「行きません」 (antes da partícula interrogativa 「か」)."
    }
  },
  {
    id: "od-024", type: "ordering",
    q: "A「その にもつ、おもいですね。{{blanks}} か。」\nB「ありがとうございます。」",
    pieces: ["{私|わたし}", "が", "もち", "ましょう"],
    star: 3,
    exp: {
      pt: "A: \"Essa bagagem está pesada, né? Quer que eu carregue?\" / B: \"Muito obrigado(a).\"",
      full: "私が もちましょうか。",
      parts: [
        ["その にもつ", "essa bagagem / esse volume"],
        ["おもいですね", "é pesado, né?"],
        ["私（わたし）が", "eu (が enfatiza quem vai fazer a ação)"],
        ["もちましょうか", "posso carregar para você? (raiz ます de もつ + ましょうか)"],
        ["ありがとうございます", "muito obrigado(a)"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私（わたし）= eu" }
      ],
      why: "「〜ましょうか」 serve para oferecer ajuda ao ouvinte: 1ª 「私」 (sujeito), 2ª 「が」 (destaca \"eu\" como quem se oferece para ajudar), 3ª 「もち」 (raiz-ます do verbo 「もつ」, carregar/segurar), 4ª 「ましょう」 (antes de 「か」 — posição do ★)."
    }
  },
  {
    id: "od-025", type: "ordering",
    q: "A「たなかさんは どこですか。」\nB「いま {{blanks}} いますよ。」",
    pieces: ["{教室|きょうしつ}の", "{外|そと}", "で", "まって"],
    star: 2,
    exp: {
      pt: "A: \"Onde está o Sr. Tanaka?\" / B: \"Ele está esperando lá fora da sala de aula agora.\"",
      full: "いま 教室の 外で まって いますよ。",
      parts: [
        ["たなかさんは どこですか", "onde está o Sr. Tanaka?"],
        ["いま", "agora"],
        ["教室（きょうしつ）の 外（そと）で", "do lado de fora da sala de aula (で = local da ação)"],
        ["まって いますよ", "está esperando (forma-て de まつ + います + よ informativo)"]
      ],
      kanji: [
        { k: "外", read: "そと (kun) ／ ガイ (on)", mean: "fora / exterior", ex: "外国（がいこく）= país estrangeiro" }
      ],
      why: "Ação em andamento usa 「[local] で [verbo forma-て] います」: 1ª 「教室の」 (da sala de aula), 2ª 「外」 (lado de fora, ligado a 「教室の」), 3ª 「で」 (marca o local onde ocorre a ação 「まつ」 — posição do ★), 4ª 「まって」 (forma-て de 「まつ」 antes de 「いますよ」)."
    }
  },
  {
    id: "od-026", type: "ordering",
    q: "あの {{blanks}} {人|ひと}は だれですか。",
    pieces: ["{白|しろ}い", "ぼうし", "を", "かぶっている"],
    star: 0,
    exp: {
      pt: "Quem é aquela pessoa que está usando um chapéu branco?",
      full: "あの 白い ぼうしを かぶっている 人は だれですか。",
      parts: [
        ["あの", "aquele(a) (lá longe)"],
        ["白い（しろい）", "branco(a) (adjetivo-い)"],
        ["ぼうしを", "chapéu / boné (objeto direto)"],
        ["かぶっている", "está usando na cabeça (forma simples de 〜て います)"],
        ["人（ひと）は だれですか", "quem é a pessoa?"]
      ],
      kanji: [
        { k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "白い（しろい）= branco" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "日本人（にほんじん）= japonês(a)" }
      ],
      why: "Para identificar alguém pelo que está vestindo, usamos a forma simples 「〜て いる」 antes de 「人」 (e o verbo 「かぶる」 para itens na cabeça): 1ª 「白い」 (modifica 「ぼうし」 — posição do ★), 2ª 「ぼうし」 (chapéu), 3ª 「を」 (objeto direto), 4ª 「かぶっている」 (modifica diretamente 「人」)."
    }
  },
  {
    id: "od-027", type: "ordering",
    q: "{私|わたし}は {{blanks}} を もらいました。",
    pieces: ["{友|とも}だち", "から", "おいしい", "おかし"],
    star: 1,
    exp: {
      pt: "Eu ganhei doces gostosos do meu amigo.",
      full: "私は 友だちから おいしい おかしを もらいました。",
      parts: [
        ["私（わたし）は", "eu (quem recebe)"],
        ["友だち（ともだち）から", "de um amigo (から/に marca de quem se recebe)"],
        ["おいしい", "gostoso(a) (adjetivo-い)"],
        ["おかしを", "doces / guloseimas (objeto direto)"],
        ["もらいました", "recebi / ganhei"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私の（わたしの）= meu / minha" },
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友だち（ともだち）= amigo" }
      ],
      why: "Com o verbo 「もらう」 (receber), 「から」 marca a pessoa de quem recebemos, e 「おいしい」 só pode modificar 「おかし」 (nunca 「友だち」): 1ª 「友だち」, 2ª 「から」 (origem — posição do ★), 3ª 「おいしい」 (modifica 「おかし」), 4ª 「おかし」 (antes de 「を もらいました」)."
    }
  },
  {
    id: "od-028", type: "ordering",
    q: "わたしは きのう {友|とも}だちに {{blanks}} かりました。",
    pieces: ["{英語|えいご}", "の", "じしょ", "を"],
    star: 3,
    exp: {
      pt: "Ontem eu peguei um dicionário de inglês emprestado com meu amigo.",
      full: "わたしは きのう 友だちに 英語の じしょを かりました。",
      parts: [
        ["わたしは", "eu"],
        ["きのう", "ontem"],
        ["友だち（ともだち）に", "de um amigo (に indica de quem se pega emprestado)"],
        ["英語（えいご）の じしょを", "dicionário de inglês (objeto direto)"],
        ["かりました", "peguei emprestado (passado de かりる)"]
      ],
      kanji: [
        { k: "語", read: "ゴ (on)", mean: "idioma / língua", ex: "英語（えいご）= inglês" }
      ],
      why: "A partícula 「の」 liga dois substantivos na ordem 「[especificador] の [substantivo principal]」 (em japonês, \"dicionário de inglês\" é 「英語の じしょ」): 1ª 「英語」, 2ª 「の」, 3ª 「じしょ」, 4ª 「を」 (marca o objeto direto de 「かりました」 — posição do ★)."
    }
  },
  {
    id: "od-029", type: "ordering",
    q: "つぎの {{blanks}} あるいて {行|い}きます。",
    pieces: ["{駅|えき}", "で", "おりて", "それから"],
    star: 2,
    exp: {
      pt: "Desço na próxima estação e depois vou a pé.",
      full: "つぎの 駅で おりて それから あるいて 行きます。",
      parts: [
        ["つぎの 駅（えき）で", "na próxima estação (で marca o ponto onde se desce)"],
        ["おりて", "desço e… (forma-て de おりる, descer de veículo)"],
        ["それから", "e depois disso"],
        ["あるいて 行きます（いきます）", "vou a pé (forma-て de あるく + 行く)"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação", ex: "駅（えき）= estação" },
        { k: "行", read: "い(く) (kun) ／ コウ (on)", mean: "ir", ex: "歩いて行く（あるいていく）= ir a pé" }
      ],
      why: "Para ligar duas ações em sequência temporal, usamos a forma-て seguida de 「それから」: 1ª 「駅」 (substantivo após 「つぎの」), 2ª 「で」 (local da ação 「おりる」), 3ª 「おりて」 (forma-て — posição do ★), 4ª 「それから」 (conector \"depois disso\" antes de 「あるいて 行きます」)."
    }
  },
  {
    id: "od-030", type: "ordering",
    q: "つくえの {{blanks}} あります。",
    pieces: ["{上|うえ}", "に", "みかんが", "{三|みっ}つ"],
    star: 0,
    exp: {
      pt: "Há três tangerinas em cima da mesa.",
      full: "つくえの 上に みかんが 三つ あります。",
      parts: [
        ["つくえの 上（うえ）に", "em cima da mesa"],
        ["みかんが", "tangerinas (sujeito de あります)"],
        ["三つ（みっつ）", "três unidades (contador geral つ com sokuon っ)"],
        ["あります", "há / existem (para objetos)"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima", ex: "上（うえ）= em cima" },
        { k: "三", read: "みっ(つ) (kun) ／ サン (on)", mean: "três", ex: "三つ（みっつ）= três (coisas)" }
      ],
      why: "Na estrutura de existência com quantidade 「[lugar] に [coisa] が [quantidade] あります」, o contador vem depois de 「が」 (sem partícula após ele): 1ª 「上」 (liga-se a 「つくえの」 — posição do ★), 2ª 「に」 (localização), 3ª 「みかんが」 (sujeito), 4ª 「三つ」 (quantidade antes de 「あります」)."
    }
  },
  {
    id: "od-031", type: "ordering",
    q: "A「いらっしゃいませ。」\nB「この {{blanks}} ください。」",
    pieces: ["80{円|えん}", "の", "きってを", "5まい"],
    star: 1,
    exp: {
      pt: "A: \"Bem-vindo(a)!\" / B: \"Por favor, me dê 5 destes selos de 80 ienes.\"",
      full: "この 80円の きってを 5まい ください。",
      parts: [
        ["いらっしゃいませ", "seja bem-vindo(a) (saudação de lojas/correios)"],
        ["この", "este(s)"],
        ["80円（はちじゅうえん）の", "de 80 ienes"],
        ["きってを", "selo(s) postal(is) (objeto direto)"],
        ["5まい（ごまい）", "5 unidades (contador まい para objetos finos e planos)"],
        ["ください", "por favor, me dê"]
      ],
      kanji: [
        { k: "円", read: "エン (on)", mean: "iene / círculo", ex: "百円（ひゃくえん）= 100 ienes" }
      ],
      why: "Na compra de itens com contador, a quantidade vai depois de 「〜を」 e antes de 「ください」: 1ª 「80円」 (valor ligado a 「この」), 2ª 「の」 (liga o preço ao substantivo — posição do ★), 3ª 「きってを」 (objeto pedido), 4ª 「5まい」 (quantidade usando o contador 「まい」 para selos, papéis e camisas)."
    }
  },
  {
    id: "od-032", type: "ordering",
    q: "A「どうして きのう {学校|がっこう}を やすみましたか。」\nB「あたま {{blanks}} です。」",
    pieces: ["が", "とても", "いたかった", "から"],
    star: 3,
    exp: {
      pt: "A: \"Por que você faltou à escola ontem?\" / B: \"Porque minha cabeça estava doendo muito.\"",
      full: "あたまが とても いたかった からです。",
      parts: [
        ["どうして", "por quê?"],
        ["きのう 学校（がっこう）を やすみましたか", "faltou à escola ontem? (を marca o lugar/compromisso de que se ausenta)"],
        ["あたまが", "cabeça (sujeito)"],
        ["とても", "muito"],
        ["いたかった", "doía / estava doendo (passado simples de いたい)"],
        ["からです", "é porque… (usado para responder a どうして)"]
      ],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar / aprender", ex: "大学（だいがく）= universidade" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" }
      ],
      why: "Para responder a 「どうして」 (por quê?), termina-se com 「[forma simples] からです」: 1ª 「が」 (marca 「あたま」 como sujeito da dor), 2ª 「とても」 (advérbio que modifica o adjetivo), 3ª 「いたかった」 (passado simples do adjetivo-い 「いたい」), 4ª 「から」 (liga o motivo a 「です」 — posição do ★)."
    }
  },
  {
    id: "od-033", type: "ordering",
    q: "この {本|ほん}は {{blanks}}、とても おもしろいです。",
    pieces: ["すこし", "{長|なが}い", "です", "が"],
    star: 2,
    exp: {
      pt: "Este livro é um pouco longo, mas é muito interessante.",
      full: "この 本は すこし 長い ですが、とても おもしろいです。",
      parts: [
        ["この 本（ほん）は", "este livro (tópico)"],
        ["すこし", "um pouco"],
        ["長い（ながい）", "longo / comprido (adjetivo-い)"],
        ["ですが", "é…, mas… (conjunção が de contraste após forma educada)"],
        ["とても おもしろいです", "é muito interessante"]
      ],
      kanji: [
        { k: "本", read: "ホン (on) ／ もと (kun)", mean: "livro", ex: "日本（にほん）= Japão" },
        { k: "長", read: "なが(い) (kun) ／ チョウ (on)", mean: "longo / comprido", ex: "長い（ながい）= longo" }
      ],
      why: "A conjunção 「が」 (mas / porém) liga duas orações contrastantes e vem logo após 「です／ます」: 1ª 「すこし」 (advérbio que modifica 「長い」), 2ª 「長い」 (adjetivo-い), 3ª 「です」 (forma educada — posição do ★), 4ª 「が」 (antes da vírgula, introduzindo o contraste 「とても おもしろいです」)."
    }
  },
  {
    id: "od-034", type: "ordering",
    q: "A「テーブルの {上|うえ}に かばんが ありますね。{{blanks}} ですか。」\nB「あの {黒|くろ}いのです。」",
    pieces: ["やまださん", "の", "は", "どれ"],
    star: 0,
    exp: {
      pt: "A: \"Tem bolsas em cima da mesa, né? Qual é a do Sr. Yamada?\" / B: \"É aquela preta.\"",
      full: "やまださんのは どれ ですか。",
      parts: [
        ["テーブルの 上（うえ）に", "em cima da mesa"],
        ["かばんが ありますね", "há bolsas, né?"],
        ["やまださんの", "a do Sr. Yamada (の substitui o substantivo かばん já mencionado)"],
        ["は", "partícula de tópico"],
        ["どれ ですか", "qual é? (entre três ou mais coisas)"],
        ["あの 黒い（くろい）のです", "é aquela preta"]
      ],
      kanji: [
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima", ex: "上着（うわぎ）= casaco / paletó" },
        { k: "黒", read: "くろ(い) (kun) ／ コク (on)", mean: "preto", ex: "黒い（くろい）= preto" }
      ],
      why: "Em japonês, palavras interrogativas como 「どれ」 nunca levam 「は」; o tópico vem antes e a pergunta vem antes de 「ですか」. Além disso, 「やまださんの」 significa \"a (bolsa) do Sr. Yamada\": 1ª 「やまださん」 (posição do ★), 2ª 「の」 (pronome possessivo), 3ª 「は」 (tópico), 4ª 「どれ」 (qual)."
    }
  },
  {
    id: "od-035", type: "ordering",
    q: "{今朝|けさ}は いそがしかったですから、{{blanks}} {出|で}ました。",
    pieces: ["パン", "だけ", "{食|た}べて", "{家|いえ}を"],
    star: 1,
    exp: {
      pt: "Como esta manhã eu estava ocupado(a), comi apenas pão e saí de casa.",
      full: "今朝は いそがしかったですから、パンだけ 食べて 家を 出ました。",
      parts: [
        ["今朝（けさ）は", "esta manhã (leitura especial de 今+朝)"],
        ["いそがしかったですから", "porque estava ocupado(a)"],
        ["パンだけ", "apenas pão (だけ = só / somente)"],
        ["食べて（たべて）", "comi e… (forma-て de 食べる indicando sequência)"],
        ["家（いえ）を 出ました（でました）", "saí de casa (を marca o local de saída com 出る)"]
      ],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今朝（けさ）= esta manhã (leitura especial)" },
        { k: "朝", read: "あさ (kun) ／ チョウ (on)", mean: "manhã", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べる（たべる）= comer" },
        { k: "家", read: "いえ (kun) ／ カ (on)", mean: "casa", ex: "家（いえ）= casa" },
        { k: "出", read: "で(る)・だ(す) (kun) ／ シュツ (on)", mean: "sair / colocar para fora", ex: "出口（でぐち）= saída" }
      ],
      why: "A forma-て liga duas ações em ordem cronológica (primeiro comeu, depois saiu), e 「出る」 usa 「を」 para o lugar de onde se sai: 1ª 「パン」 (objeto de comer), 2ª 「だけ」 (\"apenas\" — posição do ★), 3ª 「食べて」 (conecta à ação seguinte), 4ª 「家を」 (liga-se diretamente a 「出ました」)."
    }
  },
  {
    id: "od-036", type: "ordering",
    q: "きのうの {{blanks}} ありませんでした。",
    pieces: ["かんじの", "テストは", "あまり", "むずかしく"],
    star: 3,
    exp: {
      pt: "A prova de kanji de ontem não foi muito difícil.",
      full: "きのうの かんじの テストは あまり むずかしく ありませんでした。",
      parts: [
        ["きのうの かんじの テストは", "a prova de kanji de ontem (tópico)"],
        ["あまり", "não muito (sempre usado com frase negativa)"],
        ["むずかしく ありませんでした", "não foi difícil (negativo passado de むずかしい)"]
      ],
      kanji: [],
      why: "O advérbio 「あまり」 exige uma forma negativa no final da frase, e para negar um adjetivo-い trocamos 「い」 por 「く ありませんでした」: 1ª 「かんじの」 (especifica o tipo de prova após 「きのうの」), 2ª 「テストは」 (tópico), 3ª 「あまり」 (modifica o adjetivo negado), 4ª 「むずかしく」 (forma negativa antes de 「ありませんでした」 — posição do ★)."
    }
  },
  {
    id: "od-037", type: "ordering",
    q: "わたしは {{blanks}} おんがくを {聞|き}きます。",
    pieces: ["{時間|じかん}", "が", "ある", "とき"],
    star: 2,
    exp: {
      pt: "Eu ouço música quando tenho tempo.",
      full: "わたしは 時間が ある とき おんがくを 聞きます。",
      parts: [
        ["わたしは", "eu (tópico)"],
        ["時間（じかん）が ある", "ter tempo (lit.: tempo existe)"],
        ["とき", "quando (após forma de dicionário do verbo)"],
        ["おんがくを 聞きます（ききます）", "ouço música"]
      ],
      kanji: [
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "tempo / hora", ex: "時間（じかん）= tempo / horas" },
        { k: "間", read: "あいだ (kun) ／ カン (on)", mean: "intervalo / entre", ex: "一時間（いちじかん）= uma hora" },
        { k: "聞", read: "き(く) (kun) ／ ブン (on)", mean: "ouvir / perguntar", ex: "聞く（きく）= ouvir" }
      ],
      why: "A oração temporal 「[forma simples] とき」 significa \"quando ...\": 1ª 「時間」 (tempo), 2ª 「が」 (sujeito de 「ある」), 3ª 「ある」 (verbo na forma de dicionário modificando 「とき」 — posição do ★), 4ª 「とき」 (conector temporal antes de 「おんがくを 聞きます」)."
    }
  },
  {
    id: "od-038", type: "ordering",
    q: "{私|わたし}は {{blanks}} ほしいです。",
    pieces: ["かるくて", "{小|ちい}さい", "カメラ", "が"],
    star: 0,
    exp: {
      pt: "Eu quero uma câmera leve e pequena.",
      full: "私は かるくて 小さい カメラが ほしいです。",
      parts: [
        ["私（わたし）は", "eu (tópico)"],
        ["かるくて", "leve e… (forma-て de かるい)"],
        ["小さい（ちいさい）", "pequeno(a) (adjetivo-い)"],
        ["カメラが", "câmera (が marca o objeto desejado com ほしい)"],
        ["ほしいです", "quero (desejo de possuir um objeto)"]
      ],
      kanji: [
        { k: "小", read: "ちい(さい) (kun) ／ ショウ (on)", mean: "pequeno", ex: "小さい（ちいさい）= pequeno" }
      ],
      why: "Para expressar o desejo de ter um objeto usa-se 「[substantivo] が ほしいです」. Antes do substantivo, ligamos os dois adjetivos-い com forma-て: 1ª 「かるくて」 (forma-て — posição do ★), 2ª 「小さい」 (modifica o substantivo), 3ª 「カメラ」 (substantivo), 4ª 「が」 (partícula pedida por 「ほしいです」)."
    }
  },
  {
    id: "od-039", type: "ordering",
    q: "ゆうびんきょくは {{blanks}} あります。",
    pieces: ["デパート", "の", "となり", "に"],
    star: 1,
    exp: {
      pt: "O correio fica ao lado da loja de departamentos.",
      full: "ゆうびんきょくは デパートの となりに あります。",
      parts: [
        ["ゆうびんきょくは", "o correio / agência postal (tópico)"],
        ["デパートの", "da loja de departamentos"],
        ["となり", "ao lado (posição espacial)"],
        ["に", "partícula de localização (com あります)"],
        ["あります", "fica / existe"]
      ],
      kanji: [],
      why: "Para indicar a localização de um lugar em relação a outro, usa-se 「[referência] の [posição] に あります」: 1ª 「デパート」 (ponto de referência), 2ª 「の」 (liga o ponto de referência à posição — posição do ★), 3ª 「となり」 (ao lado), 4ª 「に」 (localização antes de 「あります」)."
    }
  },
  {
    id: "od-040", type: "ordering",
    q: "A「{先週|せんしゅう}の {{blanks}} か。」\nB「とても たのしかったです。」",
    pieces: ["りょこう", "は", "どう", "でした"],
    star: 3,
    exp: {
      pt: "A: \"Como foi a viagem da semana passada?\" / B: \"Foi muito divertida.\"",
      full: "先週の りょこうは どう でしたか。",
      parts: [
        ["先週（せんしゅう）の", "da semana passada"],
        ["りょこうは", "a viagem (tópico)"],
        ["どう でしたか", "como foi? (passado de どうですか)"],
        ["とても たのしかったです", "foi muito divertido(a) (passado de たのしい)"]
      ],
      kanji: [
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "anterior / à frente", ex: "先生（せんせい）= professor(a)" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "毎週（まいしゅう）= toda semana" }
      ],
      why: "Para perguntar como foi algo no passado usa-se 「[substantivo] は どう でしたか」: 1ª 「りょこう」 (substantivo ligado a 「先週の」), 2ª 「は」 (partícula de tópico), 3ª 「どう」 (como), 4ª 「でした」 (passado educado antes de 「か」 — posição do ★)."
    }
  },
  {
    id: "od-041", type: "ordering",
    q: "この えは {{blanks}} かきました。",
    pieces: ["いもうと", "の", "えんぴつ", "で"],
    star: 2,
    exp: {
      pt: "Desenhei este desenho com o lápis da minha irmã mais nova.",
      full: "この えは いもうとの えんぴつで かきました。",
      parts: [
        ["この えは", "este desenho / quadro (tópico)"],
        ["いもうとの", "da minha irmã mais nova"],
        ["えんぴつ", "lápis"],
        ["で", "com (partícula de instrumento/meio)"],
        ["かきました", "desenhei (passado de かく)"]
      ],
      kanji: [],
      why: "A partícula 「で」 marca o instrumento usado para realizar a ação, e 「の」 indica posse na ordem 「[dono] の [objeto]」: 1ª 「いもうと」 (dona), 2ª 「の」 (posse), 3ª 「えんぴつ」 (instrumento — posição do ★), 4ª 「で」 (partícula de meio antes de 「かきました」)."
    }
  },
  {
    id: "od-042", type: "ordering",
    q: "{手|て}を {{blanks}} {食|た}べましょう。",
    pieces: ["あらって", "から", "ひるごはん", "を"],
    star: 0,
    exp: {
      pt: "Vamos almoçar depois de lavar as mãos.",
      full: "手を あらって から ひるごはんを 食べましょう。",
      parts: [
        ["手（て）を", "as mãos (objeto direto de あらう)"],
        ["あらって から", "depois de lavar (forma-て + から)"],
        ["ひるごはんを", "almoço (objeto direto)"],
        ["食べましょう（たべましょう）", "vamos comer (raiz ます + ましょう)"]
      ],
      kanji: [
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "手紙（てがみ）= carta" },
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べます（たべます）= comer" }
      ],
      why: "A estrutura 「[ação 1 forma-て] から [ação 2]」 significa \"depois de fazer a ação 1, fazer a ação 2\": 1ª 「あらって」 (verbo que completa 「手を」 — posição do ★), 2ª 「から」 (depois de), 3ª 「ひるごはん」 (almoço), 4ª 「を」 (objeto direto imediatamente antes de 「食べましょう」)."
    }
  },
  {
    id: "od-043", type: "ordering",
    q: "あの レストランは {{blanks}} おいしいです。",
    pieces: ["{魚|さかな}", "の", "りょうり", "が"],
    star: 1,
    exp: {
      pt: "Naquele restaurante, os pratos de peixe são deliciosos.",
      full: "あの レストランは 魚の りょうりが おいしいです。",
      parts: [
        ["あの レストランは", "naquele restaurante / quanto àquele restaurante (tópico)"],
        ["魚（さかな）の りょうり", "pratos / culinária de peixe"],
        ["が", "partícula que marca o sujeito específico da qualidade"],
        ["おいしいです", "é/são deliciosos"]
      ],
      kanji: [
        { k: "魚", read: "さかな (kun) ／ ギョ (on)", mean: "peixe", ex: "魚屋（さかなや）= peixaria" }
      ],
      why: "Na estrutura 「A は B が [adjetivo]」 (quanto a A, o B é ...), o atributo 「B」 vem marcado por 「が」. E \"pratos de peixe\" segue a ordem 「魚 の りょうり」: 1ª 「魚」, 2ª 「の」 (liga o ingrediente ao prato — posição do ★), 3ª 「りょうり」, 4ª 「が」 (antes de 「おいしいです」)."
    }
  },
  {
    id: "od-044", type: "ordering",
    q: "A「すみません、{{blanks}} ですか。」\nB「2,000{円|えん}です。」",
    pieces: ["あの", "かさ", "は", "いくら"],
    star: 3,
    exp: {
      pt: "A: \"Com licença, quanto custa aquele guarda-chuva?\" / B: \"Custa 2.000 ienes.\"",
      full: "すみません、あの かさは いくら ですか。",
      parts: [
        ["すみません", "com licença"],
        ["あの かさは", "aquele guarda-chuva (tópico)"],
        ["いくら ですか", "quanto custa?"],
        ["2,000円（にせんえん）です", "são 2.000 ienes"]
      ],
      kanji: [
        { k: "円", read: "エン (on)", mean: "iene", ex: "千円（せんえん）= 1.000 ienes" }
      ],
      why: "Para perguntar o preço de um item, usa-se 「[item] は いくら ですか」 (lembrando que 「いくら」 é interrogativo e nunca leva 「は」): 1ª 「あの」 (demonstrativo antes de substantivo), 2ª 「かさ」 (guarda-chuva), 3ª 「は」 (tópico), 4ª 「いくら」 (quanto custa, antes de 「ですか」 — posição do ★)."
    }
  },
  {
    id: "od-045", type: "ordering",
    q: "これは {{blanks}} ケーキです。",
    pieces: ["{私|わたし}の", "あね", "が", "つくった"],
    star: 2,
    exp: {
      pt: "Este é o bolo que a minha irmã mais velha fez.",
      full: "これは 私の あねが つくった ケーキです。",
      parts: [
        ["これは", "isto (tópico)"],
        ["私（わたし）の あね", "minha irmã mais velha (própria família)"],
        ["が", "partícula de sujeito dentro da oração que modifica o substantivo"],
        ["つくった", "fez (forma-た de つくる modificando ケーキ)"],
        ["ケーキです", "é um bolo"]
      ],
      kanji: [
        { k: "私", read: "わたし (kun) ／ シ (on)", mean: "eu", ex: "私の（わたしの）= meu / minha" }
      ],
      why: "Quando uma oração modifica um substantivo (「ケーキ」), o sujeito dessa oração usa 「が」 (nunca 「は」), e o verbo fica na forma simples logo antes do substantivo: 1ª 「私の」 (minha), 2ª 「あね」 (irmã mais velha), 3ª 「が」 (sujeito da oração relativa — posição do ★), 4ª 「つくった」 (modifica diretamente 「ケーキ」)."
    }
  }
);

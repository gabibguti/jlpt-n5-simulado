window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  {
    id: "tg-001",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の リーさんが「{私|わたし}の まち」の さくぶんを {書|か}きました。",
    passage: "{私|わたし}の まちは {海|うみ}の {近|ちか}く{{1}} あります。とても {小|ちい}さい まちです。{大|おお}きい デパートは ありません。{{2}} とても しずかで いい まちです。\n{夏|なつ}に たくさんの {人|ひと}が {海|うみ}へ {{3}} {来|き}ます。まちの {魚|さかな}は とても おいしいです。{去年|きょねん}の {夏|なつ}、{私|わたし}は {友|とも}だちと {国|くに}へ {{4}}。{駅|えき}の {近|ちか}くの {店|みせ}で {魚|さかな}を {食|た}べました。{来年|らいねん}の {夏|なつ}も、また みんなで {海|うみ}へ {{5}}。",
    questions: [
      {
        options: ["に", "で", "を", "と"],
        answer: 0,
        exp: {
          why: "Com o verbo de existência あります (haver / ficar localizado), o lugar onde algo existe ou fica é sempre marcado pela partícula に.",
          opts: [
            "に: marca o lugar de existência/localização com あります (fica perto do mar). ✔",
            "で: marca o local onde uma ação acontece, não o lugar de existência com あります.",
            "を: marca objeto direto ou espaço percorrido, não localização.",
            "と: significa 'com' ou 'e', não indica localização."
          ]
        }
      },
      {
        options: ["それから、", "だから、", "でも、", "そして、"],
        answer: 2,
        exp: {
          why: "A frase anterior diz algo negativo ('não há grandes lojas de departamento') e a seguinte diz algo positivo ('é uma cidade muito tranquila e boa'). Para ligar duas ideias opostas, usa-se でも (mas / porém).",
          opts: [
            "それから、: 'depois disso / além disso', indica sequência, não contraste.",
            "だから、: 'por isso / portanto', indica consequência lógica, não contraste.",
            "でも、: 'mas / porém', introduz o contraste entre não ter shopping e ser uma cidade ótima. ✔",
            "そして、: 'e então / além disso', apenas soma informações na mesma direção."
          ]
        }
      },
      {
        options: ["およぐに", "およぎに", "およいで", "およぎます"],
        answer: 1,
        exp: {
          why: "Para expressar o objetivo de um deslocamento (vir/ir para fazer algo), usa-se a raiz da forma ます do verbo + に + 来ます／行きます. De およぎます (nadar), tiramos ます e ficamos com およぎ + に → およぎに 来ます (vêm para nadar).",
          opts: [
            "およぐに: incorreto — não se usa a forma de dicionário antes de に de finalidade.",
            "およぎに: raiz de ます (およぎ) + に + 来ます = 'vêm para nadar'. ✔",
            "およいで: forma て ('nadando e vindo'), não expressa objetivo de vir à praia.",
            "およぎます: forma polida finita; não pode ficar diretamente antes de 来ます."
          ]
        }
      },
      {
        options: ["{帰|かえ}ります", "{帰|かえ}って います", "{帰|かえ}りません", "{帰|かえ}りました"],
        answer: 3,
        exp: {
          why: "A frase começa com 去年の 夏 (no verão do ano passado), indicando tempo passado concluído. Portanto, o verbo precisa estar no passado polido: 帰りました (voltei).",
          opts: [
            "帰ります（かえります）: presente/futuro ('volto / voltarei'), incompatível com 去年 (ano passado).",
            "帰って います（かえっています）: indica estado atual ('está de volta em casa'), não uma ação pontual do ano passado.",
            "帰りません（かえりません）: presente/futuro negativo ('não volto'), não combina com o contexto passado nem com a frase seguinte.",
            "帰りました（かえりました）: passado polido ('voltei'), combinando perfeitamente com 去年の 夏. ✔"
          ]
        }
      },
      {
        options: ["{行|い}きたいです", "{行|い}きました", "{行|い}って ください", "{行|い}きません"],
        answer: 0,
        exp: {
          why: "A frase fala do verão do ano que vem (来年の 夏も) e expressa um desejo do autor ('quero ir de novo ao mar com todos'). A forma raiz-ます + たいです expressa desejo (行きたいです = quero ir).",
          opts: [
            "行きたいです（いきたいです）: forma たい ('quero ir'), natural para um desejo sobre o próximo verão. ✔",
            "行きました（いきました）: passado ('fui'), impossível com 来年の 夏 (próximo verão).",
            "行って ください（いってください）: pedido ('por favor, vá'), não combina com みんなで no relato pessoal do autor.",
            "行きません（いきません）: negativo ('não vou'), contradiz o tom positivo e a palavra また (de novo)."
          ]
        }
      }
    ],
    exp: {
      pt: "A minha cidade fica perto do mar. É uma cidade muito pequena. Não há grandes lojas de departamento. Porém, é uma cidade muito tranquila e boa.\nNo verão, muitas pessoas vêm ao mar para nadar. O peixe da cidade é muito gostoso. No verão do ano passado, eu voltei ao meu país com amigos. Comemos peixe em um restaurante perto da estação. No verão do ano que vem também, quero ir ao mar com todos novamente.",
      vocab: [
        ["留学生（りゅうがくせい）", "estudante estrangeiro / intercambista"],
        ["さくぶん", "redação / composição"],
        ["海（うみ）", "mar"],
        ["近く（ちかく）", "perto / proximidades"],
        ["デパート", "loja de departamento"],
        ["しずか（な）", "tranquilo / silencioso"],
        ["およぎます", "nadar"],
        ["魚（さかな）", "peixe"],
        ["去年（きょねん）", "ano passado"],
        ["来年（らいねん）", "ano que vem"]
      ],
      kanji: [
        { k: "海", read: "うみ (kun) ／ カイ (on)", mean: "mar", ex: "海外（かいがい）= exterior" },
        { k: "近", read: "ちか-い (kun) ／ キン (on)", mean: "perto", ex: "近い（ちかい）= próximo" },
        { k: "夏", read: "なつ (kun) ／ カ (on)", mean: "verão", ex: "夏休み（なつやすみ）= férias de verão" },
        { k: "魚", read: "さかな (kun) ／ ギョ (on)", mean: "peixe", ex: "魚屋（さかなや）= peixaria" },
        { k: "帰", read: "かえ-る (kun) ／ キ (on)", mean: "voltar para casa", ex: "帰ります（かえります）= voltar" }
      ]
    }
  },
  {
    id: "tg-002",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の マリアさんが「{好|す}きな {飲|の}み{物|もの}」の さくぶんを {書|か}いて、クラスの みんなの {前|まえ}で {読|よ}みます。",
    passage: "{私|わたし}は {日本|にほん}の おちゃが とても {好|す}きです。{日本|にほん}へ {来|く}る {前|まえ}は、おちゃを {{1}} {飲|の}みませんでした。いつも コーヒーを {飲|の}んで いました。\n{日本|にほん}へ {来|き}て、{友|とも}だち{{2}} おちゃを もらいました。あまく なかったですが、とても おいしかったです。{駅|えき}の {近|ちか}くに {小|ちい}さい おちゃの {店|みせ}が あります。{{3}} {店|みせ}の おちゃは とても おいしいです。おちゃは {体|からだ}に いいです。{{4}} {国|くに}の {家族|かぞく}にも おくりたいです。{今|いま}は ごはんの {後|あと}で {{5}} あたたかい おちゃを {飲|の}みます。",
    questions: [
      {
        options: ["いつも", "あまり", "とても", "もう"],
        answer: 1,
        exp: {
          why: "O advérbio あまり (não muito / quase não) é usado sempre acompanhado de verbo ou adjetivo na forma negativa (飲みませんでした).",
          opts: [
            "いつも: 'sempre'; usa-se em frases afirmativas, não com negativo para dizer 'não bebia muito'.",
            "あまり: combina com 飲みませんでした → 'não bebia muito chá'. ✔",
            "とても: 'muito'; em japonês padrão de N5 usa-se com formas afirmativas, não com verbo negativo.",
            "もう: 'já' (ou 'não mais' com negativo no presente); não combina com 'antes de vir ao Japão'."
          ]
        }
      },
      {
        options: ["を", "で", "へ", "に"],
        answer: 3,
        exp: {
          why: "Com o verbo もらいます (receber), a pessoa de quem se recebe algo é marcada pela partícula に (ou から). Aqui, 友だちに もらいました = recebi de um amigo.",
          opts: [
            "を: marca o objeto recebido (おちゃを), não a pessoa de quem se recebe.",
            "で: marca local de ação ou meio, não a origem de もらいます.",
            "へ: marca direção de deslocamento ('para'), nunca a pessoa que dá.",
            "に: marca de quem se recebeu o chá com もらいました. ✔"
          ]
        }
      },
      {
        options: ["この", "あの", "その", "どの"],
        answer: 2,
        exp: {
          why: "Quando retomamos algo que acabou de ser mencionado no texto ('há uma pequena loja de chá perto da estação' → 'o chá dessa loja'), o japonês usa sempre os demonstrativos da série そ (その).",
          opts: [
            "この: 'esta', usado para algo perto do falante ou que o próprio falante aponta no momento.",
            "あの: 'aquela', usado para algo conhecido igualmente por quem fala e quem ouve, ou distante fisicamente.",
            "その: 'essa', retoma exatamente a loja citada na frase anterior. ✔",
            "どの: 'qual', pronome interrogativo, incompatível com frase afirmativa."
          ]
        }
      },
      {
        options: ["だから、", "でも、", "それから、", "そして、"],
        answer: 0,
        exp: {
          why: "'O chá faz bem para o corpo' é o motivo pelo qual Maria quer enviá-lo à família. A conjunção de causa e consequência é だから (por isso / portanto).",
          opts: [
            "だから、: 'por isso / portanto', liga o motivo (faz bem ao corpo) ao desejo de enviar à família. ✔",
            "でも、: 'mas', indicaria oposição, o que não faz sentido aqui.",
            "それから、: 'depois disso', indica sequência temporal, não motivo.",
            "そして、: 'e / além disso', apenas adiciona fatos sem marcar relação de causa."
          ]
        }
      },
      {
        options: ["あまり", "いつも", "まだ", "ちょっと"],
        answer: 1,
        exp: {
          why: "A frase é afirmativa e descreve um hábito atual ('Agora, depois das refeições, eu sempre tomo chá quente'). いつも (sempre) encaixa perfeitamente.",
          opts: [
            "あまり: exige forma negativa (飲みません), incompatível com 飲みます.",
            "いつも: 'sempre', descreve um hábito diário com o verbo afirmativo 飲みます. ✔",
            "まだ: 'ainda', indica continuidade de um estado, não um hábito após as refeições.",
            "ちょっと: 'um pouco', não expressa frequência habitual."
          ]
        }
      }
    ],
    exp: {
      pt: "Eu gosto muito de chá japonês. Antes de vir para o Japão, eu não bebia muito chá. Sempre bebia café.\nDepois que vim para o Japão, ganhei chá de um amigo. Não era doce, mas era muito gostoso. Perto da estação há uma pequena loja de chá. O chá dessa loja é muito gostoso. Chá faz bem para o corpo. Por isso, quero enviar também para a minha família no meu país. Agora, depois das refeições, eu sempre bebo chá quente.",
      vocab: [
        ["飲み物（のみもの）", "bebida"],
        ["おちゃ", "chá (verde japonês)"],
        ["もらいます", "receber / ganhar"],
        ["あまい", "doce"],
        ["体（からだ）", "corpo"],
        ["おくります", "enviar / mandar"],
        ["あたたかい", "quente / morno"]
      ],
      kanji: [
        { k: "飲", read: "の-む (kun) ／ イン (on)", mean: "beber", ex: "飲み物（のみもの）= bebida" },
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes / frente", ex: "名前（なまえ）= nome" },
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友だち（ともだち）= amigo" },
        { k: "体", read: "からだ (kun) ／ タイ (on)", mean: "corpo", ex: "体に いい = bom para a saúde" },
        { k: "後", read: "あと・うし-ろ (kun) ／ ゴ (on)", mean: "depois / atrás", ex: "午後（ごご）= tarde (PM)" }
      ]
    }
  },
  {
    id: "tg-003",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の キムさんが「よく {行|い}く ところ」に ついて さくぶんを {書|か}きました。",
    passage: "{私|わたし}の {家|いえ}の {近|ちか}くに {大|おお}きい としょかんが あります。{家|いえ}から じてんしゃ{{1}} 10{分|ぷん}ぐらい かかります。\nとしょかんは とても あかるくて しずかです。{私|わたし}は {土曜日|どようび}に いつも {{2}}で {日本語|にほんご}を べんきょうします。としょかんの {中|なか}では {大|おお}きい こえで {{3}}。べんきょうの {後|あと}で、{本|ほん}を 2さつ かります。{{4}} {家|いえ}へ {帰|かえ}ります。{昨日|きのう} {新|あたら}しい {日本|にほん}の りょこうの {本|ほん}を かりました。とても おもしろいですから、{今|いま} {少|すこ}しずつ {{5}}。",
    questions: [
      {
        options: ["に", "を", "で", "と"],
        answer: 2,
        exp: {
          why: "Para indicar o meio de transporte usado para se deslocar (de bicicleta, de trem, de ônibus), usa-se a partícula で: じてんしゃで (de bicicleta).",
          opts: [
            "に: indica ponto no tempo, destino ou existência, não meio de transporte.",
            "を: marca objeto direto, não meio de transporte.",
            "で: indica o meio de transporte ('de bicicleta leva uns 10 minutos'). ✔",
            "と: indica companhia ('com'), não o veículo usado."
          ]
        }
      },
      {
        options: ["そこ", "ここ", "あそこ", "どこ"],
        answer: 0,
        exp: {
          why: "Para se referir a um lugar que acabou de ser mencionado no texto (a biblioteca), usa-se そこ ('lá / nesse lugar').",
          opts: [
            "そこ: 'lá / nesse lugar', retoma としょかん citado na frase anterior. ✔",
            "ここ: 'aqui', usado apenas para o lugar onde o falante está agora.",
            "あそこ: 'lá longe', usado para lugar visível à distância ou compartilhado na memória.",
            "どこ: 'onde', palavra interrogativa, incompatível com frase afirmativa."
          ]
        }
      },
      {
        options: ["{話|はな}しても いいです", "{話|はな}したいです", "{話|はな}しましょう", "{話|はな}しては いけません"],
        answer: 3,
        exp: {
          why: "Dentro de uma biblioteca há uma regra de silêncio: não se deve falar em voz alta. A estrutura forma て + は いけません expressa proibição ('não pode / não deve falar').",
          opts: [
            "話しても いいです: permissão ('pode falar em voz alta'), contradiz a regra da biblioteca.",
            "話したいです: desejo ('quero falar em voz alta'), não faz sentido no contexto.",
            "話しましょう: convite ('vamos falar em voz alta'), inadequado para uma biblioteca.",
            "話しては いけません: proibição ('não se pode falar em voz alta'). ✔"
          ]
        }
      },
      {
        options: ["でも、", "それから、", "だから、", "では、"],
        answer: 1,
        exp: {
          why: "Primeiro Kim pega dois livros emprestados e, em seguida, volta para casa. Para indicar uma ação que acontece depois da outra, usa-se それから (depois disso / em seguida).",
          opts: [
            "でも、: 'mas', expressa oposição, o que não ocorre entre pegar livros e voltar para casa.",
            "それから、: 'depois disso / em seguida', conecta duas ações em ordem cronológica. ✔",
            "だから、: 'por isso', expressaria relação de causa e consequência.",
            "では、: 'então / pois bem', usado na fala para mudar de assunto ou encerrar."
          ]
        }
      },
      {
        options: ["{読|よ}みました", "{読|よ}みましょう", "{読|よ}んで います", "{読|よ}みません"],
        answer: 2,
        exp: {
          why: "A palavra 今 (agora / atualmente) junto com 少しずつ (pouco a pouco) indica uma ação em andamento no presente, expressa pela forma 〜て います (estou lendo).",
          opts: [
            "読みました（よみました）: passado concluído ('já li'), contradiz 今 少しずつ.",
            "読みましょう（よみましょう）: convite ('vamos ler'), inadequado em um relato pessoal.",
            "読んで います（よんでいます）: ação em andamento no presente ('estou lendo pouco a pouco agora'). ✔",
            "読みません（よみません）: negativo ('não leio'), contradiz 'porque é muito interessante'."
          ]
        }
      }
    ],
    exp: {
      pt: "Perto da minha casa há uma biblioteca grande. De casa até lá leva cerca de 10 minutos de bicicleta.\nA biblioteca é muito clara e silenciosa. Aos sábados eu sempre estudo japonês lá. Dentro da biblioteca não se pode falar em voz alta. Depois de estudar, pego dois livros emprestados. Em seguida, volto para casa. Ontem peguei emprestado um livro novo sobre viagens no Japão. Como é muito interessante, agora estou lendo pouco a pouco.",
      vocab: [
        ["としょかん", "biblioteca"],
        ["じてんしゃ", "bicicleta"],
        ["かかります", "levar (tempo) / custar"],
        ["あかるい", "claro / iluminado"],
        ["こえ", "voz"],
        ["〜さつ", "contador para livros e cadernos"],
        ["かります", "pegar emprestado"],
        ["りょこう", "viagem"],
        ["少しずつ（すこしずつ）", "pouco a pouco"]
      ],
      kanji: [
        { k: "家", read: "いえ・うち (kun) ／ カ (on)", mean: "casa", ex: "家族（かぞく）= família" },
        { k: "分", read: "わ-かる (kun) ／ フン・プン (on)", mean: "minuto / entender", ex: "10分（じゅっぷん）= 10 minutos" },
        { k: "話", read: "はな-す (kun) ／ ワ (on)", mean: "falar / conversa", ex: "電話（でんわ）= telefone" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro / origem", ex: "本屋（ほんや）= livraria" },
        { k: "少", read: "すこ-し・すく-ない (kun) ／ ショウ (on)", mean: "pouco", ex: "少し（すこし）= um pouco" }
      ]
    }
  },
  {
    id: "tg-004",
    type: "text_grammar",
    intro: "{田中|たなか}さんが「{私|わたし}の {犬|いぬ}」の さくぶんを {書|か}きました。",
    passage: "{私|わたし}の {家|いえ}に シロと いう {白|しろ}い {犬|いぬ}が います。{毎朝|まいあさ}、{私|わたし}は シロ{{1}} こうえんを さんぽします。シロは {体|からだ}が {小|ちい}さいです。{{2}} とても はやく {走|はし}ります。\nシロは {外|そと}で あそぶのが {好|す}きです。いろいろな あそびの {中|なか}で、ボールを とるのが {{3}} {好|す}きです。{雨|あめ}が {降|ふ}る ときは、こうえんへ {{4}}。{家|いえ}の {中|なか}で ずっと ねて います。{昨日|きのう}は いい てんきでしたから、1{時間|じかん}ぐらい こうえんを {{5}}。",
    questions: [
      {
        options: ["を", "に", "で", "と"],
        answer: 3,
        exp: {
          why: "Para indicar a companhia com quem fazemos uma ação ('passeio no parque com o Shiro'), usa-se a partícula と.",
          opts: [
            "を: já está marcando o espaço percorrido (こうえんを), não a companhia.",
            "に: marca destino ou tempo, não quem acompanha a ação.",
            "で: marca local ou meio, não companhia.",
            "と: significa 'com', indicando que Tanaka passeia junto com Shiro. ✔"
          ]
        }
      },
      {
        options: ["だから、", "でも、", "それから、", "そして、"],
        answer: 1,
        exp: {
          why: "Ser pequeno (小さいです) e correr muito rápido (とても はやく 走ります) criam um contraste inesperado. Por isso, usa-se でも (mas / porém).",
          opts: [
            "だから、: 'por isso', não faz sentido dizer que corre rápido 'por ser pequeno'.",
            "でも、: 'mas / porém', expressa contraste entre o tamanho pequeno e a velocidade. ✔",
            "それから、: 'depois disso', indica sequência de eventos, não contraste.",
            "そして、: 'e', não destaca o contraste esperado pelo contexto."
          ]
        }
      },
      {
        options: ["いちばん", "もっと", "あまり", "もう"],
        answer: 0,
        exp: {
          why: "A expressão 〜の 中で (dentre / entre todos os...) sempre pede o superlativo いちばん (o que mais / o número um).",
          opts: [
            "いちばん: 'o que mais', forma o par clássico 〜の 中で いちばん 好きです. ✔",
            "もっと: 'mais' (comparativo de grau), não forma o superlativo com 〜の 中で.",
            "あまり: exige forma negativa (好きでは ありません).",
            "もう: 'já', não expressa grau de preferência."
          ]
        }
      },
      {
        options: ["{行|い}きます", "{行|い}きました", "{行|い}きません", "{行|い}きましょう"],
        answer: 2,
        exp: {
          why: "A frase seguinte explica que, quando chove, Shiro fica dormindo o tempo todo dentro de casa. Portanto, quando chove eles NÃO vão ao parque (行きません, hábito negativo).",
          opts: [
            "行きます（いきます）: afirmativo ('vamos'), contradiz 'fica dormindo dentro de casa o tempo todo'.",
            "行きました（いきました）: passado afirmativo ('fomos'), contradiz tanto o hábito quanto a frase seguinte.",
            "行きません（いきません）: presente negativo ('não vamos'), coerente com ficar em casa em dias de chuva. ✔",
            "行きましょう（いきましょう）: convite ('vamos ir'), incompatível com a descrição de rotina."
          ]
        }
      },
      {
        options: ["{歩|ある}きます", "{歩|ある}きたいです", "{歩|ある}きましょう", "{歩|ある}きました"],
        answer: 3,
        exp: {
          why: "A frase começa com 昨日は (ontem), referindo-se a um evento já concluído no passado. Logo, o verbo precisa ficar no passado polido: 歩きました (caminhamos).",
          opts: [
            "歩きます（あるきます）: presente/futuro ('caminho'), não combina com 昨日 (ontem).",
            "歩きたいです（あるきたいです）: desejo no presente ('quero caminhar'), incompatível com 昨日.",
            "歩きましょう（あるきましょう）: convite ('vamos caminhar'), incompatível com 昨日.",
            "歩きました（あるきました）: passado polido ('caminhamos'), combinando com 昨日は いい てんきでしたから. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "Na minha casa há um cachorro branco chamado Shiro. Todas as manhãs, eu passeio no parque com o Shiro. O Shiro tem o corpo pequeno. Porém, ele corre muito rápido.\nO Shiro gosta de brincar do lado de fora. Dentre várias brincadeiras, a que ele mais gosta é pegar bola. Quando chove, não vamos ao parque. Ele fica dormindo o tempo todo dentro de casa. Como ontem o tempo estava bom, caminhamos pelo parque por cerca de uma hora.",
      vocab: [
        ["〜と いう", "chamado ~"],
        ["犬（いぬ）", "cachorro"],
        ["こうえん", "parque"],
        ["さんぽします", "passear / caminhar"],
        ["はやい", "rápido"],
        ["走ります（はしります）", "correr"],
        ["あそび", "brincadeira"],
        ["降ります（ふります）", "cair (chuva/neve)"],
        ["ずっと", "o tempo todo / continuamente"]
      ],
      kanji: [
        { k: "犬", read: "いぬ (kun) ／ ケン (on)", mean: "cachorro", ex: "子犬（こいぬ）= filhote de cachorro" },
        { k: "白", read: "しろ・しろ-い (kun) ／ ハク (on)", mean: "branco", ex: "白い（しろい）= branco" },
        { k: "走", read: "はし-る (kun) ／ ソウ (on)", mean: "correr", ex: "走ります（はしります）= correr" },
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "大雨（おおあめ）= chuva forte" },
        { k: "歩", read: "ある-く (kun) ／ ホ (on)", mean: "andar / caminhar", ex: "散歩（さんぽ）= passeio" }
      ]
    }
  },
  {
    id: "tg-005",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の アナさんが「{日本語|にほんご}の べんきょう」に ついて {書|か}きました。",
    passage: "{私|わたし}は 6か{月|げつ} {前|まえ}に {日本語|にほんご}の べんきょうを はじめました。ひらがなと カタカナは もう おぼえました。でも、かんじは {{1}} よく わかりません。\n{毎晩|まいばん}、おんがくを {{2}} かんじを れんしゅうします。{先週|せんしゅう}、{日本|にほん}の {友|とも}だちと {日本語|にほんご}{{3}} たくさん {話|はな}しました。とても たのしかったです。{来月|らいげつ}、{日本語|にほんご}の テストが あります。{{4}} {毎日|まいにち} たくさん べんきょうして います。{日本語|にほんご}が もっと じょうずに なって、{日本|にほん}の {本|ほん}を たくさん {{5}}。",
    questions: [
      {
        options: ["まだ", "もう", "いつも", "よく"],
        answer: 0,
        exp: {
          why: "O contraste clássico em japonês é もう 〜ました (já fiz) vs. まだ 〜ません (ainda não). Como a frase termina em わかりません (não entendo), o advérbio correto é まだ (ainda).",
          opts: [
            "まだ: 'ainda', forma o par まだ わかりません ('ainda não entendo bem'). ✔",
            "もう: com negativo significa 'não mais', o que não faz sentido para quem está aprendendo.",
            "いつも: 'sempre', não combina com o contraste 'já decorei hiragana, mas kanji...'.",
            "よく: já aparece logo depois (よく わかりません), causando repetição sem sentido."
          ]
        }
      },
      {
        options: ["{聞|き}くながら", "{聞|き}きながら", "{聞|き}いてながら", "{聞|き}いたながら"],
        answer: 1,
        exp: {
          why: "A estrutura 〜ながら (enquanto faz uma ação, faz outra) liga-se sempre à raiz da forma ます do verbo. De 聞きます (ouvir), retiramos ます e juntamos ながら → 聞きながら.",
          opts: [
            "聞くながら: incorreto — nunca se usa a forma de dicionário antes de ながら.",
            "聞きながら（ききながら）: raiz de ます (聞き) + ながら = 'enquanto ouço música'. ✔",
            "聞いてながら: incorreto — não se usa a forma て antes de ながら.",
            "聞いたながら: incorreto — não se usa a forma た antes de ながら."
          ]
        }
      },
      {
        options: ["へ", "に", "で", "が"],
        answer: 2,
        exp: {
          why: "Para indicar o idioma usado como meio de comunicação ('falar em japonês'), usa-se a partícula で: 日本語で 話しました.",
          opts: [
            "へ: indica direção de movimento ('para'), incompatível com 話しました.",
            "に: marca tempo, destino ou interlocutor, não o idioma usado.",
            "で: indica o meio/ferramenta — aqui, o idioma usado na conversa ('em japonês'). ✔",
            "が: marca sujeito, incompatível aqui."
          ]
        }
      },
      {
        options: ["でも、", "それから、", "また、", "だから、"],
        answer: 3,
        exp: {
          why: "Ter uma prova no mês que vem é o motivo pelo qual Ana está estudando muito todos os dias. Usa-se だから (por isso / portanto).",
          opts: [
            "でも、: 'mas', expressaria contraste, o que contradiz estudar por causa da prova.",
            "それから、: 'depois disso', indica sequência temporal, não causa.",
            "また、: 'além disso / novamente', não expressa relação de causa e consequência.",
            "だから、: 'por isso / portanto', conecta a prova do mês que vem ao esforço diário. ✔"
          ]
        }
      },
      {
        options: ["{読|よ}みました", "{読|よ}みたいです", "{読|よ}んで います", "{読|よ}まないで ください"],
        answer: 1,
        exp: {
          why: "A frase expressa um objetivo/desejo futuro ('ficar melhor em japonês e querer ler muitos livros japoneses'). Usa-se a forma たいです: 読みたいです.",
          opts: [
            "読みました（よみました）: passado ('li'), incompatível com o desejo futuro 'ficar melhor e...'.",
            "読みたいです（よみたいです）: forma たい ('quero ler'), expressando o objetivo da estudante. ✔",
            "読んで います（よんでいます）: ação atual ('estou lendo'), incompatível com もっと じょうずに なって.",
            "読まないで ください: pedido negativo ('por favor, não leia'), sem sentido no contexto."
          ]
        }
      }
    ],
    exp: {
      pt: "Eu comecei a estudar japonês há 6 meses. Já decorei o hiragana e o katakana. Porém, ainda não entendo bem os kanji.\nTodas as noites, pratico kanji enquanto ouço música. Na semana passada, conversei bastante em japonês com um amigo japonês. Foi muito divertido. No mês que vem, há uma prova de japonês. Por isso, estou estudando muito todos os dias. Quero melhorar ainda mais no japonês e ler muitos livros japoneses.",
      vocab: [
        ["〜か月（〜かげつ）", "contador de meses de duração"],
        ["はじめます", "começar"],
        ["おぼえます", "decorar / memorizar"],
        ["毎晩（まいばん）", "todas as noites"],
        ["おんがく", "música"],
        ["れんしゅうします", "praticar / treinar"],
        ["テスト", "prova / teste"],
        ["じょうず（な）", "habilidoso / bom em algo"]
      ],
      kanji: [
        { k: "月", read: "つき (kun) ／ ゲツ・ガツ (on)", mean: "mês / lua", ex: "来月（らいげつ）= mês que vem" },
        { k: "語", read: "かた-る (kun) ／ ゴ (on)", mean: "língua / idioma", ex: "日本語（にほんご）= língua japonesa" },
        { k: "晩", read: "バン (on)", mean: "noite", ex: "毎晩（まいばん）= todas as noites" },
        { k: "聞", read: "き-く (kun) ／ ブン (on)", mean: "ouvir / perguntar", ex: "新聞（しんぶん）= jornal" },
        { k: "読", read: "よ-む (kun) ／ ドク (on)", mean: "ler", ex: "読みます（よみます）= ler" }
      ]
    }
  },
  {
    id: "tg-006",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の トムさんが「{私|わたし}の {日曜日|にちようび}」の さくぶんを {書|か}きました。",
    passage: "{私|わたし}は {月曜日|げつようび}{{1}} {土曜日|どようび}まで {学校|がっこう}が あります。{日曜日|にちようび}は {休|やす}みです。{日曜日|にちようび}の {朝|あさ}は 9{時|じ}ごろ おきます。{朝|あさ}ごはんの {後|あと}で、へやを そうじしたり、ふくを {{2}} します。\n{午後|ごご}は スーパーへ やさいや {肉|にく}を {{3}} {行|い}きます。{夜|よる}は いつも {一人|ひとり}で ばんごはんを {食|た}べます。でも、{{4}} {友|とも}だちが {家|いえ}へ {来|き}て、いっしょに {食|た}べます。{私|わたし}は {日曜日|にちようび}が とても {{5}}。",
    questions: [
      {
        options: ["まで", "に", "から", "で"],
        answer: 2,
        exp: {
          why: "A estrutura A から B まで significa 'de A até B'. Como logo depois temos 土曜日まで (até sábado), a partícula que marca o início do período é から (de segunda-feira).",
          opts: [
            "まで: significa 'até'; não faz sentido repetir まで dois substantivos seguidos (月曜日まで 土曜日まで).",
            "に: marca um único ponto no tempo, não o início de um intervalo com まで.",
            "から: significa 'de / a partir de', formando o par 月曜日から 土曜日まで (de segunda a sábado). ✔",
            "で: marca local de ação ou meio, não o início de um período."
          ]
        }
      },
      {
        options: ["{洗|あら}って", "{洗|あら}い", "{洗|あら}った", "{洗|あら}ったり"],
        answer: 3,
        exp: {
          why: "A estrutura 〜たり 〜たり します lista exemplos de ações ('faço coisas como limpar o quarto e lavar roupa'). Como a primeira ação está em そうじしたり, a segunda também deve terminar em たり: 洗ったり します.",
          opts: [
            "洗って（あらって）: forma て, não fecha o par iniciado por そうじしたり.",
            "洗い（あらい）: raiz de ます, não se usa antes de します nessa construção.",
            "洗った（あらった）: forma た simples, falta o り para completar 〜たり 〜たり します.",
            "洗ったり（あらったり）: forma たり de 洗う (lavar), completando そうじしたり、洗ったり します. ✔"
          ]
        }
      },
      {
        options: ["{買|か}いに", "{買|か}うに", "{買|か}って", "{買|か}います"],
        answer: 0,
        exp: {
          why: "Para expressar a finalidade de ir a algum lugar ('ir ao supermercado para comprar'), usa-se a raiz de ます + に + 行きます. De 買います, tiramos ます → 買いに 行きます.",
          opts: [
            "買いに（かいに）: raiz de ます (買い) + に + 行きます = 'vou para comprar'. ✔",
            "買うに: incorreto — não se usa a forma de dicionário antes de に de finalidade.",
            "買って: forma て ('compro e vou'), inverte a ordem lógica das ações.",
            "買います: forma finita polida, não pode preceder diretamente 行きます."
          ]
        }
      },
      {
        options: ["いつも", "ときどき", "あまり", "もう"],
        answer: 1,
        exp: {
          why: "A frase anterior diz que ele normalmente janta sozinho ('いつも 一人で'), seguida de でも (mas). Logo, precisa de um advérbio de frequência menor em frase afirmativa: ときどき (às vezes).",
          opts: [
            "いつも: 'sempre', contradiz o でも e a frase anterior ('sempre janto sozinho').",
            "ときどき: 'às vezes', contrasta perfeitamente com いつも 一人で ('mas às vezes amigos vêm'). ✔",
            "あまり: exige forma negativa, incompatível com 来て、食べます.",
            "もう: 'já', não expressa frequência habitual."
          ]
        }
      },
      {
        options: ["{好|す}きです", "{好|す}きなです", "{好|す}くです", "{好|す}きのです"],
        answer: 0,
        exp: {
          why: "好き (gostar) é um adjetivo-な. Quando está no final da frase como predicado polido, liga-se diretamente a です, SEM な: 好きです.",
          opts: [
            "好きです（すきです）: forma polida correta do adjetivo-な no fim da frase. ✔",
            "好きなです: incorreto — な só aparece antes de um substantivo (ex.: 好きな 日), nunca antes de です.",
            "好くです: incorreto — 好き não é um adjetivo-い e não flexiona com く.",
            "好きのです: incorreto — の não se intercala entre um adjetivo-な e です."
          ]
        }
      }
    ],
    exp: {
      pt: "Eu tenho aula de segunda a sábado. Domingo é folga. Na manhã de domingo acordo por volta das 9 horas. Depois do café da manhã, faço coisas como limpar o quarto e lavar roupas.\nÀ tarde, vou ao supermercado para comprar legumes e carne. À noite, sempre janto sozinho. Porém, às vezes amigos vêm à minha casa e jantamos juntos. Eu gosto muito de domingo.",
      vocab: [
        ["休み（やすみ）", "folga / feriado / descanso"],
        ["そうじします", "limpar / faxinar"],
        ["ふく", "roupas"],
        ["洗います（あらいます）", "lavar"],
        ["スーパー", "supermercado"],
        ["やさい", "legumes / verduras"],
        ["肉（にく）", "carne"],
        ["一人（ひとり）", "uma pessoa / sozinho"],
        ["ばんごはん", "jantar"],
        ["ときどき", "às vezes"]
      ],
      kanji: [
        { k: "休", read: "やす-む (kun) ／ キュウ (on)", mean: "descansar / folga", ex: "休み（やすみ）= folga" },
        { k: "朝", read: "あさ (kun) ／ チョウ (on)", mean: "manhã", ex: "毎朝（まいあさ）= todas as manhãs" },
        { k: "洗", read: "あら-う (kun) ／ セン (on)", mean: "lavar", ex: "洗います（あらいます）= lavar" },
        { k: "肉", read: "ニク (on)", mean: "carne", ex: "牛肉（ぎゅうにく）= carne bovina" },
        { k: "好", read: "す-き・この-む (kun) ／ コウ (on)", mean: "gostar", ex: "大好き（だいすき）= adorar" }
      ]
    }
  },
  {
    id: "tg-007",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の リンさんが「{京都|きょうと}の りょこう」の さくぶんを {書|か}きました。",
    passage: "{先月|せんげつ}、{私|わたし}は {友|とも}だちと しんかんせん{{1}} {京都|きょうと}へ {行|い}きました。{東京|とうきょう}から 2{時間|じかん}ぐらい かかりました。{京都|きょうと}で {古|ふる}い おてらを {見|み}ました。おてらは とても {{2}} きれいでした。そこで しゃしんを たくさん {{3}}。\n{昼|ひる}に おいしい うどんを {食|た}べました。{{4}} {駅|えき}で {京都|きょうと}の おかしを {買|か}いました。その おかしは {東京|とうきょう}の {友|とも}だちに {{5}}。",
    questions: [
      {
        options: ["に", "で", "を", "から"],
        answer: 1,
        exp: {
          why: "Para indicar o meio de transporte utilizado ('de trem-bala'), usa-se a partícula で: しんかんせんで 行きました.",
          opts: [
            "に: marca tempo, destino ou existência, não o meio de transporte.",
            "で: indica o meio de transporte usado na viagem ('fui a Kyoto de shinkansen'). ✔",
            "を: marca objeto direto, não meio de transporte.",
            "から: significa 'de (origem)', usado com lugares ou horários (東京から), não com veículos."
          ]
        }
      },
      {
        options: ["しずかで", "しずかに", "しずかな", "しずかくて"],
        answer: 0,
        exp: {
          why: "Para ligar dois adjetivos quando o primeiro é um adjetivo-な (しずか, silencioso), troca-se な por で: しずかで きれいでした (era silencioso e bonito).",
          opts: [
            "しずかで: forma conectiva correta de adjetivo-な ('tranquilo e bonito'). ✔",
            "しずかに: forma adverbial usada antes de verbos (ex.: しずかに 話す), não para ligar adjetivos.",
            "しずかな: usado diretamente antes de substantivos (ex.: しずかな まち), não antes de outro adjetivo.",
            "しずかくて: erro comum — くて é só para adjetivos-い; しずか é adjetivo-な."
          ]
        }
      },
      {
        options: ["とります", "とって います", "とりたいです", "とりました"],
        answer: 3,
        exp: {
          why: "Todo o relato é sobre a viagem do mês passado (先月 ... 行きました, 見ました, きれいでした). A ação de tirar fotos naquele templo também aconteceu no passado: とりました (tirei).",
          opts: [
            "とります: presente/futuro ('tiro'), quebra a narrativa no passado.",
            "とって います: presente contínuo ('estou tirando'), incompatível com o relato do mês passado.",
            "とりたいです: desejo atual ('quero tirar'), incompatível com そこで no relato passado.",
            "とりました: passado polido ('tirei muitas fotos lá'). ✔"
          ]
        }
      },
      {
        options: ["でも、", "だから、", "それから、", "ですから、"],
        answer: 2,
        exp: {
          why: "Primeiro comeram udon no almoço e, depois disso, compraram doces na estação. A conjunção de sequência de ações é それから (depois disso / em seguida).",
          opts: [
            "でも、: 'mas', indicaria contraste inexistente entre almoçar e comprar doces.",
            "だから、: 'por isso', não há relação de causa e consequência entre comer udon e comprar doces.",
            "それから、: 'depois disso / em seguida', liga as duas etapas do passeio em ordem cronológica. ✔",
            "ですから、: 'portanto' (versão polida de だから), também indica causa, não sequência."
          ]
        }
      },
      {
        options: ["もらいました", "かりました", "ならいました", "あげました"],
        answer: 3,
        exp: {
          why: "Lin comprou os doces de Kyoto e os deu de presente para um amigo em Tóquio. Quando o sujeito ('eu') dá algo para outra pessoa, usa-se あげました (dei).",
          opts: [
            "もらいました: 'recebi', mas foi a própria Lin quem comprou os doces para presentear.",
            "かりました: 'peguei emprestado', não faz sentido com doces que ela mesma comprou.",
            "ならいました: 'aprendi', totalmente incompatível com doces.",
            "あげました: 'dei (de presente)', indicando que Lin presenteou o amigo de Tóquio com os doces. ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "No mês passado, fui a Kyoto de trem-bala com amigos. De Tóquio levou cerca de 2 horas. Em Kyoto, visitei templos antigos. Os templos eram muito tranquilos e bonitos. Tirei muitas fotos lá.\nNo almoço, comemos um udon delicioso. Depois disso, comprei doces típicos de Kyoto na estação. Dei esses doces para um amigo em Tóquio.",
      vocab: [
        ["先月（せんげつ）", "mês passado"],
        ["しんかんせん", "trem-bala (Shinkansen)"],
        ["古い（ふるい）", "antigo / velho"],
        ["おてら", "templo budista"],
        ["しゃしんを とります", "tirar fotos"],
        ["うどん", "udon (macarrão japonês grosso)"],
        ["おかし", "doces / guloseimas"],
        ["あげます", "dar (para outra pessoa)"]
      ],
      kanji: [
        { k: "先", read: "さき (kun) ／ セン (on)", mean: "anterior / à frente", ex: "先月（せんげつ）= mês passado" },
        { k: "京", read: "キョウ (on)", mean: "capital", ex: "東京（とうきょう）= Tóquio" },
        { k: "古", read: "ふる-い (kun) ／ コ (on)", mean: "antigo / velho", ex: "古い（ふるい）= velho" },
        { k: "昼", read: "ひる (kun) ／ チュウ (on)", mean: "meio-dia / almoço", ex: "昼ごはん（ひるごはん）= almoço" },
        { k: "駅", read: "エキ (on)", mean: "estação (de trem)", ex: "駅前（えきまえ）= em frente à estação" }
      ]
    }
  },
  {
    id: "tg-008",
    type: "text_grammar",
    intro: "{佐藤|さとう}さんが「{私|わたし}の {家族|かぞく}」に ついて さくぶんを {書|か}きました。",
    passage: "{私|わたし}には {兄|あに}が {一人|ひとり} います。{兄|あに}は 25さいで、{今|いま} {大|おお}きい びょういんで {{1}}。{兄|あに}は {私|わたし}{{2}} せが {高|たか}いです。\n{兄|あに}は りょうり{{3}} とても じょうずです。{毎週|まいしゅう} {土曜日|どようび}に {家族|かぞく}に カレーや パスタを {作|つく}ります。りょうりは じょうずです。{{4}} うたは あまり じょうずでは ありません。{来年|らいねん}、{兄|あに}は {大阪|おおさか}{{5}} すみます。",
    questions: [
      {
        options: ["はたらきました", "はたらきたいです", "はたらいて ください", "はたらいて います"],
        answer: 3,
        exp: {
          why: "Para descrever a profissão ou o emprego atual de alguém ('atualmente trabalha em um hospital grande'), o japonês usa a forma 〜て います: はたらいて います.",
          opts: [
            "はたらきました: passado ('trabalhou'), contradiz 今 (agora / atualmente).",
            "はたらきたいです: desejo ('quer trabalhar'), não descreve um fato sobre a profissão atual do irmão (e たい na 3ª pessoa não se usa diretamente).",
            "はたらいて ください: pedido ('por favor, trabalhe'), sem sentido na descrição.",
            "はたらいて います: estado habitual/ocupação atual ('trabalha atualmente'). ✔"
          ]
        }
      },
      {
        options: ["から", "まで", "より", "ほど"],
        answer: 2,
        exp: {
          why: "Para comparar duas pessoas numa frase afirmativa ('meu irmão é mais alto do que eu'), usa-se a partícula より ('do que') logo após o termo comparado: 私より せが 高いです.",
          opts: [
            "から: significa 'de / porque', não faz comparação de altura.",
            "まで: significa 'até', não serve para comparação.",
            "より: 'do que', padrão de comparação A は B より [adjetivo]. ✔",
            "ほど: usado em comparações negativas (〜ほど 高くありません = não é tão alto quanto), não em afirmativas."
          ]
        }
      },
      {
        options: ["を", "が", "に", "で"],
        answer: 1,
        exp: {
          why: "Os adjetivos de habilidade e preferência como じょうず (habilidoso), へた (ruim em), 好き (gostar) e きらい (não gostar) marcam o objeto sempre com a partícula が: りょうりが じょうずです.",
          opts: [
            "を: usada com verbos transitivos (ex.: りょうりを 作る), nunca com o adjetivo じょうずです.",
            "が: partícula exigida por じょうずです ('é muito bom em cozinhar'). ✔",
            "に: não marca a habilidade com じょうずです.",
            "で: marca local ou meio, não o objeto de じょうずです."
          ]
        }
      },
      {
        options: ["でも、", "だから、", "それから、", "そして、"],
        answer: 0,
        exp: {
          why: "A frase anterior afirma que ele cozinha bem, e a seguinte afirma que ele não canta muito bem. Trata-se de um contraste direto, marcado por でも (mas / porém).",
          opts: [
            "でも、: 'mas / porém', contrasta ser bom na cozinha com não ser bom no canto. ✔",
            "だから、: 'por isso', cozinhar bem não é causa de cantar mal.",
            "それから、: 'depois disso', indica sequência temporal.",
            "そして、: 'e', liga ideias na mesma linha sem marcar oposição."
          ]
        }
      },
      {
        options: ["で", "を", "に", "から"],
        answer: 2,
        exp: {
          why: "Com o verbo すみます (morar / residir), o lugar onde se mora é sempre marcado pela partícula に (nunca で): 大阪に すみます (vai morar em Osaka).",
          opts: [
            "で: erro muito comum — で marca o lugar onde uma ação ocorre, mas すみます exige に.",
            "を: marca objeto direto ou espaço percorrido, não lugar de residência.",
            "に: partícula obrigatória de lugar com o verbo すみます ('morar em Osaka'). ✔",
            "から: 'de / a partir de', indicaria origem, não o lugar onde vai morar."
          ]
        }
      }
    ],
    exp: {
      pt: "Eu tenho um irmão mais velho. Meu irmão tem 25 anos e atualmente trabalha em um hospital grande. Meu irmão é mais alto do que eu.\nMeu irmão cozinha muito bem. Todos os sábados ele faz curry ou macarrão para a família. Ele é bom em cozinhar. Porém, não é muito bom em cantar. No ano que vem, meu irmão vai morar em Osaka.",
      vocab: [
        ["兄（あに）", "irmão mais velho (meu)"],
        ["〜さい", "anos de idade"],
        ["びょういん", "hospital"],
        ["はたらきます", "trabalhar"],
        ["せが 高い（せが たかい）", "ser alto (estatura)"],
        ["りょうり", "culinária / comida"],
        ["うた", "canção / canto"],
        ["すみます", "morar / residir"]
      ],
      kanji: [
        { k: "兄", read: "あに (kun) ／ ケイ (on)", mean: "irmão mais velho", ex: "お兄さん（おにいさん）= irmão mais velho (de outro)" },
        { k: "高", read: "たか-い (kun) ／ コウ (on)", mean: "alto / caro", ex: "高い（たかい）= alto / caro" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "毎週（まいしゅう）= toda semana" },
        { k: "作", read: "つく-る (kun) ／ サク (on)", mean: "fazer / fabricar", ex: "作ります（つくります）= fazer" },
        { k: "来", read: "く-る (kun) ／ ライ (on)", mean: "vir / próximo", ex: "来年（らいねん）= ano que vem" }
      ]
    }
  },
  {
    id: "tg-009",
    type: "text_grammar",
    intro: "{山田|やまだ}さんが {友|とも}だちの ジョンさんに メールを {書|か}きました。",
    passage: "ジョンさん、こんにちは。\n{今週|こんしゅう}の {土曜日|どようび}、{私|わたし}の {家|いえ}で たんじょうびパーティーを します。パーティーは {午後|ごご} 6{時|じ}{{1}} はじまります。{私|わたし}が りょうりを たくさん {作|つく}りますから、{食|た}べ{物|もの}は もって {{2}}。\nみんなで おいしい ケーキを {食|た}べます。{{3}} おんがくを {聞|き}いたり、しゃしんを とったり {{4}}。{家|いえ}までの {道|みち}が わからない ときは、{私|わたし}に でんわを {{5}}。",
    questions: [
      {
        options: ["に", "で", "を", "と"],
        answer: 0,
        exp: {
          why: "Para marcar um horário exato em que algo começa ou acontece (às 6 horas da tarde), usa-se sempre a partícula に: 午後 6時に はじまります.",
          opts: [
            "に: marca ponto específico no tempo ('começa às 6 horas da tarde'). ✔",
            "で: não se usa で para marcar horário exato de início.",
            "を: marca objeto direto, nunca horário.",
            "と: significa 'com / e', não marca horário."
          ]
        }
      },
      {
        options: ["{来|こ}なければ なりません", "{来|き}て ください", "{来|き}ました", "{来|こ}なくても いいです"],
        answer: 3,
        exp: {
          why: "Como Yamada explica antes 'porque eu vou fazer muita comida' (料理を たくさん 作りますから), o sentido lógico é 'você não precisa trazer comida'. A estrutura 〜なくても いいです significa 'não precisa fazer'. Atenção à leitura irregular de 来る na forma ない: 来（こ）なくても.",
          opts: [
            "来なければ なりません（こなければなりません）: obrigação ('tem que trazer'), contradiz 'eu vou fazer muita comida'.",
            "来て ください（きてください）: pedido ('por favor, traga'), também contradiz o motivo dado.",
            "来ました（きました）: passado ('trouxe'), incompatível com uma festa que ainda vai acontecer.",
            "来なくても いいです（こなくてもいいです）: dispensa de obrigação ('não precisa trazer'). ✔"
          ]
        }
      },
      {
        options: ["でも、", "だから、", "それから、", "では、"],
        answer: 2,
        exp: {
          why: "Primeiro todos comem bolo e, em seguida, ouvem música e tiram fotos. A conjunção para encadear atividades em sequência é それから (depois disso / além disso).",
          opts: [
            "でも、: 'mas', indicaria oposição entre comer bolo e ouvir música.",
            "だから、: 'por isso', comer bolo não é o motivo de tirar fotos.",
            "それから、: 'depois disso / e também', liga as atividades programadas da festa. ✔",
            "では、: 'então / bem', não conecta itens da programação de uma festa."
          ]
        }
      },
      {
        options: ["しました", "しましょう", "して います", "しませんでした"],
        answer: 1,
        exp: {
          why: "O e-mail convida John para uma festa que será neste sábado. Para encerrar 〜たり 〜たり com um convite entusiasmado ('vamos ouvir música, tirar fotos e etc.!'), usa-se しましょう.",
          opts: [
            "しました: passado ('fizemos'), incompatível com uma festa futura.",
            "しましょう: forma de convite ('vamos fazer coisas como ouvir música e tirar fotos!'). ✔",
            "して います: presente contínuo ('estamos fazendo'), a festa ainda não começou.",
            "しませんでした: passado negativo ('não fizemos'), totalmente fora do contexto."
          ]
        }
      },
      {
        options: ["かけて ください", "かけました", "かけますか", "かけないで ください"],
        answer: 0,
        exp: {
          why: "'Quando não souber o caminho da minha casa, por favor me ligue.' Para fazer um pedido educado usa-se forma て + ください: でんわを かけて ください.",
          opts: [
            "かけて ください: pedido educado ('por favor, ligue para mim'). ✔",
            "かけました: passado ('ligou'), incompatível com uma orientação para o sábado.",
            "かけますか: pergunta ('você vai ligar?'), antinatural após 'quando não souber o caminho'.",
            "かけないで ください: pedido negativo ('por favor, não ligue'), sentido oposto ao desejado."
          ]
        }
      }
    ],
    exp: {
      pt: "Olá, John.\nNeste sábado, vou fazer uma festa de aniversário na minha casa. A festa começa às 6 horas da tarde. Como eu vou preparar muita comida, você não precisa trazer nada para comer.\nVamos comer um bolo gostoso juntos. Depois disso, vamos ouvir música, tirar fotos e nos divertir! Quando não souber o caminho da casa, por favor ligue para mim.",
      vocab: [
        ["メール", "e-mail"],
        ["今週（こんしゅう）", "esta semana"],
        ["たんじょうび", "aniversário"],
        ["はじまります", "começar (intransitivo)"],
        ["もって 来ます（もってきます）", "trazer"],
        ["ケーキ", "bolo"],
        ["道（みち）", "caminho / rua"],
        ["でんわを かけます", "fazer uma ligação telefônica"]
      ],
      kanji: [
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora / este", ex: "今週（こんしゅう）= esta semana" },
        { k: "土", read: "つち (kun) ／ ド (on)", mean: "terra / sábado", ex: "土曜日（どようび）= sábado" },
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午後（ごご）= tarde (PM)" },
        { k: "物", read: "もの (kun) ／ ブツ (on)", mean: "coisa / objeto", ex: "食べ物（たべもの）= comida" },
        { k: "道", read: "みち (kun) ／ ドウ (on)", mean: "caminho / estrada", ex: "道が わかる = saber o caminho" }
      ]
    }
  },
  {
    id: "tg-010",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の パクさんが「{好|す}きな きせつ」の さくぶんを {書|か}きました。",
    passage: "{日本|にほん}には {春|はる}と {夏|なつ}と {秋|あき}と {冬|ふゆ}が あります。{夏|なつ}は あつくて、{冬|ふゆ}は さむいです。{春|はる}と {秋|あき}と どちらが {好|す}きですか。{私|わたし}は {春|はる}{{1}} {好|す}きです。\n{春|はる}は {少|すこ}しずつ {{2}} なります。こうえんに きれいな {花|はな}が たくさん さきます。{{3}} {春|はる}は こうえんに {人|ひと}が おおぜい {来|き}ます。{私|わたし}は {毎年|まいとし} {友|とも}だちと {木|き}の {下|した}{{4}} おべんとうを {食|た}べます。{今年|ことし}の {春|はる}は {{5}} おわりました。{来年|らいねん}も また {友|とも}だちと {花|はな}を {見|み}たいです。",
    questions: [
      {
        options: ["より", "の ほうが", "が いちばん", "と"],
        answer: 1,
        exp: {
          why: "Para responder a uma pergunta de escolha entre duas coisas (A と B と どちらが 好きですか), usa-se sempre A の ほうが 好きです ('gosto mais de A').",
          opts: [
            "より: 'do que'; sem outro termo comparado antes de 好きです, ficaria 'gosto mais do que a primavera', invertendo o sentido.",
            "の ほうが: resposta padrão para どちらが 好きですか ('eu gosto mais da primavera'). ✔",
            "が いちばん: usado para escolher entre três ou mais itens, não para responder a どちら (qual dos dois).",
            "と: 'e / com', não expressa preferência."
          ]
        }
      },
      {
        options: ["あたたかい", "あたたかに", "あたたかく", "あたたかくて"],
        answer: 2,
        exp: {
          why: "Para indicar mudança de estado com um adjetivo-い + なります ('ficar mais quente'), troca-se o い final por く: あたたかい → あたたかく なります.",
          opts: [
            "あたたかい: forma de dicionário; não pode preceder diretamente なります.",
            "あたたかに: erro — に なります é só para adjetivos-な e substantivos, mas あたたかい é adjetivo-い.",
            "あたたかく: troca-se い por く antes de なります ('vai ficando quente/agradável'). ✔",
            "あたたかくて: forma て usada para conectar frases/adjetivos, não antes de なります."
          ]
        }
      },
      {
        options: ["だから、", "でも、", "それから、", "では、"],
        answer: 0,
        exp: {
          why: "Muitas flores bonitas desabrocham no parque — e é por esse motivo que muitas pessoas vão até lá na primavera. A conjunção de causa/consequência é だから (por isso).",
          opts: [
            "だから、: 'por isso / portanto', liga o florescer das flores à chegada de muitas pessoas. ✔",
            "でも、: 'mas', indicaria contraste, o que não faz sentido aqui.",
            "それから、: 'depois disso', indica sequência de ações, não relação de motivo.",
            "では、: 'então / bem', usado na conversação para mudar de assunto ou concluir."
          ]
        }
      },
      {
        options: ["に", "を", "へ", "で"],
        answer: 3,
        exp: {
          why: "Para indicar o lugar onde uma ação ativa acontece ('comer obentô debaixo das árvores'), usa-se a partícula で: 木の 下で おべんとうを 食べます.",
          opts: [
            "に: indica lugar de existência (あります/います) ou destino, não o local da ação de comer.",
            "を: marca objeto direto (já usado em おべんとうを), não local da ação.",
            "へ: indica direção de movimento ('para'), incompatível com 食べます.",
            "で: marca o local onde a ação de comer ocorre ('debaixo das árvores'). ✔"
          ]
        }
      },
      {
        options: ["まだ", "もう", "いつも", "よく"],
        answer: 1,
        exp: {
          why: "O verbo está no passado afirmativo おわりました (acabou). O advérbio que combina com passado afirmativo para indicar que algo já terminou é もう (já): もう おわりました.",
          opts: [
            "まだ: 'ainda'; para dizer 'ainda não acabou' exigiria negativo (おわって いません).",
            "もう: 'já', forma もう おわりました ('a primavera deste ano já acabou'). ✔",
            "いつも: 'sempre', não faz sentido com 'a primavera deste ano acabou'.",
            "よく: 'frequentemente / bem', incompatível com おわりました."
          ]
        }
      }
    ],
    exp: {
      pt: "No Japão há primavera, verão, outono e inverno. O verão é quente e o inverno é frio. Entre primavera e outono, de qual você gosta mais? Eu gosto mais da primavera.\nNa primavera, o tempo vai ficando quente pouco a pouco. Muitas flores bonitas desabrocham no parque. Por isso, na primavera vêm muitas pessoas ao parque. Todos os anos eu como obentô debaixo das árvores com amigos. A primavera deste ano já acabou. No ano que vem também quero ver as flores com meus amigos novamente.",
      vocab: [
        ["きせつ", "estação do ano"],
        ["どちら", "qual (entre dois)"],
        ["あたたかい", "quente / ameno"],
        ["さきます", "florescer / desabrochar"],
        ["おおぜい", "muitas pessoas"],
        ["毎年（まいとし）", "todos os anos"],
        ["おべんとう", "marmita japonesa (obentô)"],
        ["おわります", "terminar / acabar"]
      ],
      kanji: [
        { k: "春", read: "はる (kun) ／ シュン (on)", mean: "primavera", ex: "春休み（はるやすみ）= férias de primavera" },
        { k: "秋", read: "あき (kun) ／ シュウ (on)", mean: "outono", ex: "秋風（あきかぜ）= vento de outono" },
        { k: "冬", read: "ふゆ (kun) ／ トウ (on)", mean: "inverno", ex: "冬休み（ふゆやすみ）= férias de inverno" },
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "花見（はなみ）= apreciar flores de cerejeira" },
        { k: "木", read: "き (kun) ／ モク (on)", mean: "árvore / madeira", ex: "木曜日（もくようび）= quinta-feira" }
      ]
    }
  },
  {
    id: "tg-011",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の エマさんが「{昨日|きのう}の {買|か}い{物|もの}」の さくぶんを {書|か}きました。",
    passage: "{昨日|きのう}、{妹|いもうと}と デパートへ {行|い}きました。{寒|さむ}く なりましたから、{私|わたし}は {新|あたら}しい コート{{1}} ほしかったです。{店|みせ}で {赤|あか}い コートと {青|あお}い コートを {見|み}ました。{赤|あか}い コートは とても かわいかったです。{{2}} すこし {高|たか}かったです。{青|あお}い コートは {赤|あか}い コートより {{3}}。だから、{青|あお}い コートを {買|か}いました。\nデパートの 5かいに いい きっさてんが ありました。{{4}} きっさてんで ジュースを {飲|の}みました。{家|いえ}へ {{5}}、{母|はは}に {新|あたら}しい コートを みせました。",
    questions: [
      {
        options: ["を", "に", "が", "で"],
        answer: 2,
        exp: {
          why: "O adjetivo ほしい (querer / desejar um objeto) marca sempre aquilo que se deseja com a partícula が (nunca を): 新しい コートが ほしかったです.",
          opts: [
            "を: erro clássico — ほしい é adjetivo-い e pede が, não を.",
            "に: marca tempo, lugar ou alvo, não o objeto desejado.",
            "が: partícula correta com ほしい ('eu queria um casaco novo'). ✔",
            "で: marca local ou meio, não combina com ほしい."
          ]
        }
      },
      {
        options: ["だから、", "でも、", "それから、", "そして、"],
        answer: 1,
        exp: {
          why: "Ser muito bonito/fofo (かわいかったです) contrasta com ser um pouco caro (すこし 高かったです). Por isso usa-se でも (mas / porém).",
          opts: [
            "だから、: 'por isso', não expressa a ressalva sobre o preço.",
            "でも、: 'mas / porém', introduz o ponto negativo logo após o elogio. ✔",
            "それから、: 'depois disso', indica sequência temporal, não contraste.",
            "そして、: 'e', apenas soma informações sem marcar contraste."
          ]
        }
      },
      {
        options: ["{安|やす}いです", "{安|やす}いでした", "{安|やす}くないでした", "{安|やす}かったです"],
        answer: 3,
        exp: {
          why: "O texto narra as compras de ontem (passado). O passado afirmativo de um adjetivo-い (安い) troca o い final por かったです → 安かったです (era mais barato). Atenção: nunca se diz *安いでした.",
          opts: [
            "安いです（やすいです）: presente ('é barato'), quebra a narrativa no passado de ontem.",
            "安いでした: gramaticalmente incorreto — adjetivos-い não aceitam でした diretamente.",
            "安くないでした: forma incorreta do passado negativo (o correto seria 安く なかったです) e contradiz a escolha do casaco azul.",
            "安かったです（やすかったです）: passado polido correto de 安い ('era mais barato do que o vermelho'). ✔"
          ]
        }
      },
      {
        options: ["その", "この", "あの", "どの"],
        answer: 0,
        exp: {
          why: "A cafeteria no 5º andar acabou de ser apresentada na frase anterior ('havia uma boa cafeteria no 5º andar'). Para retomar algo recém-citado no texto, usa-se その ('nessa cafeteria').",
          opts: [
            "その: 'essa', retoma exatamente a cafeteria mencionada na frase anterior. ✔",
            "この: 'esta', usada apenas se o falante estivesse dentro da cafeteria agora.",
            "あの: 'aquela', usada para algo à distância ou já conhecido por ambos antes do texto.",
            "どの: 'qual', pronome interrogativo, incompatível com frase afirmativa."
          ]
        }
      },
      {
        options: ["{帰|かえ}りながら", "{帰|かえ}る まえに", "{帰|かえ}ってから", "{帰|かえ}りましょう"],
        answer: 2,
        exp: {
          why: "Primeiro Emma volta para casa e, depois disso, mostra o casaco novo para a mãe. A estrutura forma て + から significa 'depois de fazer X': 帰ってから (depois de voltar para casa).",
          opts: [
            "帰りながら（かえりながら）: 'enquanto voltava para casa', não faz sentido mostrar à mãe no caminho.",
            "帰る まえに（かえるまえに）: 'antes de voltar para casa', a mãe está em casa.",
            "帰ってから（かえってから）: 'depois de voltar para casa', sequência lógica perfeita. ✔",
            "帰りましょう（かえりましょう）: convite ('vamos voltar'), não conecta com a segunda parte da frase."
          ]
        }
      }
    ],
    exp: {
      pt: "Ontem fui à loja de departamento com a minha irmã mais nova. Como ficou frio, eu queria um casaco novo. Na loja, vi um casaco vermelho e um casaco azul. O casaco vermelho era muito bonito. Porém, era um pouco caro. O casaco azul era mais barato do que o vermelho. Por isso, comprei o casaco azul.\nHavia uma boa cafeteria no 5º andar da loja. Bebi suco nessa cafeteria. Depois de voltar para casa, mostrei o casaco novo para a minha mãe.",
      vocab: [
        ["買い物（かいもの）", "compras"],
        ["妹（いもうと）", "irmã mais nova (minha)"],
        ["コート", "casaco / sobretudo"],
        ["ほしい", "querer (um objeto)"],
        ["かわいい", "bonito / fofo"],
        ["〜かい", "andar (de prédio)"],
        ["きっさてん", "cafeteria"],
        ["みせます", "mostrar"]
      ],
      kanji: [
        { k: "妹", read: "いもうと (kun) ／ マイ (on)", mean: "irmã mais nova", ex: "妹さん（いもうとさん）= irmã mais nova (de outro)" },
        { k: "赤", read: "あか・あか-い (kun) ／ セキ (on)", mean: "vermelho", ex: "赤い（あかい）= vermelho" },
        { k: "青", read: "あお・あお-い (kun) ／ セイ (on)", mean: "azul", ex: "青い（あおい）= azul" },
        { k: "安", read: "やす-い (kun) ／ アン (on)", mean: "barato / seguro", ex: "安い（やすい）= barato" },
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe", ex: "お母さん（おかあさん）= mãe (de outro / chamando)" }
      ]
    }
  },
  {
    id: "tg-012",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の カルロスさんが「{私|わたし}の しゅみ」の さくぶんを {書|か}きました。",
    passage: "{私|わたし}の しゅみは しゃしんを {{1}} ことです。{去年|きょねん}、{父|ちち}に {小|ちい}さい カメラを もらいました。その カメラは {{2}} とても べんりです。\n{休|やす}みの {日|ひ}に こうえんや {山|やま}へ {行|い}きます。{私|わたし}は {花|はな}{{3}} とりの しゃしんを よく とります。{私|わたし}は まだ {富士山|ふじさん}の しゃしんを {{4}} ことが ありません。いつか とりに {行|い}きたいです。{来週|らいしゅう}、クラスの みんな{{5}} {私|わたし}の しゃしんを みせたいです。",
    questions: [
      {
        options: ["とって", "とります", "とった", "とる"],
        answer: 3,
        exp: {
          why: "Para expressar um hobby ('meu hobby é tirar fotos'), usa-se a forma de dicionário do verbo + ことです: しゃしんを とる ことです.",
          opts: [
            "とって: forma て, nunca se liga diretamente a ことです.",
            "とります: forma polida, não pode preceder ことです.",
            "とった: forma た (passado), usada para experiência (とった ことがあります), não para definir um hobby.",
            "とる: forma de dicionário + ことです = 'meu hobby é tirar fotos'. ✔"
          ]
        }
      },
      {
        options: ["かるくて", "かるいで", "かるく", "かるいな"],
        answer: 0,
        exp: {
          why: "Para ligar dois adjetivos quando o primeiro é um adjetivo-い (かるい, leve), troca-se o い final por くて: かるくて とても べんりです (é leve e muito prático).",
          opts: [
            "かるくて: forma て correta de adjetivo-い para ligar qualidades ('leve e prático'). ✔",
            "かるいで: erro — で é usado com adjetivos-な, não com adjetivos-い.",
            "かるく: forma adverbial usada antes de verbos (ex.: かるく なる), não para ligar dois predicados aqui.",
            "かるいな: incorreto — adjetivos-い nunca recebem な."
          ]
        }
      },
      {
        options: ["を", "や", "に", "で"],
        answer: 1,
        exp: {
          why: "Para dar exemplos não exaustivos de substantivos ('fotos de flores, pássaros, etc.'), usa-se a partícula や entre os substantivos: 花や とりの しゃしん.",
          opts: [
            "を: não pode ligar dois substantivos dessa forma.",
            "や: lista exemplos de substantivos ('flores, pássaros e coisas assim'). ✔",
            "に: não serve para conectar dois substantivos em lista.",
            "で: não serve para listar dois substantivos."
          ]
        }
      },
      {
        options: ["とる", "とって", "とった", "とらない"],
        answer: 2,
        exp: {
          why: "A estrutura para falar de experiência passada ('já fiz / ainda não fiz') é SEMPRE forma た + ことが あります／ありません. Aqui: まだ とった ことが ありません (ainda nunca tirei).",
          opts: [
            "とる: forma de dicionário + ことが あります significa 'acontece às vezes de...', não experiência com まだ.",
            "とって: forma て não se combina com ことが ありません.",
            "とった: forma た + ことが ありません = 'ainda nunca tirei foto do Monte Fuji'. ✔",
            "とらない: forma negativa não é usada antes de ことが ありません nessa estrutura."
          ]
        }
      },
      {
        options: ["を", "で", "が", "に"],
        answer: 3,
        exp: {
          why: "Com o verbo みせます (mostrar algo a alguém), o destinatário — a pessoa para quem se mostra — é marcado pela partícula に: クラスの みんなに みせたいです.",
          opts: [
            "を: já está marcando o objeto mostrado (写真を), não o destinatário.",
            "で: marca local ou meio, não a pessoa que recebe a ação de mostrar.",
            "が: marca sujeito; quem mostra é Carlos, não a turma.",
            "に: marca o destinatário do verbo みせます ('mostrar para todos da turma'). ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "O meu hobby é tirar fotos. No ano passado, ganhei uma câmera pequena do meu pai. Essa câmera é leve e muito prática.\nNos dias de folga, vou a parques e montanhas. Costumo tirar fotos de coisas como flores e pássaros. Eu ainda nunca tirei foto do Monte Fuji. Quero ir tirar algum dia. Na semana que vem, quero mostrar as minhas fotos para todos da turma.",
      vocab: [
        ["しゅみ", "hobby / passatempo"],
        ["カメラ", "câmera fotográfica"],
        ["かるい", "leve (peso)"],
        ["べんり（な）", "prático / conveniente"],
        ["とり", "pássaro"],
        ["富士山（ふじさん）", "Monte Fuji"],
        ["いつか", "algum dia"],
        ["来週（らいしゅう）", "semana que vem"]
      ],
      kanji: [
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai", ex: "お父さん（おとうさん）= pai (de outro / chamando)" },
        { k: "山", read: "やま (kun) ／ サン (on)", mean: "montanha", ex: "富士山（ふじさん）= Monte Fuji" },
        { k: "日", read: "ひ・か (kun) ／ ニチ・ジツ (on)", mean: "dia / sol", ex: "休みの 日（やすみのひ）= dia de folga" },
        { k: "去", read: "さ-る (kun) ／ キョ (on)", mean: "passado / partir", ex: "去年（きょねん）= ano passado" },
        { k: "小", read: "ちい-さい (kun) ／ ショウ (on)", mean: "pequeno", ex: "小さい（ちいさい）= pequeno" }
      ]
    }
  },
  {
    id: "tg-013",
    type: "text_grammar",
    intro: "{留学生|りゅうがくせい}の ヤンさんが「{先週|せんしゅう}の {水曜日|すいようび}」の さくぶんを {書|か}きました。",
    passage: "{先週|せんしゅう}の {水曜日|すいようび}、{朝|あさ}から あたまが いたかったです。{{1}} {学校|がっこう}を やすみました。\n{午前|ごぜん} 10{時|じ}ごろ、{駅|えき}の {近|ちか}くの びょういんへ {行|い}きました。いしゃは「{今日|きょう}は {外|そと}へ {{2}}」と {言|い}いました。{家|いえ}へ {帰|かえ}って、くすりを {{3}}、ずっと ねました。{次|つぎ}の {日|ひ}の {朝|あさ}、とても {{4}} なりました。{今|いま}は {{5}} だいじょうぶです。{毎日|まいにち} {学校|がっこう}へ {行|い}って います。",
    questions: [
      {
        options: ["だから、", "でも、", "それから、", "そして、"],
        answer: 0,
        exp: {
          why: "Estar com dor de cabeça desde de manhã é o motivo pelo qual Yang faltou à escola. A conjunção que indica consequência lógica é だから (por isso).",
          opts: [
            "だから、: 'por isso / portanto', conecta a dor de cabeça ao fato de faltar à escola. ✔",
            "でも、: 'mas', indicaria oposição (seria usado se ele tivesse ido à escola mesmo com dor).",
            "それから、: 'depois disso', indica mera sequência temporal, não causa.",
            "そして、: 'e', apenas soma informações sem marcar relação de causa."
          ]
        }
      },
      {
        options: ["{出|で}て ください", "{出|で}ましょう", "{出|で}ないで ください", "{出|で}ました"],
        answer: 2,
        exp: {
          why: "O médico orienta o paciente doente a ficar em repouso em casa ('por favor, não saia hoje'). Um pedido negativo se forma com forma ない + で ください: 出ないで ください.",
          opts: [
            "出て ください（でてください）: 'por favor, saia', sentido oposto à recomendação médica e à frase seguinte ('dormi em casa o tempo todo').",
            "出ましょう（でましょう）: 'vamos sair', totalmente sem sentido na fala do médico.",
            "出ないで ください（でないでください）: pedido negativo ('por favor, não saia de casa hoje'). ✔",
            "出ました（でました）: passado ('saiu'), não é uma orientação médica."
          ]
        }
      },
      {
        options: ["{飲|の}んだ", "{飲|の}む", "{飲|の}みます", "{飲|の}んで"],
        answer: 3,
        exp: {
          why: "Para encadear ações em sequência dentro da mesma frase ('voltei para casa, tomei remédio e dormi o tempo todo'), usa-se a forma て dos verbos. O verbo 飲む (grupo 1 terminado em む) faz 飲んで (nunca *飲いて).",
          opts: [
            "飲んだ（のんだ）: forma た (passado simples); não encadeia ações em sequência antes de vírgula.",
            "飲む（のむ）: forma de dicionário, não encadeia ações em sequência.",
            "飲みます（のみます）: forma polida finita, usada no fim da frase, não antes da vírgula.",
            "飲んで（のんで）: forma て correta de 飲む ('tomei remédio e...'). ✔"
          ]
        }
      },
      {
        options: ["{元気|げんき}く", "{元気|げんき}に", "{元気|げんき}な", "{元気|げんき}で"],
        answer: 1,
        exp: {
          why: "元気 (saudável / bem-disposto) é um adjetivo-な. Antes do verbo なります (tornar-se / ficar), adjetivos-な e substantivos recebem a partícula に: 元気に なりました (fiquei bem novamente).",
          opts: [
            "元気く: erro comum — く なります é só para adjetivos-い; 元気 é adjetivo-な.",
            "元気に（げんきに）: forma correta de adjetivo-な + なります ('fiquei muito bem / recuperado'). ✔",
            "元気な: usada apenas antes de substantivos (ex.: 元気な 人), não antes de なります.",
            "元気で: forma conectiva (ex.: 元気で うれしい), não usada com なります."
          ]
        }
      },
      {
        options: ["もう", "まだ", "あまり", "いつも"],
        answer: 0,
        exp: {
          why: "'Agora já estou bem' — como Yang já se recuperou e voltou a ir à escola todos os dias, usa-se もう (já) com a frase afirmativa だいじょうぶです.",
          opts: [
            "もう: 'já', indicando que o estado mudou e agora já está tudo bem (もう だいじょうぶです). ✔",
            "まだ: 'ainda', sugeriria que a condição anterior continua (não combina com 'estou bem agora' após doença).",
            "あまり: exige forma negativa, incompatível com だいじょうぶです.",
            "いつも: 'sempre', não combina com 今は (agora) contrastando com a quarta-feira passada."
          ]
        }
      }
    ],
    exp: {
      pt: "Na quarta-feira da semana passada, desde de manhã eu estava com dor de cabeça. Por isso, faltei à escola.\nPor volta das 10 horas da manhã, fui ao hospital perto da estação. O médico disse: \"Hoje, por favor, não saia de casa\". Voltei para casa, tomei remédio e dormi o tempo todo. Na manhã do dia seguinte, fiquei muito bem. Agora já estou recuperado. Estou indo à escola todos os dias.",
      vocab: [
        ["先週（せんしゅう）", "semana passada"],
        ["あたまが いたい", "estar com dor de cabeça"],
        ["やすみます", "faltar / descansar"],
        ["午前（ごぜん）", "manhã (AM)"],
        ["いしゃ", "médico"],
        ["外（そと）", "lado de fora"],
        ["くすり", "remédio"],
        ["次の 日（つぎのひ）", "dia seguinte"],
        ["元気（げんき・な）", "saudável / bem-disposto"],
        ["だいじょうぶ（な）", "tudo bem / sem problemas"]
      ],
      kanji: [
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água / quarta-feira", ex: "水曜日（すいようび）= quarta-feira" },
        { k: "外", read: "そと (kun) ／ ガイ (on)", mean: "fora / exterior", ex: "外国（がいこく）= país estrangeiro" },
        { k: "言", read: "い-う (kun) ／ ゲン・ゴン (on)", mean: "dizer / palavra", ex: "言います（いいます）= dizer" },
        { k: "元", read: "もと (kun) ／ ゲン (on)", mean: "origem / vitalidade", ex: "元気（げんき）= saúde / energia" },
        { k: "気", read: "キ・ケ (on)", mean: "espírito / ar / sentimento", ex: "天気（てんき）= tempo (clima)" }
      ]
    }
  },
  {
    id: "tg-014",
    type: "text_grammar",
    intro: "{鈴木|すずき}さんが「{先週|せんしゅう}の {日曜日|にちようび}」の さくぶんを {書|か}きました。",
    passage: "{先週|せんしゅう}の {日曜日|にちようび}、つまと 6さいの むすこと どうぶつえんへ {行|い}きました。とても いい てんきでしたから、どうぶつえんには {人|ひと}が たくさん {{1}}。\n{私|わたし}たちが {見|み}た とき、パンダは {木|き}の {下|した}で {{2}}。はじめに パンダを {見|み}ました。{{3}} ぞうと さるを {見|み}ました。{家|いえ}へ {{4}} まえに、みんなで アイスを {食|た}べました。むすこは「また {来|き}たいです」と {言|い}いました。{私|わたし}も とても {{5}}。",
    questions: [
      {
        options: ["ありました", "いました", "います", "あります"],
        answer: 1,
        exp: {
          why: "Para seres vivos (pessoas e animais), usa-se います — nunca あります (reservado a objetos e lugares). Além disso, o texto relata o domingo passado, portanto o verbo deve estar no passado: いました.",
          opts: [
            "ありました: usado apenas para coisas inanimadas, nunca para 人 (pessoas).",
            "いました: passado de います, correto para pessoas no domingo passado ('havia muitas pessoas'). ✔",
            "います: presente ('há'), incompatível com o relato de 先週の 日曜日.",
            "あります: presente e para seres inanimados — incorreto nos dois aspectos."
          ]
        }
      },
      {
        options: ["ねます", "ねたいです", "ねないで ください", "ねて いました"],
        answer: 3,
        exp: {
          why: "'Quando nós olhamos, o panda estava dormindo debaixo da árvore.' Uma ação ou estado em andamento em um momento do passado expressa-se com forma て + いました: ねて いました.",
          opts: [
            "ねます: presente/futuro ('dorme / vai dormir'), incompatível com 見た とき (quando vimos).",
            "ねたいです: desejo ('quer dormir'), não descreve a cena observada no passado.",
            "ねないで ください: pedido negativo ('por favor, não durma'), sem sentido na narrativa.",
            "ねて いました: passado contínuo ('estava dormindo'). ✔"
          ]
        }
      },
      {
        options: ["それから、", "でも、", "だから、", "では、"],
        answer: 0,
        exp: {
          why: "A frase anterior começa com はじめに ('primeiro vimos os pandas'). Para dar continuidade à ordem dos acontecimentos ('depois disso, vimos elefantes e macacos'), usa-se それから.",
          opts: [
            "それから、: 'depois disso / em seguida', forma sequência natural após はじめに (primeiro). ✔",
            "でも、: 'mas', não há contraste entre ver pandas e ver elefantes e macacos.",
            "だから、: 'por isso', ver pandas não é a causa de ver outros animais.",
            "では、: 'então / pois bem', não encadeia etapas de um relato."
          ]
        }
      },
      {
        options: ["{帰|かえ}った", "{帰|かえ}って", "{帰|かえ}る", "{帰|かえ}ります"],
        answer: 2,
        exp: {
          why: "Regra essencial do N5: antes de まえに ('antes de fazer X'), o verbo fica SEMPRE na forma de dicionário — mesmo quando a frase principal está no passado (食べました)! Portanto: 帰る まえに.",
          opts: [
            "帰った（かえった）: erro muito frequente! Forma た é usada antes de 後で (depois), nunca antes de まえに.",
            "帰って（かえって）: forma て não precede まえに.",
            "帰る（かえる）: forma de dicionário obrigatória antes de まえに ('antes de voltar para casa'). ✔",
            "帰ります（かえります）: forma polida não pode preceder まえに."
          ]
        }
      },
      {
        options: ["{楽|たの}しいです", "{楽|たの}しかったです", "{楽|たの}しいでした", "{楽|たの}しくないでした"],
        answer: 1,
        exp: {
          why: "O texto descreve um passeio do domingo passado ('eu também me diverti muito'). O passado polido do adjetivo-い 楽しい troca o い final por かったです → 楽しかったです.",
          opts: [
            "楽しいです（たのしいです）: presente ('é divertido'), não combina com o passeio da semana passada.",
            "楽しかったです（たのしかったです）: passado polido correto de 楽しい ('foi muito divertido'). ✔",
            "楽しいでした: gramaticalmente incorreto — adjetivos-い nunca se juntam diretamente a でした.",
            "楽しくないでした: forma incorreta do passado negativo (seria 楽しく なかったです) e sentido oposto ao do texto."
          ]
        }
      }
    ],
    exp: {
      pt: "No domingo da semana passada, fui ao zoológico com a minha esposa e meu filho de 6 anos. Como o tempo estava muito bom, havia muitas pessoas no zoológico.\nQuando nós olhamos, o panda estava dormindo debaixo da árvore. Primeiro vimos os pandas. Depois disso, vimos elefantes e macacos. Antes de voltar para casa, todos tomamos sorvete juntos. Meu filho disse: \"Quero vir de novo\". Para mim também foi muito divertido.",
      vocab: [
        ["つま", "esposa (minha)"],
        ["むすこ", "filho (meu)"],
        ["どうぶつえん", "zoológico"],
        ["パンダ", "panda"],
        ["はじめに", "primeiro / inicialmente"],
        ["ぞう", "elefante"],
        ["さる", "macaco"],
        ["アイス", "sorvete"],
        ["楽しい（たのしい）", "divertido"]
      ],
      kanji: [
        { k: "下", read: "した (kun) ／ カ・ゲ (on)", mean: "embaixo / descer", ex: "木の下（きのした）= debaixo da árvore" },
        { k: "見", read: "み-る (kun) ／ ケン (on)", mean: "ver / olhar", ex: "見ます（みます）= ver" },
        { k: "食", read: "た-べる (kun) ／ ショク (on)", mean: "comer / refeição", ex: "食堂（しょくどう）= refeitório" },
        { k: "楽", read: "たの-しい (kun) ／ ラク・ガク (on)", mean: "divertido / música", ex: "音楽（おんがく）= música" },
        { k: "人", read: "ひと (kun) ／ ジン・ニン (on)", mean: "pessoa", ex: "大人（おとな）= adulto" }
      ]
    }
  }
);

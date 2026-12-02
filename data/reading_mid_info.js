window.N5BANK = window.N5BANK || [];
window.N5BANK.push(
  // =========================================================================
  // もんだい5 — reading_mid (11 itens: rm-001 … rm-011)
  // =========================================================================
  {
    id: "rm-001",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{私|わたし}の {好|す}きな {店|みせ}</h4><p class=\"author\">マリア</p><p>{私|わたし}の {家|いえ}の {近|ちか}くに {小|ちい}さい パンやが あります。{駅|えき}から {歩|ある}いて 5{分|ふん}ぐらいで、こうえんの となりに あります。その パンやの パンは とても おいしいです。{店|みせ}の おじいさんは とても しんせつで、いつも 「おはようございます」と {言|い}います。ときどき {日本語|にほんご}の ことばも おしえて くれます。</p><p>{私|わたし}は {毎週|まいしゅう} {土曜日|どようび}の {朝|あさ}、そこで あたたかい パンを {買|か}います。いつも となりの こうえんで パンを {食|た}べますが、{先週|せんしゅう}の {土曜日|どようび}は {雨|あめ}が ふりました。ですから、パンを {買|か}って {家|いえ}へ {帰|かえ}りました。{家|いえ}で コーヒーを {飲|の}みながら、ゆっくり パンを {食|た}べました。とても {楽|たの}しかったです。</p><p>{来週|らいしゅう}は {学校|がっこう}の {友|とも}だちと {一緒|いっしょ}に その パンやへ {行|い}きたいです。</p></div>",
    questions: [
      {
        q: "{先週|せんしゅう}の {土曜日|どようび}、マリアさんは どうして {家|いえ}で パンを {食|た}べましたか。",
        options: [
          "こうえんが {遠|とお}かったですから。",
          "コーヒーを {買|か}いたかったですから。",
          "{雨|あめ}が ふりましたから。",
          "{友|とも}だちが {家|いえ}へ {来|き}ましたから。"
        ],
        answer: 2,
        exp: {
          pt: "No sábado passado, por que Maria comeu pão em casa?",
          why: "O texto diz: 「いつも となりの こうえんで パンを 食べますが、先週の 土曜日は 雨が ふりました。ですから、パンを 買って 家へ 帰りました。」 ('Sempre como pão no parque ao lado, mas no sábado passado choveu. Por isso, comprei pão e voltei para casa.'). O conector ですから ('por isso') liga diretamente a chuva ao fato de ter comido em casa.",
          opts: [
            "「こうえんが 遠かったですから」= 'Porque o parque era longe.' Errado: a padaria fica ao lado do parque (こうえんの となり) e perto da casa dela.",
            "「コーヒーを 買いたかったですから」= 'Porque queria comprar café.' Errado: ela bebeu café em casa, mas o motivo de voltar para casa foi a chuva.",
            "「雨が ふりましたから」= 'Porque choveu.' ✔ Exatamente o motivo dado no segundo parágrafo.",
            "「友だちが 家へ 来ましたから」= 'Porque uma amiga veio à casa dela.' Errado: ela só pretende ir com a amiga na próxima semana (来週)."
          ]
        }
      },
      {
        q: "この パンやに ついて、あって いる ものは どれですか。",
        options: [
          "{店|みせ}の {人|ひと}が {日本語|にほんご}を おしえて くれます。",
          "{駅|えき}の {中|なか}に あります。",
          "パンと コーヒーを うって います。",
          "とても {大|おお}きい パンやです。"
        ],
        answer: 0,
        exp: {
          pt: "Sobre esta padaria, qual alternativa está correta?",
          why: "No primeiro parágrafo está escrito: 「店の おじいさんは とても しんせつで… ときどき 日本語の ことばも おしえて くれます。」 ('O senhor da loja é muito gentil… às vezes também me ensina palavras em japonês.').",
          opts: [
            "「店の 人が 日本語を おしえて くれます」= 'A pessoa da loja ensina japonês (para ela).' ✔ Confere com o texto.",
            "「駅の 中に あります」= 'Fica dentro da estação.' Errado: fica a cerca de 5 minutos a pé da estação (駅から 歩いて 5分ぐらい), ao lado do parque.",
            "「パンと コーヒーを うって います」= 'Vende pão e café.' Errado: o texto não diz que a padaria vende café; ela tomou café em casa.",
            "「とても 大きい パンやです」= 'É uma padaria muito grande.' Errado: o texto diz 小さい パンや ('padaria pequena')."
          ]
        }
      }
    ],
    exp: {
      pt: "Minha loja favorita — Maria\nPerto da minha casa há uma padaria pequena. Fica a uns 5 minutos a pé da estação, ao lado do parque. O pão dessa padaria é muito gostoso. O senhor da loja é muito gentil e sempre diz 'Bom dia'. Às vezes também me ensina palavras em japonês.\nTodos os sábados de manhã, compro pão quentinho lá. Sempre como o pão no parque ao lado, mas no sábado passado choveu. Por isso, comprei o pão e voltei para casa. Em casa, tomando café, comi o pão com calma. Foi muito agradável.\nNa semana que vem, quero ir a essa padaria junto com uma amiga da escola.",
      vocab: [
        ["パンや", "padaria"],
        ["となり", "ao lado"],
        ["しんせつ（な）", "gentil, prestativo"],
        ["あたたかい", "quentinho, morno"],
        ["おしえて くれます", "ensina (para mim)"],
        ["{雨|あめ}が ふります", "chove"],
        ["ですから", "por isso, portanto"],
        ["{飲|の}みながら", "enquanto bebe"],
        ["ゆっくり", "com calma, devagar"],
        ["{一緒|いっしょ}に", "junto(s)"]
      ],
      kanji: [
        { k: "店", read: "みせ (kun) ／ テン (on)", mean: "loja", ex: "店（みせ）= loja" },
        { k: "近", read: "ちか(い) (kun) ／ キン (on)", mean: "perto", ex: "近く（ちかく）= redondezas, perto" },
        { k: "歩", read: "ある(く) (kun) ／ ホ (on)", mean: "andar, caminhar", ex: "歩いて（あるいて）= a pé" },
        { k: "雨", read: "あめ (kun) ／ ウ (on)", mean: "chuva", ex: "雨が ふる = chover" },
        { k: "帰", read: "かえ(る) (kun) ／ キ (on)", mean: "voltar (para casa)", ex: "帰ります（かえります）= voltar" }
      ]
    }
  },

  {
    id: "rm-002",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{日曜日|にちようび}の りょこう</h4><p class=\"author\">キム</p><p>{先週|せんしゅう}の {日曜日|にちようび}、{私|わたし}は {友|とも}だち {二人|ふたり}と {電車|でんしゃ}で {有名|ゆうめい}な {山|やま}へ {行|い}きました。{朝|あさ} 7{時|じ}に {駅|えき}で {会|あ}って、2{時間|じかん}ぐらい {電車|でんしゃ}に のりました。その {日|ひ}は {天気|てんき}が とても よくて、{山|やま}の {上|うえ}から {町|まち}が きれいに {見|み}えました。{赤|あか}い {花|はな}や きいろい {花|はな}も たくさん ありました。</p><p>{山|やま}の {上|うえ}には レストランや {店|みせ}が ありません。ですから、{私|わたし}は {朝|あさ} {早|はや}く {起|お}きて おにぎりを {作|つく}って {持|も}って {行|い}きました。みんなで しゃしんを とってから、おにぎりを {食|た}べました。とても おいしかったです。</p><p>{夕方|ゆうがた} 4{時|じ}ごろ {山|やま}から おりました。{帰|かえ}る {前|まえ}に、{駅|えき}の {前|まえ}の {店|みせ}で {家族|かぞく}に おみやげを {買|か}いました。すこし つかれましたが、とても いい {一日|いちにち}でした。</p></div>",
    questions: [
      {
        q: "キムさんは どうして {家|いえ}から おにぎりを {持|も}って {行|い}きましたか。",
        options: [
          "{山|やま}の レストランは {高|たか}いですから。",
          "{山|やま}の {上|うえ}に レストランや {店|みせ}が ありませんから。",
          "{友|とも}だちが おにぎりを {食|た}べたかったですから。",
          "{朝|あさ} {時間|じかん}が たくさん ありましたから。"
        ],
        answer: 1,
        exp: {
          pt: "Por que Kim levou onigiri (bolinhos de arroz) de casa?",
          why: "No segundo parágrafo: 「山の 上には レストランや 店が ありません。ですから、私は 朝 早く 起きて おにぎりを 作って 持って 行きました。」 ('No alto da montanha não há restaurantes nem lojas. Por isso, acordei cedo de manhã, fiz onigiri e levei.').",
          opts: [
            "「山の レストランは 高いですから」= 'Porque os restaurantes da montanha são caros.' Errado: não existe restaurante lá.",
            "「山の 上に レストランや 店が ありませんから」= 'Porque não há restaurantes nem lojas no alto da montanha.' ✔ Motivo exato dado no texto.",
            "「友だちが おにぎりを 食べたかったですから」= 'Porque os amigos queriam comer onigiri.' Errado: não há essa informação no texto.",
            "「朝 時間が たくさん ありましたから」= 'Porque tinha muito tempo de manhã.' Errado: ele precisou acordar cedo justamente para preparar os onigiri."
          ]
        }
      },
      {
        q: "キムさんたちは {山|やま}から おりた {後|あと}で、{何|なに}を しましたか。",
        options: [
          "しゃしんを とりました。",
          "おにぎりを {食|た}べました。",
          "レストランで {休|やす}みました。",
          "おみやげを {買|か}いました。"
        ],
        answer: 3,
        exp: {
          pt: "Depois de descerem da montanha, o que Kim e os amigos fizeram?",
          why: "No último parágrafo: 「夕方 4時ごろ 山から おりました。帰る 前に、駅の 前の 店で 家族に おみやげを 買いました。」 ('Por volta das 16h descemos da montanha. Antes de voltar, comprei lembrancinhas para a família numa loja em frente à estação.').",
          opts: [
            "「しゃしんを とりました」= 'Tiraram fotos.' Errado: isso foi no alto da montanha, antes de comer onigiri.",
            "「おにぎりを 食べました」= 'Comeram onigiri.' Errado: isso também foi no alto da montanha, antes de descer.",
            "「レストランで 休みました」= 'Descansaram num restaurante.' Errado: o texto não menciona ir a restaurante.",
            "「おみやげを 買いました」= 'Comprou lembrancinhas.' ✔ Feito logo após descer da montanha, antes de ir embora."
          ]
        }
      }
    ],
    exp: {
      pt: "A viagem de domingo — Kim\nNo domingo passado, fui de trem a uma montanha famosa com dois amigos. Encontramo-nos na estação às 7h da manhã e andamos de trem por cerca de 2 horas. Naquele dia o tempo estava muito bom e dava para ver a cidade lindamente do alto da montanha. Também havia muitas flores vermelhas e amarelas.\nNo alto da montanha não há restaurantes nem lojas. Por isso, acordei cedo de manhã, fiz onigiri e levei. Depois de tirarmos fotos juntos, comemos os onigiri. Estavam muito gostosos.\nPor volta das 4h da tarde, descemos da montanha. Antes de voltar, comprei lembrancinhas para a família na loja em frente à estação. Fiquei um pouco cansado, mas foi um dia muito bom.",
      vocab: [
        ["りょこう", "viagem"],
        ["{有名|ゆうめい}（な）", "famoso(a)"],
        ["{電車|でんしゃ}に のります", "pegar / andar de trem"],
        ["{持|も}って {行|い}きます", "levar (consigo)"],
        ["しゃしんを とります", "tirar foto"],
        ["〜てから", "depois de ~"],
        ["おります", "descer (de montanha, veículo)"],
        ["おみやげ", "lembrancinha de viagem"],
        ["つかれます", "ficar cansado"],
        ["{一日|いちにち}", "um dia (inteiro)"]
      ],
      kanji: [
        { k: "山", read: "やま (kun) ／ サン (on)", mean: "montanha", ex: "山（やま）= montanha" },
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "赤い 花（あかい はな）= flor vermelha" },
        { k: "早", read: "はや(い) (kun) ／ ソウ (on)", mean: "cedo, rápido", ex: "朝 早く（あさ はやく）= cedo de manhã" },
        { k: "作", read: "つく(る) (kun) ／ サク (on)", mean: "fazer, preparar", ex: "作ります（つくります）= fazer" },
        { k: "買", read: "か(う) (kun) ／ バイ (on)", mean: "comprar", ex: "買いました（かいました）= comprou" }
      ]
    }
  },

  {
    id: "rm-003",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{日本語|にほんご}の べんきょう</h4><p class=\"author\">アリ</p><p>{私|わたし}は 6か{月|げつ} {前|まえ}に {日本|にほん}へ {来|き}ました。{日本|にほん}に {来|き}た とき、かんじが ぜんぜん わかりませんでした。{町|まち}の {店|みせ}の {名前|なまえ}も {読|よ}む ことが できませんでしたから、{買|か}いものが とても たいへんでした。</p><p>それで、{私|わたし}は {毎日|まいにち} {学校|がっこう}の {後|あと}で 1{時間|じかん} としょかんへ {行|い}きました。ノートに かんじを たくさん {書|か}いて れんしゅうしました。また、{毎朝|まいあさ} アパートの となりの {人|ひと}と {日本語|にほんご}で たくさん {話|はな}しました。</p><p>{今|いま}は レストランの メニューや かんたんな おしらせが わかります。とても うれしいです。でも、テレビの ニュースは まだ はやくて むずかしいですから、これからも {毎日|まいにち} べんきょうしたいです。</p></div>",
    questions: [
      {
        q: "アリさんは {日本|にほん}に {来|き}た とき、どうして {買|か}いものが たいへんでしたか。",
        options: [
          "かんじが わからなくて、{店|みせ}の {名前|なまえ}を {読|よ}む ことが できませんでしたから。",
          "{家|いえ}の {近|ちか}くに {店|みせ}が ありませんでしたから。",
          "{日本|にほん}の お{金|かね}が わかりませんでしたから。",
          "{店|みせ}の {人|ひと}の {話|はなし}が はやかったですから。"
        ],
        answer: 0,
        exp: {
          pt: "Quando Ali chegou ao Japão, por que fazer compras era difícil?",
          why: "No primeiro parágrafo: 「日本に 来た とき、かんじが ぜんぜん わかりませんでした。町の 店の 名前も 読む ことが できませんでしたから、買いものが とても たいへんでした。」 ('Quando vim ao Japão, não entendia nada de kanji. Como não conseguia ler nem o nome das lojas da cidade, fazer compras era muito difícil.').",
          opts: [
            "「かんじが わからなくて、店の 名前を 読む ことが できませんでしたから」= 'Porque não entendia kanji e não conseguia ler o nome das lojas.' ✔ Exatamente o que está no primeiro parágrafo.",
            "「家の 近くに 店が ありませんでしたから」= 'Porque não havia lojas perto de casa.' Errado: o texto não diz isso.",
            "「日本の お金が わかりませんでしたから」= 'Porque não entendia o dinheiro japonês.' Errado: não mencionado no texto.",
            "「店の 人の 話が はやかったですから」= 'Porque a fala do pessoal da loja era rápida.' Errado: o que é rápido e difícil para ele é o noticiário da TV (テレビの ニュース)."
          ]
        }
      },
      {
        q: "アリさんの {今|いま}の {日本語|にほんご}に ついて、あって いる ものは どれですか。",
        options: [
          "かんじが まだ ぜんぜん わかりません。",
          "テレビの ニュースが よく わかります。",
          "かんたんな おしらせや メニューが わかります。",
          "もう べんきょうしなくても いいです。"
        ],
        answer: 2,
        exp: {
          pt: "Sobre o japonês atual de Ali, qual afirmação está correta?",
          why: "No terceiro parágrafo: 「今は レストランの メニューや かんたんな おしらせが わかります。」 ('Agora entendo cardápios de restaurante e avisos simples.').",
          opts: [
            "「かんじが まだ ぜんぜん わかりません」= 'Ainda não entende nada de kanji.' Errado: isso era quando ele chegou, há 6 meses.",
            "「テレビの ニュースが よく わかります」= 'Entende bem o noticiário da TV.' Errado: o texto diz que a TV ainda é rápida e difícil (まだ はやくて むずかしい).",
            "「かんたんな おしらせや メニューが わかります」= 'Entende avisos simples e cardápios.' ✔ Confere exatamente com o último parágrafo.",
            "「もう べんきょうしなくても いいです」= 'Não precisa mais estudar.' Errado: ele diz que quer continuar estudando todos os dias (これからも 毎日 べんきょうしたいです)."
          ]
        }
      }
    ],
    exp: {
      pt: "Estudando japonês — Ali\nVim para o Japão há 6 meses. Quando cheguei ao Japão, não entendia nada de kanji. Como não conseguia ler nem os nomes das lojas da cidade, fazer compras era muito difícil.\nPor isso, todos os dias depois da escola, fui à biblioteca por 1 hora. Escrevi muitos kanji no caderno e pratiquei. Além disso, todas as manhãs conversei bastante em japonês com o vizinho do apartamento.\nAgora entendo cardápios de restaurante e avisos simples. Estou muito feliz. Porém, o noticiário da TV ainda é rápido e difícil, então quero continuar estudando todos os dias daqui em diante.",
      vocab: [
        ["6か{月|げつ}", "6 meses"],
        ["ぜんぜん〜ない", "nada, de jeito nenhum"],
        ["たいへん（な）", "difícil, trabalhoso"],
        ["それで", "por isso, então"],
        ["としょかん", "biblioteca"],
        ["れんしゅうします", "praticar, treinar"],
        ["かんたん（な）", "simples, fácil"],
        ["おしらせ", "aviso, comunicado"],
        ["うれしい", "feliz, contente"],
        ["これからも", "daqui em diante também"]
      ],
      kanji: [
        { k: "前", read: "まえ (kun) ／ ゼン (on)", mean: "antes, frente", ex: "6か月 前（ろっかげつ まえ）= há 6 meses" },
        { k: "読", read: "よ(む) (kun) ／ ドク (on)", mean: "ler", ex: "読む（よむ）= ler" },
        { k: "書", read: "か(く) (kun) ／ ショ (on)", mean: "escrever", ex: "書いて（かいて）= escrevendo" },
        { k: "話", read: "はな(す) (kun) ／ ワ (on)", mean: "falar, conversar", ex: "話します（はなします）= falar" },
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora", ex: "今は（いまは）= agora" }
      ]
    }
  },

  {
    id: "rm-004",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{私|わたし}の {家族|かぞく}と シロ</h4><p class=\"author\">アンナ</p><p>{私|わたし}は {今|いま} {日本|にほん}に {一人|ひとり}で {住|す}んで いますが、{国|くに}に {父|ちち}と {母|はは}と {兄|あに}が います。それから、{白|しろ}い いぬも います。{名前|なまえ}は シロです。シロは もう 10さいですから、はやく はしる ことが できません。でも、さんぽが とても {好|す}きで、{毎朝|まいあさ} {父|ちち}と {近|ちか}くの こうえんへ {行|い}きます。</p><p>{私|わたし}は {毎週|まいしゅう} {日曜日|にちようび}の {夜|よる}、{国|くに}の {家族|かぞく}に でんわを かけます。シロは でんわで {私|わたし}の こえを {聞|き}く とき、いつも {元気|げんき}に なきます。{母|はは}は ときどき シロの しゃしんを {私|わたし}に おくって くれます。{私|わたし}は その しゃしんを {見|み}て、いつも うれしく なります。</p><p>{今年|ことし}の {八月|はちがつ}の {夏|なつ}やすみに 2{週間|しゅうかん} {国|くに}へ {帰|かえ}ります。{国|くに}へ {帰|かえ}って、{早|はや}く シロと こうえんを さんぽしたいです。</p></div>",
    questions: [
      {
        q: "シロは {今|いま}、だれと {住|す}んで いますか。",
        options: [
          "アンナさんと {住|す}んで います。",
          "アンナさんの お{父|とう}さんと {二人|ふたり}で {住|す}んで います。",
          "アンナさんの お{兄|にい}さんと {日本|にほん}に {住|す}んで います。",
          "お{父|とう}さんや お{母|かあ}さんたちと アンナさんの {国|くに}に {住|す}んで います。"
        ],
        answer: 3,
        exp: {
          pt: "Com quem Shiro está morando agora?",
          why: "O primeiro parágrafo diz: 「私は 今 日本に 一人で 住んで いますが、国に 父と 母と 兄が います。それから、白い いぬも います。」 ('Eu moro sozinha no Japão agora, mas no meu país estão meu pai, minha mãe e meu irmão mais velho. Além disso, há também um cachorro branco.'). Portanto, Shiro vive no país natal de Anna com o pai, a mãe e o irmão dela.",
          opts: [
            "「アンナさんと 住んで います」= 'Mora com Anna.' Errado: Anna mora sozinha no Japão (一人で 住んで います).",
            "「アンナさんの お父さんと 二人で 住んで います」= 'Mora só com o pai de Anna.' Errado: a mãe e o irmão mais velho também vivem lá (o pai apenas passeia com ele de manhã).",
            "「アンナさんの お兄さんと 日本に 住んで います」= 'Mora no Japão com o irmão de Anna.' Errado: a família e Shiro estão no país de origem.",
            "「お父さんや お母さんたちと アンナさんの 国に 住んで います」= 'Mora no país de Anna com o pai, a mãe e o irmão dela.' ✔ Correto."
          ]
        }
      },
      {
        q: "アンナさんは {八月|はちがつ}に {国|くに}へ {帰|かえ}って、{何|なに}を したいと {書|か}いて いますか。",
        options: [
          "シロと いっしょに はやく はしりたいです。",
          "シロと こうえんを さんぽしたいです。",
          "{家族|かぞく}に {日本|にほん}の おみやげを あげたいです。",
          "{毎週|まいしゅう} {日曜日|にちようび}に でんわを かけたいです。"
        ],
        answer: 1,
        exp: {
          pt: "Voltando para o seu país em agosto, o que Anna escreve que quer fazer?",
          why: "A última frase do texto diz: 「国へ 帰って、早く シロと こうえんを さんぽしたいです。」 ('Quero voltar para o meu país e logo passear pelo parque com o Shiro.').",
          opts: [
            "「シロと いっしょに はやく はしりたいです」= 'Quer correr rápido junto com Shiro.' Errado: o texto diz que Shiro já tem 10 anos e não corre rápido como antes.",
            "「シロと こうえんを さんぽしたいです」= 'Quer passear no parque com o Shiro.' ✔ Confere exatamente com a frase final.",
            "「家族に 日本の おみやげを あげたいです」= 'Quer dar lembrancinhas do Japão à família.' Errado: não é mencionado no texto.",
            "「毎週 日曜日に でんわを かけたいです」= 'Quer telefonar todo domingo.' Errado: telefonar todo domingo é o que ela já faz estando no Japão."
          ]
        }
      }
    ],
    exp: {
      pt: "Minha família e Shiro — Anna\nAgora eu moro sozinha no Japão, mas no meu país estão meu pai, minha mãe e meu irmão mais velho. Além disso, há também um cachorro branco. O nome dele é Shiro. Como Shiro já tem 10 anos, não consegue correr rápido. Mas ele gosta muito de passear e vai todas as manhãs ao parque próximo com meu pai.\nTodo domingo à noite, telefono para a minha família no meu país. Quando Shiro ouve a minha voz pelo telefone, ele sempre late animado. Minha mãe às vezes me manda fotos do Shiro. Eu sempre fico feliz ao ver essas fotos.\nNas férias de verão de agosto deste ano, vou voltar para o meu país por 2 semanas. Quero voltar logo para o meu país e passear no parque com o Shiro.",
      vocab: [
        ["{一人|ひとり}で", "sozinho(a)"],
        ["{住|す}んで います", "mora, está morando"],
        ["それから", "além disso, e depois"],
        ["さんぽ", "passeio a pé"],
        ["でんわを かけます", "fazer uma ligação telefônica"],
        ["こえ", "voz"],
        ["なきます", "latir / miar / cantar (animais)"],
        ["{夏|なつ}やすみ", "férias de verão"],
        ["2{週間|しゅうかん}", "2 semanas"]
      ],
      kanji: [
        { k: "父", read: "ちち (kun) ／ フ (on)", mean: "pai (próprio)", ex: "父（ちち）= meu pai" },
        { k: "母", read: "はは (kun) ／ ボ (on)", mean: "mãe (própria)", ex: "母（はは）= minha mãe" },
        { k: "白", read: "しろ(い) (kun) ／ ハク (on)", mean: "branco", ex: "白い いぬ（しろい いぬ）= cachorro branco" },
        { k: "聞", read: "き(く) (kun) ／ ブン (on)", mean: "ouvir, perguntar", ex: "聞きます（ききます）= ouvir" },
        { k: "週", read: "シュウ (on)", mean: "semana", ex: "2週間（にしゅうかん）= 2 semanas" }
      ]
    }
  },

  {
    id: "rm-005",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>はじめての りょうり</h4><p class=\"author\">リー</p><p>{私|わたし}は {国|くに}に いた とき、いつも {母|はは}が りょうりを {作|つく}りましたから、{自分|じぶん}で {作|つく}った ことが ありませんでした。{日本|にほん}へ {来|き}てから、{毎日|まいにち} {学校|がっこう}の しょくどうで {食|た}べたり、コンビニで おべんとうを {買|か}ったり しました。でも、{毎日|まいにち} {買|か}う のは お{金|かね}が たくさん かかりました。</p><p>ですから、{先月|せんげつ} {小|ちい}さい なべと かんたんな りょうりの {本|ほん}を {買|か}いました。{初|はじ}めて やさいを やいた ときは、すこし くろく なって、あまり おいしく ありませんでした。</p><p>その {後|あと}で、{日本|にほん}の {友|とも}だちの {田中|たなか}さんに おしえて もらいました。{今|いま}は カレーや チャーハンを {上手|じょうず}に {作|つく}る ことが できます。{今週|こんしゅう}の {日曜日|にちようび}、{田中|たなか}さんを {家|いえ}に よんで、{私|わたし}の カレーを {食|た}べて もらいたいです。</p></div>",
    questions: [
      {
        q: "リーさんは どうして {自分|じぶん}で りょうりを はじめましたか。",
        options: [
          "コンビニの おべんとうが おいしく ありませんでしたから。",
          "{毎日|まいにち} {買|か}う のは お{金|かね}が たくさん かかりましたから。",
          "{田中|たなか}さんが りょうりの {本|ほん}を くれましたから。",
          "{学校|がっこう}に しょくどうが ありませんでしたから。"
        ],
        answer: 1,
        exp: {
          pt: "Por que Lee passou a cozinhar por conta própria?",
          why: "O texto explica: 「でも、毎日 買う のは お金が たくさん かかりました。ですから、先月 小さい なべと かんたんな りょうりの 本を 買いました。」 ('Mas comprar todos os dias custava muito dinheiro. Por isso, no mês passado comprei uma panela pequena e um livro simples de culinária.').",
          opts: [
            "「コンビニの おべんとうが おいしく ありませんでしたから」= 'Porque o marmitex da loja de conveniência não era gostoso.' Errado: o problema citado foi o custo, não o sabor.",
            "「毎日 買う のは お金が たくさん かかりましたから」= 'Porque comprar todos os dias custava muito dinheiro.' ✔ Motivo exato dado no primeiro parágrafo.",
            "「田中さんが りょうりの 本を くれましたから」= 'Porque Tanaka deu o livro de culinária.' Errado: o próprio Lee comprou o livro; Tanaka ensinou depois.",
            "「学校に しょくどうが ありませんでしたから」= 'Porque a escola não tinha refeitório.' Errado: ele comia no refeitório da escola (学校の しょくどう)."
          ]
        }
      },
      {
        q: "この ぶんしょうと あって いる ものは どれですか。",
        options: [
          "リーさんは {今|いま}、カレーを {上手|じょうず}に {作|つく}る ことが できます。",
          "リーさんは {国|くに}で よく りょうりを {作|つく}りました。",
          "リーさんは {初|はじ}めて {作|つく}った やさいが とても おいしかったです。",
          "リーさんは {日曜日|にちようび}に {田中|たなか}さんの {家|いえ}へ {行|い}きます。"
        ],
        answer: 0,
        exp: {
          pt: "Qual alternativa está de acordo com o texto?",
          why: "No último parágrafo: 「今は カレーや チャーハンを 上手に 作る ことが できます。」 ('Agora consigo fazer curry e arroz frito bem.').",
          opts: [
            "「リーさんは 今、カレーを 上手に 作る ことが できます」= 'Agora Lee consegue fazer curry bem.' ✔ Exatamente o que diz o texto.",
            "「リーさんは 国で よく りょうりを 作りました」= 'Lee cozinhava muito em seu país.' Errado: lá a mãe dele sempre cozinhava e ele nunca tinha feito comida.",
            "「リーさんは 初めて 作った やさいが とても おいしかったです」= 'Os legumes que Lee fez pela primeira vez ficaram muito gostosos.' Errado: queimaram um pouco (くろく なって) e não ficaram muito gostosos.",
            "「リーさんは 日曜日に 田中さんの 家へ 行きます」= 'No domingo Lee vai à casa de Tanaka.' Errado: ele quer chamar Tanaka à SUA casa (田中さんを 家に よんで)."
          ]
        }
      }
    ],
    exp: {
      pt: "Cozinhando pela primeira vez — Lee\nQuando eu estava no meu país, minha mãe sempre cozinhava, então eu nunca tinha cozinhado sozinho. Depois que vim para o Japão, todos os dias comia no refeitório da escola ou comprava marmitas na loja de conveniência. Porém, comprar todo dia custava muito dinheiro.\nPor isso, no mês passado comprei uma panela pequena e um livro simples de culinária. Na primeira vez em que grelhei legumes, ficaram um pouco queimados (escuros) e não ficaram muito gostosos.\nDepois disso, meu amigo japonês Tanaka me ensinou. Agora consigo fazer curry e arroz frito bem. Neste domingo, quero convidar o Tanaka para a minha casa e fazê-lo provar o meu curry.",
      vocab: [
        ["りょうり", "culinária, comida preparada"],
        ["しょくどう", "refeitório"],
        ["おべんとう", "marmita (bentô)"],
        ["お{金|かね}が かかります", "custar dinheiro"],
        ["なべ", "panela"],
        ["やさい", "legumes, verduras"],
        ["やきます", "assar, grelhar"],
        ["おしえて もらいます", "receber ensinamento (alguém ensina)"],
        ["{上手|じょうず}（な）", "habilidoso, bom em algo"],
        ["よびます", "chamar, convidar"]
      ],
      kanji: [
        { k: "食", read: "た(べる) (kun) ／ ショク (on)", mean: "comer", ex: "食べます（たべます）= comer" },
        { k: "金", read: "かね (kun) ／ キン (on)", mean: "dinheiro, ouro", ex: "お金（おかね）= dinheiro" },
        { k: "本", read: "もと (kun) ／ ホン (on)", mean: "livro, origem", ex: "りょうりの 本（ほん）= livro de receitas" },
        { k: "上", read: "うえ (kun) ／ ジョウ (on)", mean: "em cima, superior", ex: "上手（じょうず）= habilidoso" },
        { k: "手", read: "て (kun) ／ シュ (on)", mean: "mão", ex: "上手（じょうず）= bom em algo" }
      ]
    }
  },

  {
    id: "rm-006",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>じてんしゃを {買|か}いました</h4><p class=\"author\">トム</p><p>{私|わたし}の アパートから {学校|がっこう}まで {歩|ある}いて 25{分|ふん}ぐらい かかります。{先週|せんしゅう}までは {毎朝|まいあさ} バスで {学校|がっこう}へ {行|い}って いました。でも、{朝|あさ}の バスは いつも {人|ひと}が {多|おお}いです。それから、{雨|あめ}の {日|ひ}は よく おくれます。</p><p>{今週|こんしゅう}の {水曜日|すいようび}に、{友|とも}だちと {駅|えき}の {近|ちか}くの じてんしゃやへ {行|い}きました。{新|あたら}しい じてんしゃは とても {高|たか}かったですから、{安|やす}くて きれいな {古|ふる}い じてんしゃを {買|か}いました。{色|いろ}は {青|あお}です。</p><p>{木曜日|もくようび}から じてんしゃで {学校|がっこう}へ {行|い}って います。10{分|ぷん}で つきますから、{朝|あさ} すこし {長|なが}く ねる ことが できます。{休|やす}みの {日|ひ}は じてんしゃで {川|かわ}の {近|ちか}くまで {行|い}きたいです。でも、{雨|あめ}の {日|ひ}は あぶないですから、バスに のります。</p></div>",
    questions: [
      {
        q: "トムさんは どうして {古|ふる}い じてんしゃを {買|か}いましたか。",
        options: [
          "{友|とも}だちが それが いいと {言|い}いましたから。",
          "{新|あたら}しい じてんしゃに {青|あお}い {色|いろ}が ありませんでしたから。",
          "{新|あたら}しい じてんしゃは {高|たか}かったですから。",
          "{古|ふる}い じてんしゃの ほうが はやく はしりますから。"
        ],
        answer: 2,
        exp: {
          pt: "Por que Tom comprou uma bicicleta usada (antiga)?",
          why: "No segundo parágrafo: 「新しい じてんしゃは とても 高かったですから、安くて きれいな 古い じてんしゃを 買いました。」 ('Como as bicicletas novas eram muito caras, comprei uma bicicleta usada barata e bem conservada.').",
          opts: [
            "「友だちが それが いいと 言いましたから」= 'Porque o amigo disse que aquela era boa.' Errado: o amigo foi junto, mas o texto não diz que ele escolheu.",
            "「新しい じてんしゃに 青い 色が ありませんでしたから」= 'Porque não havia bicicleta nova na cor azul.' Errado: o texto apenas menciona que a cor da bicicleta comprada é azul.",
            "「新しい じてんしゃは 高かったですから」= 'Porque a bicicleta nova era cara.' ✔ Motivo exato apresentado no texto.",
            "「古い じてんしゃの ほうが はやく はしりますから」= 'Porque a bicicleta antiga anda mais rápido.' Errado: não há nada disso no texto."
          ]
        }
      },
      {
        q: "{雨|あめ}の {日|ひ}、トムさんは どうやって {学校|がっこう}へ {行|い}きますか。",
        options: [
          "{歩|ある}いて {行|い}きます。",
          "{友|とも}だちの {車|くるま}で {行|い}きます。",
          "じてんしゃで {行|い}きます。",
          "バスで {行|い}きます。"
        ],
        answer: 3,
        exp: {
          pt: "Em dias de chuva, como Tom vai para a escola?",
          why: "A última frase do texto diz: 「でも、雨の 日は あぶないですから、バスに のります。」 ('Mas, em dias de chuva é perigoso, então pego o ônibus.').",
          opts: [
            "「歩いて 行きます」= 'Vai a pé.' Errado: a pé levaria cerca de 25 minutos; ele não diz que vai a pé na chuva.",
            "「友だちの 車で 行きます」= 'Vai no carro do amigo.' Errado: não mencionado no texto.",
            "「じてんしゃで 行きます」= 'Vai de bicicleta.' Errado: ele evita bicicleta na chuva porque é perigoso (あぶない).",
            "「バスで 行きます」= 'Vai de ônibus.' ✔ Confere com バスに のります na última frase."
          ]
        }
      }
    ],
    exp: {
      pt: "Comprei uma bicicleta — Tom\nDo meu apartamento até a escola leva cerca de 25 minutos a pé. Até a semana passada, eu ia para a escola de ônibus todas as manhãs. Mas o ônibus da manhã está sempre cheio de gente. Além disso, nos dias de chuva, atrasa com frequência.\nNesta quarta-feira, fui com um amigo a uma loja de bicicletas perto da estação. Como as bicicletas novas eram muito caras, comprei uma bicicleta usada, barata e bem conservada. A cor é azul.\nDesde quinta-feira estou indo para a escola de bicicleta. Como chego em 10 minutos, consigo dormir um pouco mais de manhã. Nos dias de folga, quero ir de bicicleta até perto do rio. Porém, em dias de chuva é perigoso, então pego o ônibus.",
      vocab: [
        ["じてんしゃ", "bicicleta"],
        ["かかります", "levar (tempo) / custar"],
        ["おくれます", "atrasar-se"],
        ["じてんしゃや", "loja de bicicletas"],
        ["きれい（な）", "bonito, limpo, bem conservado"],
        ["つきます", "chegar"],
        ["ねます", "dormir"],
        ["あぶない", "perigoso"],
        ["バスに のります", "pegar / andar de ônibus"]
      ],
      kanji: [
        { k: "多", read: "おお(い) (kun) ／ タ (on)", mean: "muito, numeroso", ex: "人が 多い（ひとが おおい）= muita gente" },
        { k: "新", read: "あたら(しい) (kun) ／ シン (on)", mean: "novo", ex: "新しい（あたらしい）= novo" },
        { k: "古", read: "ふる(い) (kun) ／ コ (on)", mean: "antigo, usado", ex: "古い（ふるい）= antigo, usado" },
        { k: "高", read: "たか(い) (kun) ／ コウ (on)", mean: "alto, caro", ex: "高かった（たかかった）= era caro" },
        { k: "安", read: "やす(い) (kun) ／ アン (on)", mean: "barato", ex: "安くて（やすくて）= barato e..." }
      ]
    }
  },

  {
    id: "rm-007",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{友|とも}だちの たんじょうび</h4><p class=\"author\">ソフィア</p><p>きのうは {友|とも}だちの ユキさんの たんじょうびでした。ユキさんは おちゃと {本|ほん}が {好|す}きですから、{私|わたし}は {木曜日|もくようび}に デパートへ プレゼントを {買|か}いに {行|い}きました。</p><p>デパートで きれいな {赤|あか}い カップを {見|み}つけました。でも、5,000{円|えん}でしたから、すこし {高|たか}かったです。それで、となりの {店|みせ}へ {行|い}きました。そこには {小|ちい}さくて かわいい {白|しろ}い カップが ありました。1,800{円|えん}でしたから、その カップと おいしい こうちゃを {買|か}いました。</p><p>きのうの {夜|よる}、{駅|えき}の {近|ちか}くの イタリア りょうりの レストランで ユキさんと {晩|ばん}ごはんを {食|た}べました。プレゼントを わたした とき、ユキさんは 「わあ、かわいいですね」と {言|い}って、とても よろこびました。</p></div>",
    questions: [
      {
        q: "ソフィアさんは {木曜日|もくようび}に {何|なに}を {買|か}いましたか。",
        options: [
          "{白|しろ}い カップと こうちゃを {買|か}いました。",
          "{赤|あか}い カップと こうちゃを {買|か}いました。",
          "{白|しろ}い カップと {本|ほん}を {買|か}いました。",
          "イタリア りょうりと こうちゃを {買|か}いました。"
        ],
        answer: 0,
        exp: {
          pt: "O que Sofia comprou na quinta-feira?",
          why: "No segundo parágrafo: 「そこには 小さくて かわいい 白い カップが ありました。1,800円でしたから、その カップと おいしい こうちゃを 買いました。」 ('Lá havia uma xícara branca pequena e fofa. Como custava 1.800 ienes, comprei essa xícara e um chá preto gostoso.').",
          opts: [
            "「白い カップと こうちゃを 買いました」= 'Comprou uma xícara branca e chá preto.' ✔ Exatamente o que está no texto.",
            "「赤い カップと こうちゃを 買いました」= 'Comprou uma xícara vermelha e chá preto.' Errado: ela não comprou a xícara vermelha porque era cara (5.000 ienes).",
            "「白い カップと 本を 買いました」= 'Comprou uma xícara branca e um livro.' Errado: Yuki gosta de livros, mas Sofia comprou chá preto (こうちゃ), não um livro.",
            "「イタリア りょうりと こうちゃを 買いました」= 'Comprou comida italiana e chá preto.' Errado: elas jantaram comida italiana ontem à noite, não foi o presente comprado na quinta."
          ]
        }
      },
      {
        q: "ソフィアさんは どうして {赤|あか}い カップを {買|か}いませんでしたか。",
        options: [
          "あまり きれいでは ありませんでしたから。",
          "ユキさんは {赤|あか}い {色|いろ}が {好|す}きでは ありませんから。",
          "{高|たか}かったですから。",
          "とても {大|おお}きかったですから。"
        ],
        answer: 2,
        exp: {
          pt: "Por que Sofia não comprou a xícara vermelha?",
          why: "O texto diz: 「デパートで きれいな 赤い カップを 見つけました。でも、5,000円でしたから、すこし 高かったです。」 ('Encontrei uma xícara vermelha bonita na loja de departamentos. Mas, como custava 5.000 ienes, era um pouco cara.').",
          opts: [
            "「あまり きれいでは ありませんでしたから」= 'Porque não era muito bonita.' Errado: o texto diz きれいな 赤い カップ ('xícara vermelha bonita').",
            "「ユキさんは 赤い 色が 好きでは ありませんから」= 'Porque Yuki não gosta da cor vermelha.' Errado: não há nada disso no texto.",
            "「高かったですから」= 'Porque era cara.' ✔ Custava 5.000 ienes (すこし 高かったです).",
            "「とても 大きかったですから」= 'Porque era muito grande.' Errado: o motivo não foi o tamanho, mas o preço."
          ]
        }
      }
    ],
    exp: {
      pt: "O aniversário da minha amiga — Sofia\nOntem foi aniversário da minha amiga Yuki. Como a Yuki gosta de chá e de livros, na quinta-feira fui à loja de departamentos comprar um presente.\nNa loja de departamentos encontrei uma xícara vermelha bonita. Porém, como custava 5.000 ienes, era um pouco cara. Então, fui à loja ao lado. Lá havia uma xícara branca pequena e fofa. Como custava 1.800 ienes, comprei essa xícara e um chá preto gostoso.\nOntem à noite, jantei com a Yuki num restaurante de comida italiana perto da estação. Quando entreguei o presente, a Yuki disse 'Nossa, que fofo!' e ficou muito feliz.",
      vocab: [
        ["たんじょうび", "aniversário"],
        ["デパート", "loja de departamentos"],
        ["{買|か}いに {行|い}きます", "ir comprar"],
        ["{見|み}つけます", "encontrar"],
        ["こうちゃ", "chá preto"],
        ["{晩|ばん}ごはん", "jantar"],
        ["わたします", "entregar"],
        ["よろこびます", "ficar alegre, gostar muito"]
      ],
      kanji: [
        { k: "友", read: "とも (kun) ／ ユウ (on)", mean: "amigo", ex: "友だち（ともだち）= amigo" },
        { k: "木", read: "き (kun) ／ モク (on)", mean: "árvore, quinta-feira", ex: "木曜日（もくようび）= quinta-feira" },
        { k: "赤", read: "あか(い) (kun) ／ セキ (on)", mean: "vermelho", ex: "赤い（あかい）= vermelho" },
        { k: "円", read: "エン (on)", mean: "iene (moeda japonesa)", ex: "5,000円（ごせんえん）= 5.000 ienes" },
        { k: "夜", read: "よる (kun) ／ ヤ (on)", mean: "noite", ex: "きのうの 夜（よる）= ontem à noite" }
      ]
    }
  },

  {
    id: "rm-008",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{私|わたし}の アルバイト</h4><p class=\"author\">タン</p><p>{私|わたし}は {大学|だいがく}の {学生|がくせい}です。{今|いま}、{駅|えき}の {前|まえ}の きっさてんで アルバイトを して います。{働|はたら}く のは 1{週間|しゅうかん}に 3{回|かい}で、{火曜日|かようび}と {木曜日|もくようび}と {土曜日|どようび}です。{火曜日|かようび}と {木曜日|もくようび}は {学校|がっこう}の {後|あと}で、{夕方|ゆうがた} 5{時|じ}から {夜|よる} 9{時|じ}まで {働|はたら}きます。</p><p>{土曜日|どようび}は {朝|あさ} 9{時|じ}から {午後|ごご} 2{時|じ}までです。{土曜日|どようび}の {午前|ごぜん}は おきゃくさんが とても {多|おお}いですから、いそがしくて つかれます。でも、{店|みせ}の {人|ひと}たちは みんな しんせつで、{土曜日|どようび}は おいしい ひるごはんを {作|つく}って くれます。ですから、アルバイトは とても {楽|たの}しいです。</p><p>{私|わたし}は {次|つぎ}の {冬|ふゆ}に {新|あたら}しい カメラを {買|か}って、{北|きた}の ほうへ りょこうに {行|い}きたいです。ですから、{今|いま} いっしょうけんめい {働|はたら}いて います。</p></div>",
    questions: [
      {
        q: "タンさんは どうして アルバイトを して いますか。",
        options: [
          "ひるごはんを {食|た}べたいですから。",
          "{日本語|にほんご}を べんきょうしたいですから。",
          "{大学|だいがく}の お{金|かね}を はらいたいですから。",
          "{新|あたら}しい カメラを {買|か}って、りょこうに {行|い}きたいですから。"
        ],
        answer: 3,
        exp: {
          pt: "Por que Tan está fazendo trabalho de meio período (arubaito)?",
          why: "No último parágrafo: 「私は 次の 冬に 新しい カメラを 買って、北の ほうへ りょこうに 行きたいです。ですから、今 いっしょうけんめい 働いて います。」 ('No próximo inverno, quero comprar uma câmera nova e ir viajar para o norte. Por isso, estou trabalhando com empenho agora.').",
          opts: [
            "「ひるごはんを 食べたいですから」= 'Porque quer comer almoço.' Errado: ele ganha almoço aos sábados como benefício, mas esse não é o motivo de trabalhar.",
            "「日本語を べんきょうしたいですから」= 'Porque quer estudar japonês.' Errado: não mencionado no texto.",
            "「大学の お金を はらいたいですから」= 'Porque quer pagar a faculdade.' Errado: não mencionado no texto.",
            "「新しい カメラを 買って、りょこうに 行きたいですから」= 'Porque quer comprar uma câmera nova e viajar.' ✔ Motivo exato dado no último parágrafo."
          ]
        }
      },
      {
        q: "タンさんの アルバイトに ついて、あって いる ものは どれですか。",
        options: [
          "{毎日|まいにち} {駅|えき}の {前|まえ}の きっさてんで {働|はたら}きます。",
          "{土曜日|どようび}は {朝|あさ} 9{時|じ}から 5{時間|じかん} {働|はたら}きます。",
          "{火曜日|かようび}の {午前|ごぜん}は おきゃくさんが とても {多|おお}いです。",
          "{木曜日|もくようび}は {店|みせ}で ひるごはんを もらいます。"
        ],
        answer: 1,
        exp: {
          pt: "Sobre o trabalho de meio período de Tan, qual alternativa está correta?",
          why: "O texto informa: 「土曜日は 朝 9時から 午後 2時までです。」 ('Aos sábados é das 9h da manhã às 2h da tarde.'). Das 9h às 14h são exatamente 5 horas (5時間).",
          opts: [
            "「毎日 駅の 前の きっさてんで 働きます」= 'Trabalha todos os dias na cafeteria em frente à estação.' Errado: trabalha 3 dias por semana (terça, quinta e sábado).",
            "「土曜日は 朝 9時から 5時間 働きます」= 'Aos sábados trabalha 5 horas a partir das 9h da manhã.' ✔ Das 9h às 14h = 5 horas.",
            "「火曜日の 午前は おきゃくさんが とても 多いです」= 'Na terça de manhã há muitos clientes.' Errado: isso é no sábado de manhã (土曜日の 午前), e na terça ele só trabalha a partir das 17h.",
            "「木曜日は 店で ひるごはんを もらいます」= 'Na quinta recebe almoço na loja.' Errado: ele ganha almoço aos sábados (土曜日は 店の 人が おいしい ひるごはんを 作って くれます)."
          ]
        }
      }
    ],
    exp: {
      pt: "Meu trabalho de meio período — Tan\nEu sou estudante universitário. Agora estou trabalhando meio período numa cafeteria em frente à estação. Trabalho 3 vezes por semana: terça, quinta e sábado. Às terças e quintas, trabalho depois da escola, das 5h da tarde às 9h da noite.\nAos sábados é das 9h da manhã às 2h da tarde. No sábado de manhã há muitos clientes, então é corrido e cansa. Mas o pessoal da loja é todo muito gentil, e aos sábados eles fazem um almoço gostoso para mim. Por isso, o trabalho de meio período é muito agradável.\nNo próximo inverno, quero comprar uma câmera nova e ir viajar para a região norte. Por isso, estou trabalhando com todo empenho agora.",
      vocab: [
        ["アルバイト", "trabalho de meio período"],
        ["きっさてん", "cafeteria"],
        ["{働|はたら}きます", "trabalhar"],
        ["おきゃくさん", "cliente"],
        ["いそがしい", "ocupado, corrido"],
        ["ひるごはん", "almoço"],
        ["{北|きた}の ほう", "região norte, lado norte"],
        ["いっしょうけんめい", "com muito empenho, dando o máximo"]
      ],
      kanji: [
        { k: "大", read: "おお(きい) (kun) ／ ダイ (on)", mean: "grande", ex: "大学（だいがく）= universidade" },
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudo, aprender", ex: "学生（がくせい）= estudante" },
        { k: "火", read: "ひ (kun) ／ カ (on)", mean: "fogo, terça-feira", ex: "火曜日（かようび）= terça-feira" },
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午前（ごぜん）= manhã / 午後（ごご）= tarde" },
        { k: "北", read: "きた (kun) ／ ホク (on)", mean: "norte", ex: "北（きた）= norte" }
      ]
    }
  },

  {
    id: "rm-009",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>かぜを ひきました</h4><p class=\"author\">カルロス</p><p>{先週|せんしゅう}の {火曜日|かようび}の {朝|あさ}、{私|わたし}は あたまが いたくて、ねつも ありました。それで、{学校|がっこう}に でんわを かけて、{学校|がっこう}を {休|やす}みました。{午前|ごぜん} 10{時|じ}ごろ {家|いえ}の {近|ちか}くの びょういんへ {行|い}きました。おいしゃさんは 「かぜですね。ごはんの {後|あと}で この くすりを {飲|の}んで、{今日|きょう}は ゆっくり {休|やす}んで ください」と {言|い}いました。</p><p>{午後|ごご}、{友|とも}だちの ケンさんが {私|わたし}の へやへ {来|き}て くれました。ケンさんは りんごと オレンジ ジュースを {持|も}って {来|き}ました。とても うれしかったです。</p><p>{私|わたし}は くすりを {飲|の}んで、{火曜日|かようび}と {水曜日|すいようび}は ずっと へやで ねました。{木曜日|もくようび}の {朝|あさ}、もう {元気|げんき}に なりましたから、{学校|がっこう}へ {行|い}きました。</p></div>",
    questions: [
      {
        q: "カルロスさんは {火曜日|かようび}の {午前|ごぜん}、{何|なに}を しましたか。",
        options: [
          "{学校|がっこう}へ {行|い}ってから、びょういんへ {行|い}きました。",
          "{学校|がっこう}に でんわを かけて、びょういんへ {行|い}きました。",
          "ケンさんと りんごと ジュースを {買|か}いに {行|い}きました。",
          "{家|いえ}で ケンさんと {昼|ひる}ごはんを {食|た}べました。"
        ],
        answer: 1,
        exp: {
          pt: "O que Carlos fez na terça-feira de manhã?",
          why: "No primeiro parágrafo: 「それで、学校に でんわを かけて、学校を 休みました。午前 10時ごろ 家の 近くの びょういんへ 行きました。」 ('Por isso, telefonei para a escola e faltei à aula. Por volta das 10h da manhã, fui ao hospital perto de casa.').",
          opts: [
            "「学校へ 行ってから、びょういんへ 行きました」= 'Foi à escola e depois ao hospital.' Errado: ele faltou à escola (学校を 休みました).",
            "「学校に でんわを かけて、びょういんへ 行きました」= 'Telefonou para a escola e foi ao hospital.' ✔ Exatamente o que fez na terça de manhã.",
            "「ケンさんと りんごと ジュースを 買いに 行きました」= 'Foi comprar maçãs e suco com Ken.' Errado: Ken trouxe maçãs e suco à tarde (午後) para o quarto de Carlos.",
            "「家で ケンさんと 昼ごはんを 食べました」= 'Almoçou com Ken em casa.' Errado: o texto não diz que almoçaram juntos."
          ]
        }
      },
      {
        q: "カルロスさんは いつ {学校|がっこう}へ {行|い}きましたか。",
        options: [
          "{火曜日|かようび}の {午後|ごご}に {行|い}きました。",
          "{水曜日|すいようび}の {朝|あさ}に {行|い}きました。",
          "{木曜日|もくようび}の {朝|あさ}に {行|い}きました。",
          "{金曜日|きんようび}の {朝|あさ}に {行|い}きました。"
        ],
        answer: 2,
        exp: {
          pt: "Quando Carlos voltou a ir à escola?",
          why: "No último parágrafo: 「火曜日と 水曜日は ずっと へやで ねました。木曜日の 朝、もう 元気に なりましたから、学校へ 行きました。」 ('Na terça e na quarta dormi o tempo todo no quarto. Na quinta-feira de manhã já fiquei bem, então fui para a escola.').",
          opts: [
            "「火曜日の 午後に 行きました」= 'Foi na terça à tarde.' Errado: na terça ficou em casa e Ken veio visitá-lo.",
            "「水曜日の 朝に 行きました」= 'Foi na quarta de manhã.' Errado: na quarta também dormiu o tempo todo no quarto.",
            "「木曜日の 朝に 行きました」= 'Foi na quinta de manhã.' ✔ Ficou bem na quinta de manhã e foi à escola.",
            "「金曜日の 朝に 行きました」= 'Foi na sexta de manhã.' Errado: sexta-feira nem é mencionada."
          ]
        }
      }
    ],
    exp: {
      pt: "Peguei um resfriado — Carlos\nNa manhã de terça-feira passada, eu estava com dor de cabeça e também tinha febre. Por isso, telefonei para a escola e faltei à aula. Por volta das 10h da manhã, fui ao hospital perto de casa. O médico disse: 'É um resfriado. Tome este remédio depois das refeições e descanse bem hoje.'\nÀ tarde, meu amigo Ken veio até o meu quarto. Ken trouxe maçãs e suco de laranja. Fiquei muito feliz.\nEu tomei o remédio e na terça e na quarta dormi o tempo todo no quarto. Na manhã de quinta-feira já estava bem de novo, então fui para a escola.",
      vocab: [
        ["かぜを ひきます", "pegar um resfriado"],
        ["あたまが いたい", "estar com dor de cabeça"],
        ["ねつが あります", "estar com febre"],
        ["びょういん", "hospital, clínica"],
        ["おいしゃさん", "médico(a)"],
        ["くすりを {飲|の}みます", "tomar remédio (em japonês usa-se 飲む)"],
        ["{持|も}って {来|き}ます", "trazer"],
        ["ずっと", "o tempo todo, continuamente"],
        ["{元気|げんき}に なります", "ficar bem, recuperar a saúde"]
      ],
      kanji: [
        { k: "休", read: "やす(む) (kun) ／ キュウ (on)", mean: "descansar, faltar", ex: "学校を 休みました（やすみました）= faltou à escola" },
        { k: "飲", read: "の(む) (kun) ／ イン (on)", mean: "beber, tomar (remédio)", ex: "くすりを 飲んで（のんで）= tomando remédio" },
        { k: "水", read: "みず (kun) ／ スイ (on)", mean: "água, quarta-feira", ex: "水曜日（すいようび）= quarta-feira" },
        { k: "元", read: "もと (kun) ／ ゲン (on)", mean: "origem, saúde", ex: "元気（げんき）= saudável, animado" },
        { k: "気", read: "キ (on)", mean: "espírito, ar, energia", ex: "元気（げんき）= bem, disposto" }
      ]
    }
  },

  {
    id: "rm-010",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>としょかんの {本|ほん}</h4><p class=\"author\">ミン</p><p>{私|わたし}は {本|ほん}を {読|よ}む のが {大好|だいす}きです。{先週|せんしゅう}の {月曜日|げつようび}、{町|まち}の としょかんで {本|ほん}を 2さつ かりました。{一|ひと}つは かんたんな ものがたりの {本|ほん}で、もう {一|ひと}つは {日本|にほん}の まちの しゃしんの {本|ほん}です。この としょかんでは、{本|ほん}を 2{週間|しゅうかん} かりる ことが できます。</p><p>ものがたりの {本|ほん}は とても おもしろかったです。{私|わたし}は {毎日|まいにち} {学校|がっこう}へ {行|い}く {電車|でんしゃ}の {中|なか}で {読|よ}みました。{四日|よっか}で ぜんぶ {読|よ}みました。</p><p>しゃしんの {本|ほん}には しらない ことばが たくさん あります。ですから、{土曜日|どようび}と {日曜日|にちようび}に {家|いえ}で じしょを つかいながら すこしずつ {読|よ}みました。まだ ぜんぶ {読|よ}んで いませんから、{来週|らいしゅう}の {月曜日|げつようび}に 2さつ いっしょに かえします。</p></div>",
    questions: [
      {
        q: "ミンさんは どこで ものがたりの {本|ほん}を {読|よ}みましたか。",
        options: [
          "{電車|でんしゃ}の {中|なか}で {読|よ}みました。",
          "としょかんの {中|なか}で {読|よ}みました。",
          "{家|いえ}で じしょを つかいながら {読|よ}みました。",
          "{学校|がっこう}の きょうしつで {読|よ}みました。"
        ],
        answer: 0,
        exp: {
          pt: "Onde Min leu o livro de histórias?",
          why: "No segundo parágrafo: 「ものがたりの 本は とても おもしろかったです。私は 毎日 学校へ 行く 電車の 中で 読みました。」 ('O livro de histórias era muito interessante. Eu o li todos os dias dentro do trem indo para a escola.').",
          opts: [
            "「電車の 中で 読みました」= 'Leu dentro do trem.' ✔ Exatamente o que diz o segundo parágrafo.",
            "「としょかんの 中で 読みました」= 'Leu dentro da biblioteca.' Errado: ela pegou emprestado na biblioteca, mas leu no trem.",
            "「家で じしょを つかいながら 読みました」= 'Leu em casa usando o dicionário.' Errado: esse foi o livro de fotos (しゃしんの 本), no fim de semana.",
            "「学校の きょうしつで 読みました」= 'Leu na sala de aula da escola.' Errado: leu no trem a caminho da escola, não na sala de aula."
          ]
        }
      },
      {
        q: "ミンさんは どうして {来週|らいしゅう}の {月曜日|げつようび}に {本|ほん}を かえしますか。",
        options: [
          "{今週|こんしゅう}は としょかんが {休|やす}みですから。",
          "ものがたりの {本|ほん}が まだ おわって いませんから。",
          "としょかんは {月曜日|げつようび}だけ あいて いますから。",
          "しゃしんの {本|ほん}を まだ ぜんぶ {読|よ}んで いませんから。"
        ],
        answer: 3,
        exp: {
          pt: "Por que Min vai devolver os livros na segunda-feira da semana que vem?",
          why: "Na última frase: 「まだ ぜんぶ 読んで いませんから、来週の 月曜日に 2さつ いっしょに かえします。」 ('Como ainda não li tudo [do livro de fotos], vou devolver os 2 volumes juntos na segunda-feira da próxima semana.').",
          opts: [
            "「今週は としょかんが 休みですから」= 'Porque a biblioteca está fechada esta semana.' Errado: não há essa informação no texto.",
            "「ものがたりの 本が まだ おわって いませんから」= 'Porque o livro de histórias ainda não terminou.' Errado: ela terminou o livro de histórias em 4 dias (4日で ぜんぶ 読みました).",
            "「としょかんは 月曜日だけ あいて いますから」= 'Porque a biblioteca só abre às segundas.' Errado: o prazo de empréstimo é de 2 semanas (da segunda passada até a próxima segunda).",
            "「しゃしんの 本を まだ ぜんぶ 読んで いませんから」= 'Porque ainda não terminou de ler o livro de fotos.' ✔ Exatamente o motivo dado no final."
          ]
        }
      }
    ],
    exp: {
      pt: "O livro da biblioteca — Min\nEu adoro ler livros. Na segunda-feira passada, peguei 2 livros emprestados na biblioteca da cidade. Um é um livro de histórias simples e o outro é um livro de fotos de cidades do Japão. Nesta biblioteca, pode-se pegar livros emprestados por 2 semanas.\nO livro de histórias era muito interessante. Eu o li todos os dias dentro do trem indo para a escola. Li tudo em 4 dias.\nO livro de fotos tem muitas palavras que eu não conheço. Por isso, no sábado e no domingo li aos poucos em casa usando o dicionário. Como ainda não li tudo, vou devolver os 2 livros juntos na segunda-feira da semana que vem.",
      vocab: [
        ["{大好|だいす}き（な）", "gostar muito, adorar"],
        ["2さつ", "2 volumes / 2 livros (contador さつ)"],
        ["かります", "pegar emprestado"],
        ["ものがたり", "história, conto"],
        ["おもしろい", "interessante, divertido"],
        ["{四日|よっか}", "4 dias / dia 4"],
        ["じしょ", "dicionário"],
        ["すこしずつ", "aos poucos"],
        ["かえします", "devolver"]
      ],
      kanji: [
        { k: "月", read: "つき (kun) ／ ゲツ・ガツ (on)", mean: "lua, mês, segunda-feira", ex: "月曜日（げつようび）= segunda-feira" },
        { k: "電", read: "デン (on)", mean: "eletricidade", ex: "電車（でんしゃ）= trem" },
        { k: "車", read: "くるま (kun) ／ シャ (on)", mean: "carro, veículo", ex: "電車（でんしゃ）= trem" },
        { k: "中", read: "なか (kun) ／ チュウ (on)", mean: "dentro, meio", ex: "電車の 中（なか）= dentro do trem" },
        { k: "来", read: "く(る) (kun) ／ ライ (on)", mean: "vir, próximo", ex: "来週（らいしゅう）= próxima semana" }
      ]
    }
  },

  {
    id: "rm-011",
    type: "reading_mid",
    passage: "<div class=\"essay\"><h4>{夏|なつ}の うみ</h4><p class=\"author\">エマ</p><p>{私|わたし}の {国|くに}には {山|やま}が たくさん ありますが、うみが ありません。ですから、{私|わたし}は ずっと {日本|にほん}の うみを {見|み}たかったです。{先週|せんしゅう}の {日曜日|にちようび}、クラスの {友|とも}だちと バスで うみへ {行|い}きました。</p><p>その {日|ひ}は とても あつくて、うみの {水|みず}が {青|あお}くて きれいでした。{友|とも}だちは みんな たくさん およぎましたが、{私|わたし}は およぐ のが {下手|へた}です。ですから、あまり {遠|とお}くまで およがないで、うみの {近|ちか}くで あそんだり、しゃしんを とったり しました。</p><p>ひるごろ、{近|ちか}くの {小|ちい}さい {店|みせ}で つめたい そばと アイスを {食|た}べました。{帰|かえ}る {前|まえ}に、みんなで {赤|あか}い {夕方|ゆうがた}の {空|そら}を {見|み}ました。とても きれいで、とても いい {一日|いちにち}に なりました。</p></div>",
    questions: [
      {
        q: "エマさんは どうして {日本|にほん}の うみへ {行|い}きたかったですか。",
        options: [
          "およぐ のが とても {上手|じょうず}ですから。",
          "つめたい そばを {食|た}べたかったですから。",
          "{自分|じぶん}の {国|くに}に うみが ありませんから。",
          "{友|とも}だちが バスで {行|い}きましょうと {言|い}いましたから。"
        ],
        answer: 2,
        exp: {
          pt: "Por que Emma queria ir ao mar no Japão?",
          why: "Logo nas duas primeiras frases: 「私の 国には 山が たくさん ありますが、うみが ありません。ですから、私は ずっと 日本の うみを 見たかったです。」 ('No meu país há muitas montanhas, mas não há mar. Por isso, eu sempre quis ver o mar do Japão.').",
          opts: [
            "「およぐ のが とても 上手ですから」= 'Porque sabe nadar muito bem.' Errado: ela diz exatamente o oposto — およぐ のが 下手です ('sou ruim em nadar').",
            "「つめたい そばを 食べたかったですから」= 'Porque queria comer soba gelado.' Errado: ela comeu soba lá ao meio-dia, mas não foi o motivo de querer ir ao mar.",
            "「自分の 国に うみが ありませんから」= 'Porque não há mar no país dela.' ✔ Motivo exato dado no início da redação.",
            "「友だちが バスで 行きましょうと 言いましたから」= 'Porque os amigos disseram vamos de ônibus.' Errado: o texto não diz isso."
          ]
        }
      },
      {
        q: "エマさんは うみで {何|なに}を しましたか。",
        options: [
          "うみの {近|ちか}くで あそんだり、しゃしんを とったり しました。",
          "{友|とも}だちと {遠|とお}くまで たくさん およぎました。",
          "{家|いえ}から {持|も}って {行|い}った おべんとうを {食|た}べました。",
          "{山|やま}の {上|うえ}から {夕方|ゆうがた}の {空|そら}を {見|み}ました。"
        ],
        answer: 0,
        exp: {
          pt: "O que Emma fez na praia (no mar)?",
          why: "No segundo parágrafo: 「ですから、あまり 遠くまで およがないで、うみの 近くで あそんだり、しゃしんを とったり しました。」 ('Por isso, sem nadar muito para longe, brinquei perto da água e tirei fotos.').",
          opts: [
            "「うみの 近くで あそんだり、しゃしんを とったり しました」= 'Brincou perto do mar e tirou fotos.' ✔ Exatamente o que o texto descreve.",
            "「友だちと 遠くまで たくさん およぎました」= 'Nadou bastante até longe com os amigos.' Errado: os amigos nadaram bastante, mas Emma não nadou para longe porque não sabe nadar bem.",
            "「家から 持って 行った おべんとうを 食べました」= 'Comeu a marmita que levou de casa.' Errado: eles comeram soba gelado e sorvete numa lojinha perto da praia.",
            "「山の 上から 夕方の 空を 見ました」= 'Viu o céu do entardecer do alto da montanha.' Errado: viram o céu do entardecer na praia antes de voltar."
          ]
        }
      }
    ],
    exp: {
      pt: "O mar no verão — Emma\nNo meu país há muitas montanhas, mas não há mar. Por isso, eu sempre quis ver o mar do Japão. No domingo passado, fui ao mar de ônibus com os amigos da turma.\nNaquele dia estava muito calor e a água do mar estava azul e limpa. Todos os meus amigos nadaram bastante, mas eu não sei nadar bem. Por isso, sem nadar muito para longe, brinquei perto da praia e tirei fotos.\nPor volta do meio-dia, comemos soba gelado e sorvete numa lojinha próxima. Antes de voltar, vimos juntos o céu vermelho do entardecer. Estava muito bonito e se tornou um dia maravilhoso.",
      vocab: [
        ["うみ", "mar, praia"],
        ["あつい", "quente (clima)"],
        ["およぎます", "nadar"],
        ["{下手|へた}（な）", "ruim em algo, sem habilidade"],
        ["〜ないで", "sem fazer ~"],
        ["あそびます", "brincar, divertir-se"],
        ["つめたい", "gelado, frio (comida/bebida/toque)"],
        ["そば", "macarrão soba"],
        ["{夕方|ゆうがた}", "fim de tarde, entardecer"],
        ["{一日|いちにち}", "um dia (inteiro)"]
      ],
      kanji: [
        { k: "夏", read: "なつ (kun) ／ カ (on)", mean: "verão", ex: "夏の うみ（なつの うみ）= mar no verão" },
        { k: "国", read: "くに (kun) ／ コク (on)", mean: "país", ex: "私の 国（くに）= meu país" },
        { k: "下", read: "した (kun) ／ カ・ゲ (on)", mean: "embaixo, inferior", ex: "下手（へた）= ruim em algo" },
        { k: "遠", read: "とお(い) (kun) ／ エン (on)", mean: "longe", ex: "遠くまで（とおくまで）= até longe" },
        { k: "空", read: "そら (kun) ／ クウ (on)", mean: "céu", ex: "夕方の 空（そら）= céu do entardecer" }
      ]
    }
  },

  // =========================================================================
  // もんだい6 — info_search (9 itens: is-001 … is-009)
  // =========================================================================
  {
    id: "is-001",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>さくら {日本語|にほんご} クラスの おしらせ</h4><p>{場所|ばしょ}：さくら センター 2{階|かい}</p><table><thead><tr><th>クラス</th><th>{曜日|ようび}</th><th>{時間|じかん}</th><th>1か{月|げつ}の お{金|かね}</th></tr></thead><tbody><tr><td>Aクラス</td><td>{火|か}・{木|もく}</td><td>18:00〜19:30</td><td>4,000{円|えん}</td></tr><tr><td>Bクラス</td><td>{月|げつ}・{水|すい}</td><td>18:00〜19:30</td><td>2,500{円|えん}</td></tr><tr><td>Cクラス</td><td>{火|か}・{木|もく}</td><td>18:30〜20:00</td><td>2,500{円|えん}</td></tr><tr><td>Dクラス</td><td>{火|か}・{金|きん}</td><td>10:00〜11:30</td><td>2,000{円|えん}</td></tr></tbody></table><p>※ {本|ほん}の お{金|かね}は いりません。</p></div>",
    questions: [
      {
        q: "パクさんは {月曜日|げつようび}と {水曜日|すいようび}は アルバイトが あります。{夕方|ゆうがた} 6{時|じ}の {後|あと}で べんきょうしたいです。お{金|かね}は 1か{月|げつ} 3,000{円|えん}までが いいです。パクさんは どの クラスが いいですか。",
        options: [
          "Aクラス",
          "Bクラス",
          "Cクラス",
          "Dクラス"
        ],
        answer: 2,
        exp: {
          pt: "Pak tem trabalho de meio período às segundas e quartas. Quer estudar depois das 18h (6h da tarde). De preço, prefere até 3.000 ienes por mês. Qual turma é a ideal para Pak?",
          why: "Cruzando as 3 condições de Pak: (1) não pode segunda nem quarta (月・水); (2) precisa ser depois das 18h; (3) mensalidade de até 3.000 ienes. Apenas o Cクラス (terça e quinta, 18:30–20:00, 2.500 ienes) atende a todas as condições.",
          opts: [
            "Aクラス (ter/qui, 18:00–19:30, 4.000 ienes): dias e horário servem, mas custa 4.000 ienes (passa do limite de 3.000 ienes).",
            "Bクラス (seg/qua, 18:00–19:30, 2.500 ienes): preço e horário servem, mas cai na segunda e quarta, quando Pak tem arubaito.",
            "Cクラス (ter/qui, 18:30–20:00, 2.500 ienes): terça e quinta (sem arubaito), depois das 18h e até 3.000 ienes. ✔",
            "Dクラス (ter/sex, 10:00–11:30, 2.000 ienes): dias e preço servem, mas é de manhã (10:00–11:30), não depois das 18h."
          ]
        }
      }
    ],
    exp: {
      pt: "Aviso — Turmas de Japonês Sakura\nLocal: Centro Sakura, 2º andar\n• Turma A: ter/qui | 18:00–19:30 | 4.000 ienes/mês\n• Turma B: seg/qua | 18:00–19:30 | 2.500 ienes/mês\n• Turma C: ter/qui | 18:30–20:00 | 2.500 ienes/mês\n• Turma D: ter/sex | 10:00–11:30 | 2.000 ienes/mês\n※ Não precisa pagar pelo livro.",
      vocab: [
        ["{場所|ばしょ}", "local, lugar"],
        ["2{階|かい}", "2º andar"],
        ["{曜日|ようび}", "dia da semana"],
        ["1か{月|げつ}", "1 mês"],
        ["いりません", "não precisa, não é necessário"],
        ["〜まで", "até ~"]
      ],
      kanji: [
        { k: "曜", read: "ヨウ (on)", mean: "dia da semana", ex: "曜日（ようび）= dia da semana" },
        { k: "時", read: "とき (kun) ／ ジ (on)", mean: "hora, tempo", ex: "時間（じかん）= horário, tempo" },
        { k: "間", read: "あいだ (kun) ／ カン (on)", mean: "intervalo, entre", ex: "時間（じかん）= tempo" },
        { k: "後", read: "あと・うし(ろ) (kun) ／ ゴ (on)", mean: "depois, atrás", ex: "6時の 後で（あとで）= depois das 6h" }
      ]
    }
  },

  {
    id: "is-002",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>レストラン「みどり」 ランチ メニュー</h4><p>{時間|じかん}：11:00〜14:00</p><table><thead><tr><th>セット</th><th>{食|た}べもの</th><th>{飲|の}みもの</th><th>ねだん</th></tr></thead><tbody><tr><td>Aセット</td><td>にくと やさい</td><td>コーヒー</td><td>850{円|えん}</td></tr><tr><td>Bセット</td><td>{魚|さかな}と ごはん</td><td>おちゃ</td><td>950{円|えん}</td></tr><tr><td>Cセット</td><td>やさい パスタ</td><td>なし</td><td>750{円|えん}</td></tr><tr><td>Dセット</td><td>{魚|さかな} サンド</td><td>ジュース</td><td>1,050{円|えん}</td></tr></tbody></table><p>※ 12{時|じ}までに {店|みせ}へ {入|はい}った {人|ひと}は、ぜんぶ 100{円|えん} {安|やす}く なります。</p></div>",
    questions: [
      {
        q: "マリアさんは にくを {食|た}べません。{飲|の}みものも {飲|の}みたいです。11{時|じ}{半|はん}に {店|みせ}へ {入|はい}ります。お{金|かね}は 900{円|えん} あります。どの セットが いいですか。",
        options: [
          "Aセット",
          "Bセット",
          "Cセット",
          "Dセット"
        ],
        answer: 1,
        exp: {
          pt: "Maria não come carne. Também quer beber uma bebida. Ela entra no restaurante às 11h30. Tem 900 ienes. Qual combinado é o ideal?",
          why: "Como Maria entra às 11h30 (antes das 12h), ganha 100 ienes de desconto pela nota no rodapé! Cruzando as condições: sem carne, com bebida, e preço com desconto até 900 ienes. O Bセット (peixe e arroz + chá) custa 950 − 100 = 850 ienes, atendendo a tudo.",
          opts: [
            "Aセット (carne e legumes + café, 850 → 750 ienes): tem carne (にく), e Maria não come carne.",
            "Bセット (peixe e arroz + chá, 950 → 850 ienes com desconto antes das 12h): sem carne, com bebida e cabe nos 900 ienes! ✔",
            "Cセット (macarrão de legumes, sem bebida, 750 → 650 ienes): não tem bebida (なし).",
            "Dセット (sanduíche de peixe + suco, 1.050 → 950 ienes com desconto): mesmo com 100 ienes de desconto fica 950 ienes, passando dos 900 ienes que ela tem."
          ]
        }
      }
    ],
    exp: {
      pt: "Restaurante 'Midori' — Cardápio de Almoço\nHorário: 11:00–14:00\n• Set A: carne e legumes | café | 850 ienes\n• Set B: peixe e arroz | chá | 950 ienes\n• Set C: macarrão de legumes | sem bebida | 750 ienes\n• Set D: sanduíche de peixe | suco | 1.050 ienes\n※ Para quem entrar na loja até as 12h, tudo fica 100 ienes mais barato.",
      vocab: [
        ["ランチ", "almoço (menu executivo)"],
        ["ねだん", "preço"],
        ["にく", "carne"],
        ["{魚|さかな}", "peixe"],
        ["なし", "nenhum, sem"],
        ["ぜんぶ", "tudo, todos"],
        ["{安|やす}く なります", "ficar mais barato"]
      ],
      kanji: [
        { k: "魚", read: "さかな (kun) ／ ギョ (on)", mean: "peixe", ex: "魚（さかな）= peixe" },
        { k: "入", read: "はい(る) (kun) ／ ニュウ (on)", mean: "entrar", ex: "店へ 入ります（はいります）= entrar na loja" },
        { k: "半", read: "ハン (on)", mean: "metade, meia (hora)", ex: "11時半（じゅういちじはん）= 11h30" },
        { k: "百", read: "ヒャク (on)", mean: "cem", ex: "100円（ひゃくえん）= 100 ienes" }
      ]
    }
  },

  {
    id: "is-003",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>あおば {駅|えき} → {山|やま}の こうえん バス</h4><p>のりば：{北口|きたぐち} 2ばん</p><table><thead><tr><th>バス</th><th>{駅|えき}を {出|で}る {時間|じかん}</th><th>こうえんに つく {時間|じかん}</th><th>はしる {日|ひ}</th></tr></thead><tbody><tr><td>1ばん</td><td>9:30</td><td>10:15</td><td>{毎日|まいにち}</td></tr><tr><td>2ばん</td><td>9:50</td><td>10:35</td><td>{月|げつ}〜{金|きん}だけ</td></tr><tr><td>3ばん</td><td>10:05</td><td>10:50</td><td>{土|ど}・{日|にち}だけ</td></tr><tr><td>4ばん</td><td>10:25</td><td>11:10</td><td>{毎日|まいにち}</td></tr></tbody></table><p>※ お{金|かね}は どれも 300{円|えん}です。</p></div>",
    questions: [
      {
        q: "ヤンさんは {日曜日|にちようび}の {午前|ごぜん} 11{時|じ}までに {山|やま}の こうえんへ {行|い}きたいです。あおば {駅|えき}に 9{時|じ}40{分|ぷん}に つきます。どの バスに のりますか。",
        options: [
          "1ばん",
          "2ばん",
          "3ばん",
          "4ばん"
        ],
        answer: 2,
        exp: {
          pt: "Yan quer ir ao Parque da Montanha até as 11h da manhã de domingo. Ele chega à estação Aoba às 9h40. Qual ônibus ele vai pegar?",
          why: "Condições: (1) dia = domingo (日); (2) saída da estação depois das 9:40; (3) chegada ao parque até as 11:00. Apenas o ônibus 3ばん (sai 10:05, chega 10:50, circula sábados e domingos) cumpre as 3 condições.",
          opts: [
            "1ばん (sai 9:30, chega 10:15, todos os dias): sai às 9:30, antes de Yan chegar à estação (9:40).",
            "2ばん (sai 9:50, chega 10:35, só seg–sex): não circula aos domingos (月〜金だけ).",
            "3ばん (sai 10:05, chega 10:50, sáb e dom): circula no domingo, sai depois das 9:40 e chega antes das 11:00! ✔",
            "4ばん (sai 10:25, chega 11:10, todos os dias): chega às 11:10, depois do limite de 11:00."
          ]
        }
      }
    ],
    exp: {
      pt: "Ônibus Estação Aoba → Parque da Montanha\nPonto de embarque: Saída Norte, plataforma 2\n• Ônibus 1: sai 9:30 → chega 10:15 | Todos os dias\n• Ônibus 2: sai 9:50 → chega 10:35 | Somente seg–sex\n• Ônibus 3: sai 10:05 → chega 10:50 | Somente sáb e dom\n• Ônibus 4: sai 10:25 → chega 11:10 | Todos os dias\n※ A tarifa é 300 ienes para todos.",
      vocab: [
        ["のりば", "ponto de embarque, plataforma"],
        ["{北口|きたぐち}", "saída norte"],
        ["{出|で}る {時間|じかん}", "horário de partida / saída"],
        ["つく {時間|じかん}", "horário de chegada"],
        ["はしる {日|ひ}", "dias de circulação (lit. dias em que corre)"],
        ["〜だけ", "somente, apenas"],
        ["どれも", "qualquer um, todos eles"]
      ],
      kanji: [
        { k: "駅", read: "エキ (on)", mean: "estação (de trem)", ex: "駅（えき）= estação" },
        { k: "口", read: "くち (kun) ／ コウ (on)", mean: "boca, entrada/saída", ex: "北口（きたぐち）= saída norte" },
        { k: "出", read: "で(る) (kun) ／ シュツ (on)", mean: "sair", ex: "駅を 出る（でる）= sair da estação" },
        { k: "分", read: "フン・プン (on)", mean: "minuto, dividir", ex: "9時40分（くじ よんじゅっぷん）= 9h40" }
      ]
    }
  },

  {
    id: "is-004",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>みなみ プールの おしらせ</h4><p>{休|やす}み：{火曜日|かようび}</p><table><thead><tr><th>{時間|じかん}</th><th>おとな</th><th>{学生|がくせい}</th><th>こども</th></tr></thead><tbody><tr><td>{朝|あさ}（9:00〜12:00）</td><td>500{円|えん}</td><td>300{円|えん}</td><td>200{円|えん}</td></tr><tr><td>{昼|ひる}（13:00〜17:00）</td><td>700{円|えん}</td><td>500{円|えん}</td><td>300{円|えん}</td></tr><tr><td>{夜|よる}（18:00〜21:00）</td><td>600{円|えん}</td><td>400{円|えん}</td><td>200{円|えん}</td></tr></tbody></table><p>※ {金曜日|きんようび}の {夜|よる}は、{一人|ひとり} 100{円|えん} {安|やす}く なります。</p></div>",
    questions: [
      {
        q: "{大学|だいがく}の {学生|がくせい}の リーさんは、{金曜日|きんようび}の {夜|よる} 7{時|じ}に プールへ {行|い}きます。お{父|とう}さん（おとな）と {一緒|いっしょ}に {行|い}きます。{二人|ふたり}で いくら はらいますか。",
        options: [
          "700{円|えん}",
          "800{円|えん}",
          "900{円|えん}",
          "1,000{円|えん}"
        ],
        answer: 1,
        exp: {
          pt: "Lee, estudante universitário, vai à piscina na sexta-feira às 19h (7h da noite). Ele vai junto com seu pai (adulto). Quanto os dois pagam no total?",
          why: "Às 19h corresponde à faixa da noite (夜 18:00–21:00): adulto = 600 ienes e estudante = 400 ienes. Como é sexta-feira à noite (金曜日の 夜), há desconto de 100 ienes POR PESSOA (一人 100円 安く なります): pai 600 − 100 = 500 ienes; Lee 400 − 100 = 300 ienes. Total: 500 + 300 = 800 ienes.",
          opts: [
            "700円: errado (desconto excessivo ou usou o horário da manhã 500 + 300 − 100).",
            "800円: 500 ienes (adulto à noite com desconto) + 300 ienes (estudante à noite com desconto) = 800 ienes! ✔",
            "900円: pegadinha clássica de descontar 100 ienes apenas uma vez do total (1.000 − 100), esquecendo que o aviso diz 一人 ('por pessoa').",
            "1,000円: preço normal da noite (600 + 400) sem aplicar o desconto de sexta-feira à noite."
          ]
        }
      }
    ],
    exp: {
      pt: "Aviso — Piscina Minami\nFolga (fechado): terça-feira\n• Manhã (9:00–12:00): adulto 500 ienes | estudante 300 ienes | criança 200 ienes\n• Tarde (13:00–17:00): adulto 700 ienes | estudante 500 ienes | criança 300 ienes\n• Noite (18:00–21:00): adulto 600 ienes | estudante 400 ienes | criança 200 ienes\n※ Nas noites de sexta-feira, fica 100 ienes mais barato por pessoa.",
      vocab: [
        ["プール", "piscina"],
        ["おとな", "adulto"],
        ["こども", "criança"],
        ["{一人|ひとり}", "uma pessoa / por pessoa"],
        ["{二人|ふたり}で", "os dois juntos / em duas pessoas"],
        ["いくら", "quanto (preço)"],
        ["はらいます", "pagar"]
      ],
      kanji: [
        { k: "南", read: "みなみ (kun) ／ ナン (on)", mean: "sul", ex: "南口（みなみぐち）= saída sul" },
        { k: "金", read: "かね (kun) ／ キン (on)", mean: "sexta-feira, ouro/dinheiro", ex: "金曜日（きんようび）= sexta-feira" },
        { k: "一", read: "ひと(つ) (kun) ／ イチ (on)", mean: "um", ex: "一人（ひとり）= uma pessoa" },
        { k: "二", read: "ふた(つ) (kun) ／ ニ (on)", mean: "dois", ex: "二人（ふたり）= duas pessoas" }
      ]
    }
  },

  {
    id: "is-005",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>あたらしい へやの おしらせ</h4><p>さくら {駅|えき}の {近|ちか}くの アパート</p><table><thead><tr><th>アパート</th><th>1か{月|げつ}の お{金|かね}</th><th>{駅|えき}から</th><th>ペット（いぬ・ねこ）</th></tr></thead><tbody><tr><td>アパート A</td><td>55,000{円|えん}</td><td>{歩|ある}いて 8{分|ぷん}</td><td>だめです</td></tr><tr><td>アパート B</td><td>65,000{円|えん}</td><td>{歩|ある}いて 5{分|ふん}</td><td>いいです</td></tr><tr><td>アパート C</td><td>58,000{円|えん}</td><td>{歩|ある}いて 15{分|ふん}</td><td>いいです</td></tr><tr><td>アパート D</td><td>59,000{円|えん}</td><td>{歩|ある}いて 9{分|ふん}</td><td>いいです</td></tr></tbody></table></div>",
    questions: [
      {
        q: "サラさんは いぬが います。{駅|えき}から {歩|ある}いて 10{分|ぷん}までの へやが いいです。1か{月|げつ}の お{金|かね}は 60,000{円|えん}までです。サラさんは どの アパートが いいですか。",
        options: [
          "アパート A",
          "アパート B",
          "アパート C",
          "アパート D"
        ],
        answer: 3,
        exp: {
          pt: "Sara tem um cachorro. Prefere um apartamento a até 10 minutos a pé da estação. O aluguel mensal pode ser até 60.000 ienes. Qual apartamento é ideal para Sara?",
          why: "Condições: (1) aceita pet (いぬ → いいです); (2) distância ≤ 10 min a pé; (3) valor ≤ 60.000 ienes/mês. Apenas o アパート D (59.000 ienes, 9 min a pé, pet permitido) cumpre todas.",
          opts: [
            "アパート A (55.000 ienes, 8 min, pet proibido): preço e distância servem, mas não aceita animais (だめです).",
            "アパート B (65.000 ienes, 5 min, pet permitido): passa do orçamento de 60.000 ienes.",
            "アパート C (58.000 ienes, 15 min, pet permitido): fica a 15 minutos a pé (passa do limite de 10 minutos).",
            "アパート D (59.000 ienes, 9 min, pet permitido): cumpre orçamento, distância e aceita o cachorro! ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "Aviso — Apartamentos disponíveis\nApartamentos perto da Estação Sakura\n• Apartamento A: 55.000 ienes/mês | 8 min a pé | pets: proibido\n• Apartamento B: 65.000 ienes/mês | 5 min a pé | pets: permitido\n• Apartamento C: 58.000 ienes/mês | 15 min a pé | pets: permitido\n• Apartamento D: 59.000 ienes/mês | 9 min a pé | pets: permitido",
      vocab: [
        ["アパート", "apartamento"],
        ["へや", "quarto, apartamento"],
        ["ペット", "animal de estimação"],
        ["だめ（な）", "proibido, não pode"],
        ["いいです", "pode, tudo bem, permitido"],
        ["{歩|ある}いて 〜{分|ふん}", "~ minutos a pé"]
      ],
      kanji: [
        { k: "万", read: "マン (on)", mean: "dez mil", ex: "60,000円（ろくまんえん）= 60.000 ienes" },
        { k: "千", read: "セン (on)", mean: "mil", ex: "5,000円（ごせんえん）= 5.000 ienes" },
        { k: "十", read: "ジュウ (on)", mean: "dez", ex: "10分（じゅっぷん）= 10 minutos" },
        { k: "歩", read: "ある(く) (kun) ／ ホ (on)", mean: "andar a pé", ex: "歩いて 9分（きゅうふん）= 9 min a pé" }
      ]
    }
  },

  {
    id: "is-006",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>みどり センター {日曜日|にちようび}の イベント</h4><table><thead><tr><th>イベント</th><th>{時間|じかん}</th><th>お{金|かね}</th><th>よやく</th></tr></thead><tbody><tr><td>{日本語|にほんご}の うた</td><td>13:30〜15:00</td><td>500{円|えん}</td><td>いりません</td></tr><tr><td>おりがみ</td><td>10:00〜11:30</td><td>0{円|えん}</td><td>いりません</td></tr><tr><td>{日本|にほん}の りょうり</td><td>13:00〜15:00</td><td>1,200{円|えん}</td><td>いります</td></tr><tr><td>おちゃの クラス</td><td>15:30〜17:00</td><td>800{円|えん}</td><td>いります</td></tr></tbody></table><p>※ よやくが いる ものは、{金曜日|きんようび}までに でんわして ください。</p></div>",
    questions: [
      {
        q: "ダニエルさんは {今日|きょう}（{日曜日|にちようび}）の {午後|ごご}、ひまです。よやくを して いません。1,000{円|えん}までの イベントへ {行|い}きたいです。どれが いいですか。",
        options: [
          "{日本語|にほんご}の うた",
          "おりがみ",
          "{日本|にほん}の りょうり",
          "おちゃの クラス"
        ],
        answer: 0,
        exp: {
          pt: "Daniel está livre na tarde de hoje (domingo). Ele não fez reserva. Quer ir a um evento de até 1.000 ienes. Qual é o ideal?",
          why: "Condições: (1) à tarde (午後, após 12:00); (2) não exige reserva (よやく いりません); (3) até 1.000 ienes. Apenas 「日本語の うた」 (13:30–15:00, 500 ienes, sem reserva) atende a tudo.",
          opts: [
            "日本語の うた (13:30–15:00, 500 ienes, sem reserva): à tarde, até 1.000 ienes e não precisa de reserva! ✔",
            "おりがみ (10:00–11:30, 0 iene, sem reserva): é de manhã (午前), e Daniel está livre à tarde (午後).",
            "日本の りょうり (13:00–15:00, 1.200 ienes, precisa reserva): passa de 1.000 ienes e exige reserva até sexta-feira.",
            "おちゃの クラス (15:30–17:00, 800 ienes, precisa reserva): horário e preço servem, mas exige reserva (いります)."
          ]
        }
      }
    ],
    exp: {
      pt: "Eventos de Domingo — Centro Midori\n• Músicas em japonês: 13:30–15:00 | 500 ienes | reserva: não precisa\n• Origami: 10:00–11:30 | 0 iene (grátis) | reserva: não precisa\n• Culinária japonesa: 13:00–15:00 | 1.200 ienes | reserva: necessária\n• Aula de chá: 15:30–17:00 | 800 ienes | reserva: necessária\n※ Para os eventos que precisam de reserva, ligue até sexta-feira.",
      vocab: [
        ["イベント", "evento"],
        ["うた", "música, canção"],
        ["おりがみ", "origami (dobradura de papel)"],
        ["よやく", "reserva"],
        ["いります", "precisar, ser necessário"],
        ["ひま（な）", "livre, com tempo disponível"]
      ],
      kanji: [
        { k: "日", read: "ひ (kun) ／ ニチ (on)", mean: "dia, sol, domingo", ex: "日曜日（にちようび）= domingo" },
        { k: "語", read: "ゴ (on)", mean: "língua, idioma", ex: "日本語（にほんご）= língua japonesa" },
        { k: "今", read: "いま (kun) ／ コン (on)", mean: "agora, hoje", ex: "今日（きょう）= hoje" },
        { k: "午", read: "ゴ (on)", mean: "meio-dia", ex: "午後（ごご）= tarde (p.m.)" }
      ]
    }
  },

  {
    id: "is-007",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>さくら えいがかん {今日|きょう}の えいが</h4><table><thead><tr><th>えいがの {名前|なまえ}</th><th>はじまる {時間|じかん}</th><th>おわる {時間|じかん}</th><th>どんな えいが</th></tr></thead><tbody><tr><td>{夏|なつ}の {山|やま}</td><td>12:30</td><td>14:15</td><td>たのしい えいが</td></tr><tr><td>{夜|よる}の {家|いえ}</td><td>14:00</td><td>15:40</td><td>こわい えいが</td></tr><tr><td>{白|しろ}い ボール</td><td>15:00</td><td>16:45</td><td>スポーツの えいが</td></tr><tr><td>{東京|とうきょう}の ねこ</td><td>14:30</td><td>16:15</td><td>どうぶつの えいが</td></tr></tbody></table><p>※ えいがかんは {駅|えき}の すぐ {前|まえ}に あります。</p></div>",
    questions: [
      {
        q: "アミンさんは {午後|ごご} 1{時|じ}に {友|とも}だちと {駅|えき}で {会|あ}って、えいがを {見|み}ます。5{時|じ}までに {家|いえ}へ {帰|かえ}りたいです（えいがかんから {家|いえ}まで 30{分|ぷん} かかります）。こわい えいがは {好|す}きでは ありません。どの えいがが いいですか。",
        options: [
          "{夏|なつ}の {山|やま}",
          "{夜|よる}の {家|いえ}",
          "{白|しろ}い ボール",
          "{東京|とうきょう}の ねこ"
        ],
        answer: 3,
        exp: {
          pt: "Amin encontra o amigo na estação às 13h e vai assistir a um filme. Quer voltar para casa até as 17h (leva 30 minutos do cinema até casa). Não gosta de filme assustador. Qual filme é ideal?",
          why: "Condições: (1) começa depois das 13:00; (2) termina até as 16:30 (pois precisa de 30 min para chegar em casa até as 17:00); (3) não pode ser filme de terror (こわい えいが). Apenas 「東京の ねこ」 (14:30–16:15, filme de animais) cumpre tudo: saindo às 16:15, chega em casa às 16:45.",
          opts: [
            "夏の 山 (12:30–14:15, filme divertido): começa às 12:30, antes de Amin encontrar o amigo às 13:00.",
            "夜の 家 (14:00–15:40, filme assustador): é um filme assustador (こわい えいが), e Amin não gosta.",
            "白い ボール (15:00–16:45, filme de esporte): termina às 16:45; somando 30 minutos de volta, chegaria em casa às 17:15 (depois das 17:00).",
            "東京の ねこ (14:30–16:15, filme de animais): começa após 13:00, permite chegar às 16:45 (antes das 17:00) e não é assustador! ✔"
          ]
        }
      }
    ],
    exp: {
      pt: "Cinema Sakura — Filmes de Hoje\n• Montanha de Verão: 12:30–14:15 | filme divertido\n• A Casa da Noite: 14:00–15:40 | filme assustador (terror)\n• Bola Branca: 15:00–16:45 | filme de esportes\n• O Gato de Tóquio: 14:30–16:15 | filme de animais\n※ O cinema fica bem em frente à estação.",
      vocab: [
        ["えいがかん", "cinema"],
        ["はじまります", "começar"],
        ["おわります", "terminar"],
        ["こわい", "assustador, que dá medo"],
        ["どうぶつ", "animal"],
        ["すぐ {前|まえ}", "bem em frente, logo em frente"],
        ["{会|あ}います", "encontrar-se com"]
      ],
      kanji: [
        { k: "名", read: "な (kun) ／ メイ (on)", mean: "nome", ex: "名前（なまえ）= nome" },
        { k: "会", read: "あ(う) (kun) ／ カイ (on)", mean: "encontrar, reunião", ex: "友だちと 会います（あいます）= encontrar o amigo" },
        { k: "見", read: "み(る) (kun) ／ ケン (on)", mean: "ver, assistir", ex: "えいがを 見ます（みます）= ver um filme" },
        { k: "東", read: "ひがし (kun) ／ トウ (on)", mean: "leste", ex: "東京（とうきょう）= Tóquio" }
      ]
    }
  },

  {
    id: "is-008",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>たのしい バス りょこうの おしらせ</h4><p>ぜんぶ あおば {駅|えき}から {出|で}て、あおば {駅|えき}へ {帰|かえ}ります。</p><table><thead><tr><th>コース</th><th>{曜日|ようび}</th><th>{時間|じかん}</th><th>ひるごはん</th><th>ねだん</th></tr></thead><tbody><tr><td>{山|やま} コース</td><td>{土曜日|どようび}</td><td>8:30〜17:30</td><td>あり</td><td>4,500{円|えん}</td></tr><tr><td>うみ コース</td><td>{土曜日|どようび}</td><td>9:00〜18:30</td><td>あり</td><td>4,800{円|えん}</td></tr><tr><td>{花|はな} コース</td><td>{日曜日|にちようび}</td><td>9:00〜17:00</td><td>あり</td><td>4,000{円|えん}</td></tr><tr><td>{古|ふる}い {町|まち} コース</td><td>{土曜日|どようび}</td><td>9:30〜17:00</td><td>なし</td><td>3,500{円|えん}</td></tr></tbody></table></div>",
    questions: [
      {
        q: "リンさんは {土曜日|どようび}に バス りょこうへ {行|い}きたいです。{夜|よる} 7{時|じ}に {友|とも}だちと {会|あ}いますから、6{時|じ}までに {駅|えき}へ {帰|かえ}りたいです。ひるごはんが ある コースで、5,000{円|えん}までが いいです。どれが いいですか。",
        options: [
          "{山|やま} コース",
          "うみ コース",
          "{花|はな} コース",
          "{古|ふる}い {町|まち} コース"
        ],
        answer: 0,
        exp: {
          pt: "Lin quer ir numa excursão de ônibus no sábado. Como vai encontrar um amigo às 19h, quer voltar à estação até as 18h. Prefere um passeio com almoço incluso e de até 5.000 ienes. Qual é o ideal?",
          why: "Condições: (1) sábado (土曜日); (2) retorno até as 18:00; (3) com almoço (ひるごはん あり); (4) até 5.000 ienes. Apenas o 「山 コース」 (sábado, 8:30–17:30, com almoço, 4.500 ienes) cumpre todas.",
          opts: [
            "山 コース (sábado, 8:30–17:30, almoço incluso, 4.500 ienes): sábado, volta antes das 18:00, tem almoço e custa menos de 5.000 ienes! ✔",
            "うみ コース (sábado, 9:00–18:30, almoço incluso, 4.800 ienes): volta às 18:30, depois do limite de 18:00.",
            "花 コース (domingo, 9:00–17:00, almoço incluso, 4.000 ienes): é no domingo (日曜日), não no sábado.",
            "古い 町 コース (sábado, 9:30–17:00, sem almoço, 3.500 ienes): não inclui almoço (なし)."
          ]
        }
      }
    ],
    exp: {
      pt: "Aviso — Excursões de Ônibus Divertidas\nTodas saem da Estação Aoba e retornam à Estação Aoba.\n• Roteiro Montanha: sábado | 8:30–17:30 | almoço: incluso | 4.500 ienes\n• Roteiro Mar: sábado | 9:00–18:30 | almoço: incluso | 4.800 ienes\n• Roteiro Flores: domingo | 9:00–17:00 | almoço: incluso | 4.000 ienes\n• Roteiro Cidade Antiga: sábado | 9:30–17:00 | almoço: não incluso | 3.500 ienes",
      vocab: [
        ["コース", "roteiro, percurso, plano"],
        ["バス りょこう", "excursão / viagem de ônibus"],
        ["あり", "com, incluso, tem"],
        ["なし", "sem, não incluso"],
        ["{町|まち}", "cidade, bairro"]
      ],
      kanji: [
        { k: "土", read: "つち (kun) ／ ド (on)", mean: "terra, solo, sábado", ex: "土曜日（どようび）= sábado" },
        { k: "花", read: "はな (kun) ／ カ (on)", mean: "flor", ex: "花 コース（はな コース）= roteiro das flores" },
        { k: "古", read: "ふる(い) (kun) ／ コ (on)", mean: "antigo", ex: "古い 町（ふるい まち）= cidade antiga" },
        { k: "帰", read: "かえ(る) (kun) ／ キ (on)", mean: "voltar", ex: "駅へ 帰ります（かえります）= voltar à estação" }
      ]
    }
  },

  {
    id: "is-009",
    type: "info_search",
    passage: "<div class=\"notice\"><h4>アルバイトの おしらせ</h4><p>ぜんぶ あおば {駅|えき}の {近|ちか}くの {店|みせ}です。</p><table><thead><tr><th>{店|みせ}</th><th>{働|はたら}く {日|ひ}</th><th>{時間|じかん}</th><th>1{時間|じかん}の お{金|かね}</th><th>そのほか</th></tr></thead><tbody><tr><td>パンや</td><td>{火|か}・{木|もく}・{土|ど}</td><td>17:00〜20:00</td><td>1,150{円|えん}</td><td>{学生|がくせい}も いいです</td></tr><tr><td>{本|ほん}や</td><td>{月|げつ}・{水|すい}・{金|きん}</td><td>17:00〜21:00</td><td>1,100{円|えん}</td><td>{学生|がくせい}も いいです</td></tr><tr><td>レストラン</td><td>{月|げつ}・{水|すい}・{金|きん}</td><td>17:30〜21:30</td><td>950{円|えん}</td><td>ばんごはん あり</td></tr><tr><td>スーパー</td><td>{月|げつ}・{火|か}・{木|もく}</td><td>15:00〜19:00</td><td>1,200{円|えん}</td><td>{学生|がくせい}も いいです</td></tr></tbody></table></div>",
    questions: [
      {
        q: "ホセさんは {大学|だいがく}の {学生|がくせい}です。{月曜日|げつようび}から {金曜日|きんようび}まで、{午後|ごご} 4{時|じ}まで {学校|がっこう}が あります。{土曜日|どようび}と {日曜日|にちようび}は {休|やす}みたいです。1{時間|じかん} 1,000{円|えん}より {高|たか}い アルバイトが いいです。どれが いいですか。",
        options: [
          "パンや",
          "{本|ほん}や",
          "レストラン",
          "スーパー"
        ],
        answer: 1,
        exp: {
          pt: "José é estudante universitário. De segunda a sexta tem aula até as 16h (4h da tarde). Quer folgar sábado e domingo. Prefere um trabalho de meio período que pague mais de 1.000 ienes por hora. Qual é o ideal?",
          why: "Condições: (1) não trabalhar sábado nem domingo; (2) começar depois das 16:00 (fim das aulas); (3) valor por hora maior que 1.000 ienes; (4) aceitar estudantes. Apenas a 「本や」 (seg/qua/sex, 17:00–21:00, 1.100 ienes/hora, aceita estudantes) cumpre todas.",
          opts: [
            "パンや (ter/qui/sáb, 17:00–20:00, 1.150 ienes): inclui sábado (土), e José quer folgar sábado e domingo.",
            "本や (seg/qua/sex, 17:00–21:00, 1.100 ienes, estudantes OK): sem fim de semana, começa após 16h e paga mais de 1.000 ienes/hora! ✔",
            "レストラン (seg/qua/sex, 17:30–21:30, 950 ienes): paga 950 ienes por hora, menos de 1.000 ienes.",
            "スーパー (seg/ter/qui, 15:00–19:00, 1.200 ienes): começa às 15:00, quando José ainda está na escola (até 16:00)."
          ]
        }
      }
    ],
    exp: {
      pt: "Aviso — Vagas de Trabalho de Meio Período (Arubaito)\nTodas as lojas ficam perto da Estação Aoba.\n• Padaria: ter/qui/sáb | 17:00–20:00 | 1.150 ienes/h | aceita estudantes\n• Livraria: seg/qua/sex | 17:00–21:00 | 1.100 ienes/h | aceita estudantes\n• Restaurante: seg/qua/sex | 17:30–21:30 | 950 ienes/h | inclui jantar\n• Supermercado: seg/ter/qui | 15:00–19:00 | 1.200 ienes/h | aceita estudantes",
      vocab: [
        ["{本|ほん}や", "livraria"],
        ["スーパー", "supermercado"],
        ["そのほか", "outros, observações"],
        ["ばんごはん", "jantar"],
        ["〜より {高|たか}い", "mais alto / mais caro que ~"]
      ],
      kanji: [
        { k: "学", read: "まな(ぶ) (kun) ／ ガク (on)", mean: "estudar", ex: "学校（がっこう）= escola" },
        { k: "校", read: "コウ (on)", mean: "escola", ex: "学校（がっこう）= escola" },
        { k: "休", read: "やす(む) (kun) ／ キュウ (on)", mean: "descansar, folgar", ex: "休みたいです（やすみたいです）= quer folgar" },
        { k: "高", read: "たか(い) (kun) ／ コウ (on)", mean: "alto, caro", ex: "1,000円より 高い = maior que 1.000 ienes" }
      ]
    }
  }
);

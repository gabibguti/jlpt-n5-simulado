# Simulado JLPT N5 🇯🇵

Site estático para fazer simulados das duas primeiras seções do **JLPT N5**, no mesmo estilo das provas
oficiais (baseado nas provas antigas 2010–2018):

| Parte | Seção | Tempo | Formato atual (2020+) | Formato das provas do Drive |
| --- | --- | --- | --- | --- |
| 1 | 言語知識（文字・語彙）— hiragana, kanji, vocabulário | 20 min | 21 questões (7·5·6·3) | 35 questões (12·8·10·5) |
| 2 | 言語知識（文法）・読解 — gramática e leitura | 40 min | 22 questões (9·4·4·2·2·1) | 32 questões (16·5·5·3·2·1) |

- Cada clique em **Gerar novo simulado** sorteia questões novas do banco (evitando as que você já viu).
- Temporizador com entrega automática quando o tempo acaba (os minutos podem ser ajustados).
- Ao entregar: nota, desempenho por もんだい e **gabarito explicado** — tradução, quebra da frase,
  kanji (on/kun, significado, exemplo), por que a resposta está certa e o que significa cada alternativa.
- Furigana na Parte 2 (pode desligar); a Parte 1 nunca mostra furigana, como na prova real.
- Progresso salvo no navegador: se fechar a aba, dá para continuar (o tempo continua correndo).

## Rodar localmente

Basta abrir `index.html` no navegador (não precisa de servidor). Ou:

```bash
python3 -m http.server 8000   # e abra http://localhost:8000
```

## Publicar no GitHub Pages

```bash
git init && git add . && git commit -m "Simulado JLPT N5"
gh repo create jlpt-n5-simulado --public --source=. --push
gh api -X POST repos/{owner}/jlpt-n5-simulado/pages -f "source[branch]=main" -f "source[path]=/"
```

O site fica em `https://<seu-usuario>.github.io/jlpt-n5-simulado/`.

## Banco de questões

As questões ficam em `data/*.js` (formato descrito em [DATA_FORMAT.md](DATA_FORMAT.md)). Para adicionar
ou corrigir questões, edite esses arquivos e rode:

```bash
node tools/validate.js
```

# Portfólio de Fabio Martins

Este portfólio reúne minha trajetória em tecnologia, meus projetos e minha formação em Direito. A página foi feita com HTML, CSS e JavaScript puro. Dá para abrir o site direto no navegador e acompanhar este tutorial com os três arquivos abertos no editor.

## Como os arquivos se encaixam

```text
fabioportfolio/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/foto-profissional.jpg
├── .gitignore
└── README.md
```

O HTML entrega o conteúdo, o CSS define como ele aparece e o JavaScript reage às ações do visitante. Um clique no botão de tema passa pelos três arquivos. O botão está no HTML, o JavaScript alterna uma classe no `body` e o CSS aplica as cores ligadas a essa classe. O `.gitignore` evita que arquivos de sistema como `.DS_Store` e `Thumbs.db` entrem nos commits.

## 1. Abra o projeto no navegador

Na pasta do projeto, dê dois cliques em `index.html`. Se estiver no VS Code e quiser rodar um servidor local, abra **Terminal → Novo Terminal**. Confira onde o terminal está com:

```bash
pwd
ls
```

`pwd` mostra o caminho da pasta atual. `ls` lista os arquivos e pastas que estão nela. Procure por `index.html` e `assets`. Se estiver em outra pasta, use `cd` seguido do caminho da pasta do projeto.

Com o Python 3 instalado, execute:

```bash
python3 -m http.server 8000
```

- `python3` chama o interpretador do Python 3.
- `-m http.server` executa o módulo que serve os arquivos da pasta atual.
- `8000` é a porta em que o servidor vai receber as requisições.

Abra [http://localhost:8000](http://localhost:8000). Deixe o terminal aberto enquanto estiver usando a página. Para encerrar o servidor, pressione **Ctrl+C** no terminal. Se a porta estiver ocupada, troque `8000` por `8001` no comando e no endereço.

## 2. Entenda o HTML antes de mexer no visual

O arquivo [index.html](index.html) contém o texto, o retrato, a navegação e as seções. O `<head>` carrega a fonte Orbitron e aponta para a folha de estilos. No `<body>`, o `<nav>` reúne os atalhos e o `<main>` guarda o conteúdo da página, da apresentação ao contato.

### Onde editar cada parte

| Seção | O que você encontra ali |
| --- | --- |
| `inicio` | Retrato, apresentação e botões que levam aos projetos e ao contato |
| `sobre` | Resumo profissional e cartões com os principais números da trajetória |
| `experiencia` | Função atual, marcos da carreira e atribuições |
| `competencias` | Cartões de habilidades agrupados por categoria |
| `projetos` | Projetos e iniciativas, com filtros por tipo |
| `formacao` | Cursos e instituições em uma linha do tempo |
| `certificados` | Licenças e certificações |
| `github` | Link para o perfil e campos preenchidos pelo JavaScript |
| `contato` | Links de e-mail, WhatsApp e LinkedIn |

O `lang="pt-BR"` identifica o idioma da página. O `charset="utf-8"` permite usar acentos diretamente no arquivo, e a configuração de `viewport` faz o navegador usar a largura da tela como referência para as regras do celular. O portfólio também usa entidades HTML em alguns textos. Por exemplo, `&ccedil;` aparece como “ç” e `&amp;` aparece como “&”.

Para ver como os atalhos se conectam às seções, procure por estas duas linhas em pontos diferentes do arquivo:

```html
<a href="#projetos">Projetos</a>

<section class="reveal" id="projetos">
```

O `href="#projetos"` manda o navegador até o elemento com `id="projetos"`. Se você renomear esse ID, ajuste o link também. A classe `reveal` marca a seção para a animação de entrada. O ID serve para encontrar aquela seção específica, enquanto uma classe pode aparecer em várias seções.

O retrato vem de [assets/img/foto-profissional.jpg](assets/img/foto-profissional.jpg). Para trocar a foto, atualize o caminho no atributo `src` da tag `<img>`. O `alt` descreve a imagem e os atributos `width` e `height` ajudam o navegador a reservar espaço antes de carregá-la.

As duas linhas abaixo ligam os arquivos ao HTML. O `href` indica onde está a folha de estilos. O `src` indica onde está o script. Com `defer`, o navegador executa o JavaScript depois de ler o HTML, quando os botões e as seções já estão disponíveis.

```html
<link href="assets/css/style.css" rel="stylesheet">
<script defer src="assets/js/main.js"></script>
```

## 3. Veja como o CSS monta a página

Abra [assets/css/style.css](assets/css/style.css). No começo do arquivo, `:root` guarda as cores do tema escuro. Quando aparece `background: var(--bg)`, por exemplo, o navegador usa a cor definida em `--bg`. No tema claro, `body.light` troca parte dessas variáveis e ajusta as cores de alguns elementos.

Na primeira seção, `.hero` usa `display: grid` para colocar texto e foto lado a lado. A regra `grid-template-columns: minmax(0, 1fr) 250px` dá ao texto o espaço disponível e reserva 250 pixels para o retrato. A classe `.grid` também usa Grid nos cartões. Ali, `auto-fit` ajusta o número de colunas ao espaço disponível. Já a navegação usa Flexbox para alinhar os controles e distribuir os links.

As regras `@media` entram em ação conforme a largura da janela. Até **900 px**, o menu passa a abrir por botão. Até **740 px**, a foto fica acima do texto da apresentação. Até **650 px**, os cartões da grade e os botões de ação ficam em uma coluna. Também há regras para quem prefere menos movimento e para a versão de impressão.

Se quiser experimentar uma mudança visual pequena, procure a regra `.card`. Nela, `padding` é o espaço entre o conteúdo e a borda, `border-radius` arredonda os cantos e `background` define o fundo. Já o `gap` na regra `.grid` controla o espaço **entre** os cartões. Essa distinção ajuda a escolher onde mexer quando o conteúdo ou a grade parecem apertados.

## 4. Acompanhe as interações no JavaScript

O arquivo [assets/js/main.js](assets/js/main.js) começa buscando elementos da página. Por exemplo, `document.querySelector("#theme")` encontra o botão de tema pelo ID. Perto do fim do arquivo ficam as chamadas que iniciam a página e os `addEventListener` que ligam ações a eventos, como clique, rolagem e mudança no tamanho da janela.

- **Tema.** `toggleTheme()` alterna a classe `light` no `body`. O CSS aplica a paleta correspondente e `localStorage` guarda a escolha para a próxima visita. `restoreThemePreference()` recupera essa escolha ao abrir a página.
- **Menu.** `toggleMenu()` alterna a classe `open` no `nav`. O CSS usa essa classe para exibir os links em telas menores. `aria-expanded` indica se o menu está aberto. `closeMenu()` fecha o menu ao selecionar um link ou pressionar **Esc**.
- **Animação.** `initializeAnimations()` usa `IntersectionObserver` para observar as seções com a classe `reveal`. Quando uma seção entra na área visível, recebe `shown` e o CSS aplica a animação. Depois disso, o observador deixa de acompanhar aquela seção.
- **Barra de progresso.** `updateProgress()` divide a distância já rolada pelo total que pode ser rolado. O resultado vira a largura em porcentagem da barra `#progress`.

### Leia o código do tema linha por linha

```js
const isLight = document.body.classList.toggle("light");
themeButton.setAttribute("aria-pressed", String(isLight));
saveThemePreference(isLight);
```

1. `classList.toggle("light")` adiciona a classe se ela estiver ausente ou remove se ela já estiver no `body`. O retorno informa se a classe ficou aplicada e é guardado em `isLight`.
2. `setAttribute` escreve `"true"` ou `"false"` no atributo `aria-pressed`. Um leitor de tela pode usar esse estado para informar se o botão está pressionado.
3. `saveThemePreference` salva `light` ou `dark` com a chave `portfolio-theme`. Se o navegador bloquear o armazenamento, ainda é possível alternar o tema durante a visita.

### Experimente adicionar um projeto

Dentro de `projectGrid`, copie um cartão existente ou acrescente este exemplo:

```html
<article class="card" data-kind="web">
    <h3>Meu novo projeto</h3>
    <p>Conte o que o projeto faz e qual problema ele resolve.</p>
</article>
```

Salve o arquivo, volte ao navegador e recarregue a página. O botão **Sistemas web** tem `data-filter="web"`. Quando você clica nele, `initializeFilters("data-filter", "data-kind")` compara o valor do botão com o de cada cartão. Como os dois valores são `web`, o cartão aparece nesse filtro. A opção **Todos** usa `all` e exibe todos os cartões. A classe `card` cuida do visual e o atributo `data-kind` cuida da categoria.

O filtro de competências segue a mesma ideia. Os botões usam `data-skill-filter` e os cartões usam `data-skill`. Os valores das categorias atuais são `dev`, `infra` e `gestao`. O JavaScript atualiza `aria-pressed` no botão selecionado e aplica `hidden` aos cartões das outras categorias.

## 5. Entenda de onde vêm os números do GitHub

`loadGithubActivity()` faz duas consultas. A API pública do GitHub fornece a quantidade de repositórios públicos, enquanto a GitHub Contributions API v4 fornece as contribuições por dia. `fetchJson()` lê a resposta em JSON, trata erros HTTP e cancela uma consulta que passar de 12 segundos.

Com os dados recebidos, `renderContributionCalendar()` confere os registros, ordena as datas, soma as contribuições e conta os dias com atividade. Cada célula recebe um `data-level` de 0 a 4. O CSS usa esse valor para definir a intensidade da cor. Se a consulta do calendário falhar, a página tenta exibir uma imagem do GHChart e mostra uma mensagem sobre os totais.

No HTML, `gh-total`, `gh-active` e `gh-repos` são os IDs dos três números. Eles começam com um travessão enquanto a página aguarda os dados. A grade `gh-grid` começa vazia. O script cria uma célula por dia, insere as células juntas e exibe a grade com a legenda. Como a grade tem sete linhas, o código coloca espaços vazios antes da primeira data para alinhar o começo ao dia correto da semana. Ao passar o ponteiro ou clicar em uma célula, `gh-day-detail` mostra a data e a contagem daquele dia.

A contagem de repositórios é independente do calendário. Se apenas essa consulta falhar, seu campo continua com o travessão e a grade ainda pode aparecer. Os totais do calendário também representam coisas diferentes. Um dia com três contribuições acrescenta três ao total de contribuições e um ao total de dias ativos.

Se você estiver adaptando o portfólio para outra pessoa, troque o valor de `user` em `main.js` e atualize o nome e os links do perfil na seção GitHub do HTML. As consultas externas e o carregamento da fonte pelo Google Fonts dependem de conexão com a internet.

## 6. Confira o que você mudou

Salve o arquivo que editou e recarregue a página. Clique em um link do menu, teste os filtros e mude o tema. Recarregue mais uma vez para conferir se o navegador lembrou a escolha. Depois, reduza a largura da janela para ver o menu compacto e a disposição da foto e dos cartões.

Se você tiver Node.js instalado, pode verificar a sintaxe do JavaScript pelo terminal:

```bash
node --check assets/js/main.js
```

`node` chama o Node.js, `--check` verifica a sintaxe sem executar o arquivo e `assets/js/main.js` é o caminho do script. Quando o comando termina sem imprimir nada, a sintaxe passou. Para conferir cliques, filtros e consultas externas, faça o teste no navegador.

### Se algo sair diferente do esperado

| O que você vê | Onde olhar primeiro |
| --- | --- |
| O navegador mostra uma lista de arquivos | Confira se o servidor foi iniciado na pasta que contém `index.html`. |
| A página carrega só com texto, sem o visual | Confira o caminho de `assets/css/style.css` no `<link>` e procure um erro 404 na aba **Rede** das ferramentas do navegador. |
| A página tem estilo, mas os botões não respondem | Confira o caminho de `main.js` no HTML e abra a aba **Console** para ver se há um erro de JavaScript. |
| O cartão aparece em **Todos**, mas some na categoria | Compare o valor de `data-kind` do cartão com o `data-filter` do botão. A grafia precisa ser a mesma. |
| A página funciona, mas o calendário fica indisponível | Veja na aba **Rede** se a consulta externa falhou. O link para o perfil continua disponível. |

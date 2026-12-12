# Vértice Advocacia — landing page para escritório de advocacia

![Rolagem da página: do hero com o V em bronze 3D até o formulário de contato](docs/screenshots/scroll.gif)

Landing page para um escritório de advocacia **fictício**, feita como projeto de portfólio e como modelo para
escritórios reais adaptarem com seu nome, suas áreas e seus contatos.
O conceito: **estratégia, não fórmulas prontas**. Uma advocacia próxima e sóbria, que escuta primeiro e fala
com clareza sobre possibilidades e riscos, sem prometer resultado.

**Ver online:** https://patrickbrayam911.github.io/ADVOGACIA/

| O escritório | Áreas de atuação |
|---|---|
| ![Seção O escritório, com a porta entreaberta e o texto Antes de decidir, você entende o caminho](docs/screenshots/escritorio.jpg) | ![Três frentes de atuação: Direito Civil, Família e Sucessões e Direito Empresarial](docs/screenshots/atuacao.jpg) |
| **Como conduzimos** | **Contato** |
| ![Três princípios de condução de cada caso, ao lado da foto de uma sala de reunião](docs/screenshots/conducao.jpg) | ![Formulário que prepara a mensagem para o WhatsApp, com os dados do escritório](docs/screenshots/contato.jpg) |

![Versão mobile: hero, áreas de atuação e contato](docs/screenshots/mobile.jpg)

## Destaques

- **Primeiro contato pelo WhatsApp.** O formulário monta a mensagem e abre `wa.me` para o visitante revisar e
  enviar. O site não envia nem armazena nada.
- **Cena 3D no hero** com [Three.js](https://threejs.org), carregada à parte do resto da página.
- **Dentro das regras da OAB.** O conteúdo segue o Código de Ética e o Provimento 205/2021: sem promessa de
  resultado, sem depoimentos ou números inventados e com aviso de layout demonstrativo no rodapé.
- **Testado de verdade:** testes Playwright em 360, 390, 768 e 1440 px cobrem layout, menu, FAQ, WhatsApp e
  acessibilidade (axe).
- **Pronto para virar site real.** O comando `npm run verificar:publicacao` reprova a publicação enquanto sobrar
  algum campo de modelo, como textos entre colchetes ou o número de WhatsApp de exemplo.

## Stack

- HTML, CSS e JavaScript puros, servidos pelo [Vite](https://vite.dev)
- [Three.js](https://threejs.org) para a cena 3D do hero
- [Playwright](https://playwright.dev) + [axe-core](https://github.com/dequelabs/axe-core) para os testes
- Prettier · [sharp](https://sharp.pixelplumbing.com/) para otimizar as imagens
- GitHub Actions: CI e publicação no GitHub Pages

## Rodando localmente

Testado com Node 24 (o mesmo do CI).

```bash
npm install
npm run dev            # http://localhost:5173
npm test               # testes Playwright (sobe o próprio servidor na porta 5197)
npm run build          # gera dist/
npm run preview        # serve o build
npm run format         # formata com Prettier (o CI roda format:check)
npm run verificar:publicacao  # antes de publicar: falha se sobrar campo de modelo
```

Na primeira vez, instale o navegador dos testes com `npx playwright install chromium`.

O site usa caminhos absolutos (`/images/…`, `/fonts/…`, inclusive dentro do CSS), e o Vite os reescreve com a
variável `BASE_PATH`. Sem ela, o site fica na raiz de um domínio (Netlify, Vercel, Cloudflare Pages ou domínio
próprio). O workflow `.github/workflows/pages.yml` usa o nome do repositório como `BASE_PATH` e publica no
GitHub Pages a cada push na `main`.

## Estrutura

| Arquivo | O que tem |
|---|---|
| `index.html` | Todo o conteúdo e os textos (pt-BR), seção por seção |
| `privacidade.html` | Modelo de política de privacidade (mesmo cabeçalho, rodapé, CSS e JS) |
| `styles.css` | Estilos, com títulos de seção; cores e fontes em variáveis no `:root` |
| `script.js` | Menu móvel, animação de entrada, cards de área e formulário → WhatsApp |
| `hero-3d.js` | Cena 3D do hero (Three.js) |
| `public/` | Fontes self-hosted, favicon e imagens WebP (servidos na raiz do site) |
| `tests/site.spec.js` | Layout em 360/390/768/1440px, menu, FAQ, WhatsApp, acessibilidade (axe) |
| `PRODUCT.md`, `DESIGN.md` | Contexto do produto e sistema de design |
| `prompt.md` | Prompts usados para gerar as imagens no Leonardo.ai |

## Adaptando para um escritório real

1. **WhatsApp:** troque o número `5500000000000` (formato internacional, só dígitos) em **dois lugares** do `index.html`: o atributo `data-whatsapp` do `#contact-form` e o link dentro do `<noscript>` logo abaixo. Enquanto o número de exemplo estiver lá, o formulário fica em **modo demonstração**: mostra a mensagem pronta e não abre o WhatsApp. Troque também o `data-response-time` do formulário pelo prazo real de retorno, que aparece na mensagem de sucesso.
2. **Áreas de atuação:** cada área aparece em dois pontos do `index.html`: no card (`data-area="…"` e o texto) e como `<option>` no `<select id="area">`. O valor de `data-area` precisa ser idêntico ao texto da opção, porque o card preenche o assunto no formulário.
3. **Campos entre colchetes:** tudo que está `[assim]` é um dado a preencher pelo escritório: o advogado responsável na seção `#responsavel`, endereço, telefone, e-mail e prazo de retorno no contato, inscrição na OAB da sociedade e do responsável técnico no rodapé (exigência do Código de Ética, art. 44), e o contato do encarregado de dados e a data em `privacidade.html`. Revise também o texto da política de privacidade com quem cuida da LGPD no escritório.
4. **Nome e textos:** o nome está no `<title>`, nas metas `og:*` e `description`, no cabeçalho e no rodapé.
5. **Compartilhamento:** ao publicar, troque `og:image` por uma URL absoluta (`https://seu-dominio/images/og-vertice.jpg`) e acrescente `og:url`. O WhatsApp não mostra a prévia com caminho relativo.
6. **Imagens:** gere as imagens, guarde os originais em `design/imagens-originais/` (pasta ignorada pelo git) e salve versões WebP otimizadas em `public/images/`. O projeto usa o [`sharp`](https://sharp.pixelplumbing.com/), já instalado, para a conversão.

Antes de publicar, rode `npm run verificar:publicacao`. Ele lista e reprova qualquer campo de modelo que tenha sobrado: textos entre colchetes, o número de WhatsApp de exemplo, o telefone e o domínio fictícios e a `og:image` relativa.

### Regras que o conteúdo precisa respeitar

Publicidade de advocacia segue o Código de Ética da OAB e o Provimento 205/2021:

- Não invente advogados, números de OAB, depoimentos, resultados ou estatísticas.
- Não prometa nem insinue resultado garantido, e evite linguagem mercantilista.
- O site não coleta dados: mantenha o contato preparado no navegador e entregue ao WhatsApp.
- Enquanto for demonstração, mantenha no rodapé o aviso de layout demonstrativo.

## Créditos

Projeto de portfólio por **Patrick Borges**. A Vértice Advocacia & Consultoria não existe: nomes, endereço,
telefone e áreas são fictícios, e o formulário não envia nada. Imagens geradas com IA no Leonardo.ai.

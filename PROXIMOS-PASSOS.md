# Estado do projeto e próximos passos

Atualizado em 07/12/2026. Este arquivo serve de passagem entre sessões. Arquitetura, comandos e regras técnicas estão no `CLAUDE.md`; o sistema visual está no `DESIGN.md`; o contexto de produto, no `PRODUCT.md`.

## Onde paramos

- **Tudo está na `main`** e é a única branch, local e no GitHub. Os PRs #1 (redesenho), #2 (deploy do Pages) e #3 (actions do CI) foram mesclados.
- **O repositório é público.** O site está no ar em https://patrickbrayam911.github.io/ADVOGACIA/ e é publicado sozinho a cada push na `main`.
- A suíte tem **32 testes Playwright** e todos passam, localmente e no CI. O Prettier está limpo.
- A pasta `.claude/` (skills Impeccable e img2threejs) fica fora do git de propósito. Pergunte antes de versioná-la.

## Rodada de 06 e 07/12/2026

### Escultura 3D no hero

- A marca vértice virou uma **escultura de bronze em three.js** (`hero-3d.js`): duas lâminas de bronze escovado, a esfera polida no vértice e um disco de pedra escura, com luz quente do alto à esquerda.
  - **Entrada (cerca de 2,6 s):** a peça gira até ficar de frente e se assenta.
  - **Depois:** um balanço lento de ±10° a cada 16 s. No desktop, ela também se inclina para o mouse.
  - **Fora da tela ou com a aba em segundo plano:** a animação para.
- **Como foi feita:** com a skill **img2threejs**, a partir de duas fotos geradas no Leonardo.ai (`prompt.md`, seção 9; originais em `design/imagens-originais/vertice-*.jpg`). Os arquivos da reconstrução ficam em `design/3d/`:
  - especificação: `object-sculpt-spec.json`;
  - análise: `image-analysis.md`;
  - código gerado pela skill: `src/`;
  - preview de revisão: http://localhost:5173/design/3d/preview.html.
- **Aproximação aceita:** o contorno coincide 66% com a foto (a skill pede 85%), e o pipeline parou no limite de correções da primeira passada. As medidas foram tiradas de linhas da foto recortada.
- **Quando o 3D carrega:** o three.js (cerca de 145 kB gzip) carrega depois da página, só com GPU de verdade, sem movimento reduzido e sem economia de dados. Renderização por software (SwiftShader, llvmpipe) é recusada porque travava a página. Fora disso, ou se falhar, fica a marca SVG animada.
- **`?hero3d`** no endereço força o 3D. É o que o teste usa, porque o Chromium headless não tem GPU.
- **O que não foi usado:** a OpenArt, que gera imagens com marca d'água no plano gratuito, e o fundo do hero com profundidade, porque o img2threejs reconstrói objetos, não cenas.

### GitHub Pages

- O Pages servia os arquivos crus da `main`, sem build, e o site saía sem imagens e sem JavaScript.
- O workflow novo **`.github/workflows/pages.yml`** roda `npm run build` com `BASE_PATH=/ADVOGACIA/` e publica `dist/`. A fonte do Pages no GitHub está em "GitHub Actions".
- **`vite.config.js`:** a base só muda no build. Dev, testes e hospedagem na raiz de um domínio continuam em `/`.
- **Links internos (`<a href>`) relativos** (`privacidade.html`, `./`, `./#contato`), porque o Vite não reescreve links de navegação.

### Privacidade do repositório e CI

- **Caminhos locais:** os caminhos com o nome de usuário da máquina (`/home/...`) saíram de `design/3d/` e do histórico.
- **E-mail e nome nos commits:** o histórico da `main` foi reescrito para usar o e-mail noreply do GitHub (`205453170+patrickbrayam911@users.noreply.github.com`) e o nome `patrickbrayam911`. O e-mail privado está ativo na conta, e este repositório tem esse e-mail no `git config` local.
- **CI:** o `ci.yml` usa as actions v7, no Node 24, e não mostra mais o aviso do Node 20.
- **`gh`:** instalado em `~/.local/bin` e conectado à conta `patrickbrayam911`.

## Rodadas anteriores (até 05/12/2026)

1. **Bloco A: acessibilidade e textos.** Rótulos, foco, link para pular o menu, estado sem JavaScript (o botão de envio nasce desabilitado) e varredura axe (WCAG 2.2 AA) em 390 e 1440px.
2. **Bloco B: base do projeto.** CSS formatado com Prettier, originais fora do git, README em português e CI no GitHub Actions (formatação, build e testes).
3. **Blocos C e D: conteúdo e confiança.** Identificação da OAB no rodapé, dados de contato, FAQ, página de privacidade (LGPD), cabeçalho fixo e seção `#responsavel` com um advogado responsável. Todos os dados reais estão entre `[colchetes]`.
4. **Duas críticas Impeccable (26/36 cada).** Todos os P1, P2 e P3 foram corrigidos. Os registros estão em `.impeccable/critique/`.
   - Mensagem principal reescrita, para pessoas e empresas.
   - Formulário com erros em português embaixo de cada campo, prévia ao vivo da mensagem e **modo demonstração** enquanto o número do WhatsApp for o de exemplo.
   - Menu hambúrguer até 960px, menu marcando a seção atual e cabeçalho que encolhe ao rolar.
   - Barra fixa de contato no celular.
   - Fotos novas geradas no Leonardo.ai: a porta entreaberta e a sala de conversa com água.
   - Comando `npm run verificar:publicacao`, que lista os campos de modelo que faltam preencher.
5. **Hero animado em SVG.** Hoje é a alternativa da escultura 3D, e continua sendo o que aparece sem GPU e com movimento reduzido.
   - **Entrada (cerca de 3 segundos):** as lâminas descem e se encontram, o vértice acende e o halo se abre.
   - **Depois:** um brilho de lâmpada percorre as lâminas a cada 12 segundos e pausa fora da tela.
   - **Movimento reduzido:** a marca aparece parada.
   - Os tempos ficam em `styles.css`, na seção "Marca vértice".

## Próximos passos

1. **Conferir a escultura 3D num aparelho com GPU,** no site publicado e no celular: cor do bronze, velocidade do balanço e enquadramento. Até agora ela só foi vista em capturas com renderização por software.
2. **Antes de servir a um escritório real** (`npm run verificar:publicacao` lista tudo o que falta):
   - número real do WhatsApp, em dois lugares do `index.html`, e o prazo de retorno em `data-response-time`;
   - nome e OAB do advogado responsável, da sociedade e do responsável técnico; endereço, telefone e e-mail;
   - contato do encarregado de dados e data na página de privacidade;
   - `og:url` e `og:image` com URL absoluta (hoje é `/images/og-vertice.jpg`);
   - se o site sair do GitHub Pages para a raiz de um domínio (Netlify, Vercel, Cloudflare Pages), o build sem `BASE_PATH` já funciona.
3. **Pendência opcional:** a escala de tamanhos de fonte no cabeçalho de tokens do `DESIGN.md` não bate exatamente com o CSS. Para corrigir, rode `/impeccable document`. O `DESIGN.md` também ainda não descreve a escultura 3D.

## Lembretes para quem continuar

- **Trabalho novo:** crie uma branch a partir da `main` e abra um PR; o CI roda nele. O merge na `main` publica o site.
- **Servidor de desenvolvimento:** o Vite 8 não aceita dois servidores do mesmo projeto. Pare o `npm run dev` antes de `npm test` e religue depois.
- **Repositório público:**
  - nunca versione caminhos absolutos da máquina (`/home/...`) nem o e-mail pessoal;
  - os commits deste projeto saem com o e-mail noreply.
- **Regras de conteúdo:** nunca invente advogados, números de OAB, depoimentos, resultados ou estatísticas, nem prometa resultado. Mantenha o aviso de "Layout demonstrativo" no rodapé.
- **Imagens:** são geradas no Leonardo.ai com os prompts do `prompt.md`. Os originais vão para `design/imagens-originais/` (fora do git) e os WebP para `public/images/`.
- **Evidências da reconstrução 3D:** as pesadas (renders, mapas de material, recortes) ficam fora do git e podem ser refeitas a partir das fotos originais.

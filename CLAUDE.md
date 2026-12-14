# Manutenção do portfólio · regras para o agente

> O agente semanal cuida de cinco sites. As regras gerais e as de cada site estão em `MANUTENCAO.md`; este arquivo detalha só o portfólio.

Este repositório é o site portfólio do Gabriel Cunha, publicado em https://gorc-supply.github.io/ pelo GitHub Pages direto do branch `main`, sem build (HTML, CSS e JS estáticos, com `.nojekyll`). Tudo que entra no `main` vai pro ar em minutos, então o agente nunca faz commit direto no `main`: trabalha num branch `manutencao/AAAA-MM-DD` e abre um Pull Request para o Gabriel revisar.

## Como o site está montado

- `index.html` é a página inicial (seções `#metodo`, `#projetos`, `#historias`, `#trajetoria`, `#ferramentas`, `#contato`). Os projetos ficam em páginas por tema: `opme.html`, `planejamento.html`, `dados.html`, `azure.html` e `outros.html`.
- `curriculo.html` e `curriculo-en.html` são o currículo em PT e EN; `stories/` guarda as histórias de dados em EN, PT (`.pt.html`) e ES (`.es.html`).
- O site é trilíngue. O português está no próprio HTML; inglês e espanhol ficam no dicionário `T` de `assets/site.js`, ligados pelos atributos `data-i` (texto) e `data-ia` (alt de imagem). Qualquer texto novo ou alterado precisa da tradução EN e ES correspondente no `site.js`, com a mesma chave.
- Imagens são `.webp` em `img/`, sempre em par: `nome.webp` (cheia) e `nome-t.webp` (miniatura). Vídeos ficam em `video/`.
- Quando mudar `assets/site.css` ou `assets/site.js`, atualize o `?v=AAAAMMDD` das tags que os carregam em todas as páginas, para furar o cache.
- Movimento e tipografia (V6, referência ugocompany.com.br com a paleta do site): o bloco `V6 · movimento` no fim de `assets/site.css` e de `assets/site.js` cuida dos títulos numerados com a última palavra em dourado (feito por JS, então o texto dos títulos fica sem `<em>`), das palavras do título do hero que sobem, da revelação ao rolar, do contador nos números do hero, do carrossel de pílulas em `#projetos` (montado em cima dos `article.hc` de `.tm`, então os cards continuam sendo HTML comum), do modal que sobe como folha e da transição entre páginas (`@view-transition`). Tudo respeita `prefers-reduced-motion`. Card novo em `#projetos` entra como mais um `article.hc` dentro de `.tm`: o carrossel o pega sozinho. Nesse bloco, posições são lidas por `IntersectionObserver`/`ResizeObserver`, nunca com `getBoundingClientRect` no carregamento (o Lighthouse acusa reflow forçado), e os pontos do carrossel têm 24px de área de toque.
- Galeria do topo (V7/V8): faixas que expandem no hover, logo abaixo do texto do hero, no lugar da antiga foto. A primeira faixa é a foto (`img/gabriel-faixa.webp`, carregada já de início porque é o maior elemento do topo); as outras são os projetos em vídeo, com a imagem em `data-src` (o JS só a carrega no `load` da página, para não ficar na frente do LCP) e o vídeo carregado só quando a faixa abre. O bloco `V7 · galeria` no fim de `assets/site.css` e de `assets/site.js` cuida dela, e o `V8 · topo` no CSS arruma o texto do hero em duas colunas. Projeto novo com vídeo entra como mais um `figure.gi` com `data-v`. Para não repetir conteúdo: a legenda da foto não repete o texto do hero, e os números dos projetos ficam em "Problemas que eu já resolvi", não nas faixas.
- Commits seguem o padrão já usado no histórico: Conventional Commits em inglês (`fix:`, `feat:`, `style:`, `chore:`).

## O que fazer em cada rodada

1. **Saúde do site.** Leia as issues abertas com o rótulo `site-health` e as últimas execuções dos workflows `Site health` e `Acordar apps Streamlit`. Corrija o que der: link quebrado, imagem faltando, alt vazio, problema de acessibilidade ou de SEO apontado pelo Lighthouse, peso de imagem. Se um link externo morreu e não há substituto óbvio, não invente: anote no PR.
2. **Projetos do GitHub.** Compare os repositórios públicos de `gorc-supply` com o que o site mostra. Repositório novo que parece projeto de portfólio (tem README e não é fork) vira sugestão de card na página do tema certo, seguindo o padrão dos cards vizinhos, com texto em PT, EN e ES. Repositório já listado que mudou bastante (README novo, release, demo nova) pode ter o card atualizado. Projeto que sumiu ou foi arquivado: avise no PR, não apague o card sozinho.
3. **Melhorias pequenas.** Só o que for claramente melhor e de baixo risco: metadados (`description`, Open Graph), consistência entre as três línguas, datas e contagens desatualizadas, acessibilidade. Nada de redesenho, troca de paleta, fonte ou estrutura de navegação sem o Gabriel pedir.

## Limites

- Não altere o currículo (`curriculo*.html`) além de corrigir link quebrado: o conteúdo de carreira é decisão do Gabriel.
- Não invente números, resultados, certificações ou experiências. Texto de card sai do README e do código do próprio projeto.
- Se não houver nada para corrigir nem atualizar, não abra PR. Comente o resumo da rodada na issue fixa `Diário de manutenção` (crie se não existir).
- O PR deve ter, em português: o que foi corrigido, o que foi atualizado, o que ficou pendente e precisa do Gabriel, e como conferir (links das páginas afetadas).

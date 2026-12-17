# Instruções para agentes (Codex, ChatGPT e outros)

As regras deste repositório estão no `CLAUDE.md`. Leia e siga o `CLAUDE.md` inteiro antes de qualquer mudança: ele vale para qualquer agente, não só para o Claude. Se este arquivo e o `CLAUDE.md` discordarem, vale o `CLAUDE.md`.

## Regras gerais

- Trabalhe numa branch própria e abra Pull Request para o Gabriel revisar. Nunca faça commit direto na `main`, push forçado, merge ou deploy.
- Rode as verificações do projeto (abaixo) antes de abrir o PR. PR com verificação falhando não sai: descreva o problema no PR.
- Nunca leia, grave ou peça segredos, chaves, tokens ou senhas.
- Não invente números, resultados, clientes ou textos de marketing. Todo número precisa de fonte.
- Fale com o Gabriel em português.

## Antes de começar

Leia também o `MANUTENCAO.md`, que tem as regras gerais dos cinco sites do Gabriel.

## Lembretes deste projeto

- Tudo que entra na `main` vai para o ar em minutos (GitHub Pages, sem build).
- O site é trilíngue: texto novo ou alterado precisa da tradução EN e ES no dicionário `T` de `assets/site.js`.
- Ao mudar `assets/site.css` ou `assets/site.js`, atualize o `?v=AAAAMMDD` em todas as páginas.
- Não altere o currículo (`curriculo*.html`) além de corrigir link quebrado.
- Commits em Conventional Commits, em inglês.

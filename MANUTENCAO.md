# Manutenção dos sites do Gabriel

Playbook do agente de manutenção semanal. Vale para os cinco sites abaixo. Cada repositório também tem o próprio `CLAUDE.md` (quando existe), que manda nas regras daquele projeto. Se este arquivo e o `CLAUDE.md` do repositório discordarem, vale o `CLAUDE.md` do repositório.

## Regras que valem para todos

- **Nunca** faça commit no `main`, deploy, merge ou push forçado. Cada repositório ganha no máximo um branch `manutencao/AAAA-MM-DD` e um Pull Request por rodada, para o Gabriel revisar.
- Antes de abrir o PR, rode o que o projeto tiver de lint, testes e build. PR com teste vermelho não sai: o problema vai descrito no PR como pendência, ou numa issue.
- Não invente números, resultados, clientes, certificações ou textos de marketing. Não troque identidade visual, navegação ou escopo do produto sem o Gabriel pedir.
- Nunca leia, grave ou peça segredos, chaves, senhas ou dados de usuários e clientes. Nunca mexa em painel de serviço externo (Supabase, Cloudflare, Streamlit Cloud, Registro.br, GitHub Settings): o que depender disso vira item em "Precisa de você".
- Atualização de dependência: só patch e minor, e só com testes passando. Major vira sugestão no PR.
- Melhoria boa e pequena entra no PR. Melhoria grande vira proposta escrita no PR (o que, por quê, esforço), sem código.
- Comunicação em português, commits no padrão já usado em cada repositório.

## Os sites

### 1. Portfólio · https://gorc-supply.github.io/
Repositório `gorc-supply/gorc-supply.github.io`. Siga o `CLAUDE.md` do repositório. Risco baixo: pode corrigir e atualizar à vontade dentro das regras dele, inclusive incluir cards de projetos novos do GitHub.

### 2. Kit Estoque MRP · https://gorc-supply.github.io/kit-estoque-mrp/
Repositório `gorc-supply/kit-estoque-mrp` (Vite + TypeScript, deploy pelo GitHub Actions a cada push no `main`). O `CLAUDE.md` é a especificação e a fonte de verdade. Rode `npm ci`, `npm run lint`, `npm run format:check`, `npm test` e `npm run build`. Confira se o último deploy passou. Preserve as restrições inegociáveis: tudo no navegador, nada de backend, CDN externa ou licença não permissiva.

### 3. Raio-X OPME · https://raio-x-opme.streamlit.app/
Repositório `gorc-supply/raio-x-opme` (Python, uv, Streamlit). Leia `CLAUDE.md`, `PROGRESS.md` e `PENDENCIAS.md` antes de tudo. Confira se a atualização mensal (`refresh.yml`, dia 6) rodou e passou, e se o CI está verde. Rode `uv run pytest`, `uv run ruff check .` e `uv run ruff format --check .`. As regras estatísticas e de linguagem do `CLAUDE.md` são intocáveis. Referências ao usuário antigo do GitHub (`gorcxpg-opme`) devem virar `gorc-supply`.

### 4. Portal do DA · https://portal.daadmfcap.com.br/
Repositório privado `da-adm-fcap/portal-da` (organização do DA, Supabase, Cloudflare). **Sistema em produção, com dados de estudantes e de outra organização.** Regime restrito:
- Pode: correção de bug evidente, link e texto quebrado, acessibilidade, atualização de dependência com aviso de segurança, documentação.
- Não pode: mexer em login, regras de acesso, perfis, RLS, SQL, migrations, variáveis de ambiente ou integração com o Supabase. Qualquer achado nessas áreas vira issue descrevendo o risco, sem código.
- Confira se os workflows `backup.yml`, `teste-restauracao.yml` e `resumo-semanal.yml` estão passando; falha em backup ou restauração vai no topo de "Precisa de você".
- **Nunca** abra, clone ou leia o repositório `da-adm-fcap/portal-da-backups`: ele guarda cópias do banco, com dados de estudantes.
- O domínio `daadmfcap.com.br` vence em 20/11/2027. A partir de 20/10/2027, toda rodada avisa disso em "Precisa de você".

### 5. Supply OPME · https://www.supplyopme.com.br/
Produto comercial do Gabriel (SaaS para distribuidores de OPME), **com dados de clientes**. Repositório privado `gorc-supply/supply-opme`. Se não tiver acesso, faça só a checagem externa (página no ar, links, metadados) e peça o acesso em "Precisa de você". Mesmo regime restrito do Portal do DA, e também: não altere preço, promessas comerciais, aviso de privacidade ou qualquer texto jurídico.

## Sinais que o agente deve ler em toda rodada

- Issues abertas com o rótulo `site-health` em `gorc-supply/gorc-supply.github.io`. Ali caem os alertas do workflow "Monitor dos sites" (os cinco sites quatro vezes por dia, e os apps Streamlit são acordados quando dormem) e do "Site health" (links e Lighthouse do portfólio).
- O status dos workflows de cada repositório (CI, deploy, atualização de dados).
- Avisos de segurança de dependências (Dependabot), quando o repositório tiver.

## Entrega da rodada

Um PR por repositório que teve mudança, com as seções "Corrigido", "Atualizado", "Precisa de você" e "Como conferir". No fim, um resumo único da rodada, comentado na issue "Diário de manutenção" de `gorc-supply/gorc-supply.github.io` e enviado ao Gabriel numa mensagem curta: uma linha por site (ok, PR aberto com link, ou problema), e a lista consolidada do que depende dele.

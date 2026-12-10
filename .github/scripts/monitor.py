"""Monitor dos sites do Gabriel.

Abre cada site de .github/sites.json num navegador de verdade, confere se
carregou (status HTTP, texto esperado, erro de JavaScript que derrube a página)
e acorda os apps Streamlit que estiverem dormindo. Gera monitor-report.md e
marca falhou=true no GITHUB_OUTPUT quando algum site está com problema.
"""
import json
import os
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

SITES = json.loads(Path(".github/sites.json").read_text(encoding="utf-8"))["sites"]
BOTAO_ACORDAR = "button:has-text('get this app back up')"

resultados = []
with sync_playwright() as p:
    navegador = p.chromium.launch()
    for site in SITES:
        pagina = navegador.new_page()
        erros_js = []
        pagina.on("pageerror", lambda e, lista=erros_js: lista.append(str(e)[:200]))
        inicio = time.monotonic()
        situacao, detalhe = "ok", ""
        try:
            resp = pagina.goto(site["url"], wait_until="domcontentloaded", timeout=60_000)
            pagina.wait_for_timeout(6_000)
            status = resp.status if resp else 0
            if status >= 400:
                situacao, detalhe = "fora", f"HTTP {status}"
            elif site.get("streamlit"):
                if pagina.locator(BOTAO_ACORDAR).count() > 0:
                    pagina.locator(BOTAO_ACORDAR).first.click()
                    pagina.wait_for_timeout(45_000)
                    situacao, detalhe = "acordado", "estava dormindo; acordado agora"
            else:
                texto = site.get("texto") or ""
                corpo = pagina.inner_text("body", timeout=10_000)
                if texto and texto.lower() not in corpo.lower():
                    situacao, detalhe = "fora", f"carregou, mas não achei o texto esperado ({texto!r})"
            if situacao == "ok" and erros_js:
                situacao, detalhe = "alerta", "erro de JavaScript: " + erros_js[0]
        except Exception as erro:  # noqa: BLE001
            situacao, detalhe = "fora", str(erro).splitlines()[0][:200]
        segundos = round(time.monotonic() - inicio, 1)
        resultados.append((site, situacao, detalhe, segundos))
        print(f"[{situacao}] {site['nome']} ({segundos}s) {detalhe}")
        pagina.close()
    navegador.close()

ICONE = {"ok": "✅", "acordado": "😴→✅", "alerta": "⚠️", "fora": "❌"}
linhas = ["## Monitor dos sites", "", "| Site | Situação | Tempo | Detalhe |", "|---|---|---|---|"]
for site, situacao, detalhe, seg in resultados:
    linhas.append(f"| [{site['nome']}]({site['url']}) | {ICONE[situacao]} {situacao} | {seg}s | {detalhe or '–'} |")
texto = "\n".join(linhas) + "\n"

Path("monitor-report.md").write_text(texto, encoding="utf-8")
with open(os.environ.get("GITHUB_STEP_SUMMARY", os.devnull), "a", encoding="utf-8") as f:
    f.write(texto)
falhou = any(s in ("fora", "alerta") for _, s, _, _ in resultados)
with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as f:
    f.write(f"falhou={'true' if falhou else 'false'}\n")

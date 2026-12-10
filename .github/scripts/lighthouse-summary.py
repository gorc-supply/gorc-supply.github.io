"""Lê o manifest do Lighthouse CI e gera um resumo em Markdown.

Escreve lighthouse-report.md, anexa ao resumo do job e marca below=true
quando alguma categoria de alguma página fica abaixo da meta.
"""
import json
import os
from urllib.parse import urlparse

META = {"performance": 0.85, "accessibility": 0.9, "best-practices": 0.9, "seo": 0.9}
NOMES = {"performance": "Perf.", "accessibility": "Acess.", "best-practices": "Boas prát.", "seo": "SEO"}

manifest = json.loads(os.environ.get("MANIFEST") or "[]")
links = json.loads(os.environ.get("LINKS") or "{}")

linhas = ["| Página | " + " | ".join(NOMES.values()) + " | Relatório |",
          "|---|" + "---|" * (len(NOMES) + 1)]
abaixo = []
for run in manifest:
    if not run.get("isRepresentativeRun", True):
        continue
    url = run["url"]
    pagina = urlparse(url).path or "/"
    celulas = []
    for cat, meta in META.items():
        nota = run.get("summary", {}).get(cat)
        if nota is None:
            celulas.append("–")
            continue
        marca = "" if nota >= meta else " ⚠️"
        if marca:
            abaixo.append(f"{pagina}: {NOMES[cat]} {round(nota * 100)} (meta {round(meta * 100)})")
        celulas.append(f"{round(nota * 100)}{marca}")
    rel = links.get(url, "")
    linhas.append(f"| {pagina} | " + " | ".join(celulas) + f" | {'[ver](' + rel + ')' if rel else '–'} |")

texto = "## Lighthouse\n\n" + "\n".join(linhas) + "\n"
if abaixo:
    texto += "\n**Abaixo da meta:**\n\n" + "\n".join(f"- {a}" for a in abaixo) + "\n"
elif not manifest:
    texto += "\nNenhum resultado encontrado (o Lighthouse pode ter falhado antes de rodar).\n"

with open("lighthouse-report.md", "w", encoding="utf-8") as f:
    f.write(texto)
with open(os.environ.get("GITHUB_STEP_SUMMARY", os.devnull), "a", encoding="utf-8") as f:
    f.write(texto)
with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as f:
    f.write(f"below={'true' if abaixo else 'false'}\n")
print(texto)

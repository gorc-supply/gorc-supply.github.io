"""Generate a deterministic public snapshot. Run from the repository root."""
import json
from pathlib import Path
from urllib.request import Request, urlopen

OWNER = "gorc-supply"
# Repositórios que nenhum card usa e que mudam sozinhos (o próprio site e o
# README do perfil, regerado todo dia). Sem eles, a automação não abre PR à toa.
SKIP = {OWNER + ".github.io", OWNER}


def api(path):
    request = Request("https://api.github.com/" + path, headers={
        "Accept": "application/vnd.github+json", "User-Agent": OWNER + "-portfolio"
    })
    with urlopen(request, timeout=30) as response:
        return json.load(response)


def snapshot():
    rows = {}
    page = 1
    while True:
        repos = api(f"users/{OWNER}/repos?type=owner&per_page=100&page={page}")
        for repo in repos:
            if repo["private"] or repo["owner"]["login"] != OWNER or repo["name"] in SKIP:
                continue
            name = repo["name"]
            commits = api(f"repos/{OWNER}/{name}/commits?per_page=1")
            rows[name] = {
                "url": repo["html_url"],
                "language": repo["language"],
                "updated": commits[0]["commit"]["committer"]["date"]
            }
        if len(repos) < 100:
            break
        page += 1
    if not rows:
        raise RuntimeError("No public repositories returned")
    return rows


if __name__ == "__main__":
    data = json.dumps(snapshot(), indent=2, sort_keys=True, ensure_ascii=False)
    Path("assets/repositories.json").write_text(data + "\n", encoding="utf-8", newline="\n")

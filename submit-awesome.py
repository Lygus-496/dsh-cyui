"""Submit CYUI to awesome-dsh-plugin: fork, add the entry file, open the PR."""
import base64
import json
import subprocess
import sys
import time
import urllib.error
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

cred = subprocess.run(["git", "credential", "fill"], input="protocol=https\nhost=github.com\n\n",
                      capture_output=True, text=True).stdout
TOKEN = next((l.split("=", 1)[1].strip() for l in cred.splitlines() if l.startswith("password=")), "")
if not TOKEN:
    raise SystemExit("no token")

UP_OWNER, UP_REPO = "awesome-dsh-plugin", "awesome-dsh-plugin"
ME = "Lygus-496"
HEAD_BRANCH = "add-dsh-cyui"
ENTRY_PATH = "data/plugins/Lygus-496__dsh-cyui.yml"

H = {"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json", "User-Agent": "cyui-submit"}


def call(method, url, payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = dict(H)
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            raw = resp.read()
            return resp.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as err:
        return err.code, err.read().decode("utf-8", "replace")


YAML = """url: https://github.com/Lygus-496/dsh-cyui
name: Lygus-496/dsh-cyui
category: theme
description:
  en: 'Dark ambience theme for DeepSeek Harness with an importable wallpaper layer (zoom, fill, align, dim, frost), a call-style launch screen, and cyber data effects.'
  zh: 'DeepSeek Harness 的深色氛围主题：可导入的壁纸（缩放、填充、对齐、压暗、磨砂）、来电式启动屏与赛博数据流光效。'
icon: https://raw.githubusercontent.com/Lygus-496/dsh-cyui/main/assets/icon-180.png
"""

# 1) fork
status, fork = call("GET", f"https://api.github.com/repos/{ME}/{UP_REPO}")
if status == 404:
    print("forking…")
    status, body = call("POST", f"https://api.github.com/repos/{UP_OWNER}/{UP_REPO}/forks")
    print("fork request:", status, body if isinstance(body, str) else body.get("full_name"))
    for _ in range(20):
        time.sleep(3)
        status, fork = call("GET", f"https://api.github.com/repos/{ME}/{UP_REPO}")
        if status == 200:
            break
print("fork:", status, fork.get("full_name") if isinstance(fork, dict) else fork)

# wait until fork is usable (parent exists and default branch sha present)
for _ in range(20):
    status, ref = call("GET", f"https://api.github.com/repos/{ME}/{UP_REPO}/git/ref/heads/{fork['default_branch']}")
    if status == 200:
        break
    time.sleep(3)
if status != 200:
    raise SystemExit(f"fork ref unavailable: {status} {ref}")
base_sha = ref["object"]["sha"]
print("fork main:", base_sha[:10])

# sync fork with upstream (in case fork is behind)
status, up = call("GET", f"https://api.github.com/repos/{UP_OWNER}/{UP_REPO}/git/ref/heads/{fork['default_branch']}")
if status == 200 and up["object"]["sha"] != base_sha:
    print("upstream moved; merging upstream into fork via API not needed for adding a new file — using fork head")
    pass

# 2) create branch
status, res = call("POST", f"https://api.github.com/repos/{ME}/{UP_REPO}/git/refs",
                   {"ref": f"refs/heads/{HEAD_BRANCH}", "sha": base_sha})
print("branch:", status)

# 3) put file
status, res = call("PUT", f"https://api.github.com/repos/{ME}/{UP_REPO}/contents/{ENTRY_PATH}",
                   {"message": "Add Lygus-496/dsh-cyui", "content": base64.b64encode(YAML.encode("utf-8")).decode(), "branch": HEAD_BRANCH})
print("file:", status, res.get("commit", {}).get("sha", "")[:10] if isinstance(res, dict) else str(res)[:200])

# 4) PR
PR_BODY = """Adds an entry for [CYUI](https://github.com/Lygus-496/dsh-cyui).

- `category: theme` (Themes & Appearance)
- `package.json` declares `dsh.bundle.patch` (`cordis.patch.yml`) and `dsh.client` (`platform: web`)
- Repo topics include `dsh-plugin`; repo created 2026-11-14
- Installable from source; prebuilt `lib/client.js` ships in the repo, no build scripts
- 180px storefront icon at `assets/icon-180.png`
"""

status, pr = call("POST", f"https://api.github.com/repos/{UP_OWNER}/{UP_REPO}/pulls",
                  {"title": "Add Lygus-496/dsh-cyui", "head": f"{ME}:{HEAD_BRANCH}", "base": fork["default_branch"], "body": PR_BODY})
if status == 201:
    print("PR:", pr["html_url"])
else:
    print("PR failed:", status, str(pr)[:500])

"""Update the v2.1.2 GitHub release: curated notes + rebuilt asset (with CHANGELOG)."""
import json
import subprocess
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(r"C:\Users\lenovo\Documents\deepseek-harness\default-workspace\plugins\dsh-cyui")
OWNER, REPO, TAG = "Lygus-496", "dsh-cyui", "v2.1.2"
API = "https://api.github.com"

cred = subprocess.run(
    ["git", "credential", "fill"],
    input="protocol=https\nhost=github.com\n\n",
    capture_output=True, text=True, cwd=str(ROOT),
).stdout
token = next((l.split("=", 1)[1].strip() for l in cred.splitlines() if l.startswith("password=")), "")
if not token:
    raise SystemExit("no token")

HEADERS = {"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json",
           "User-Agent": "cyui-release"}


def call(method, url, payload=None, raw=None, ctype="application/json"):
    data = raw if raw is not None else (json.dumps(payload).encode() if payload is not None else None)
    req = urllib.request.Request(url, data=data, method=method, headers=dict(HEADERS))
    if data is not None:
        req.add_header("Content-Type", ctype)
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            body = resp.read()
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as err:
        raise SystemExit(f"{method} {url} -> {err.code}: {err.read().decode('utf-8', 'replace')[:400]}")


body = """## CYUI 2.1.2

适配 DSH **0.4.0-rc.2**，修复升级后壁纸导入不显示、启动屏重复出现的问题。

### 修复

- **启动屏不再出现两次**：宿主注入的来电屏被点击关闭后，客户端兜底屏把「元素已不存在」误判为「宿主没有注入」，于是又补了一份 —— 表现为启动延迟、需要点击两次。现在宿主在启动屏旁留下一个永不消失的标记 `#dsh-cyui-boot-marker`，客户端只在 `#dsh-cyui-boot` 与标记都不存在时才创建兜底屏。
- **导入壁纸后不显示**：0.4.0 外壳给 `body` 加了背景色，而壁纸原先只靠样式表规则画在 `html` 上。现在导入时同时以内联 `important` 写入 `html` 的合成 `background-image`（暗角 + 可调压暗渐变 + 图片），宿主样式表无法覆盖；调整压暗时重新合成，移除自定义图时一并清理。
- 背景面板底部新增诊断行：`wallVar=… · htmlImgLen=… · bodyBg=… · htmlBg=…`，用来判断图片是否进页面、哪一层在挡。

### 适配 DSH 0.4.0-rc.2

- 令牌 **163 个**：141 个 `--dsw-alias-*` + 22 个 `--dsw-specific-*`
- 新增 `--dsw-alias-appearance-selected-fill`、`--dsw-alias-appearance-selected-border`、`--dsw-alias-bg-presentation-stage`
- 清理 7 个早期正则切出来的碎片键
- 核对宿主类名与接口：`mP3x-q_frame` / `_centerCol` / `_rightbarCol` / `_bottomRow`、`an3WzG_*`、`GRgSLq_card`、`wtg9ga_root` 未变；`theme.register / setTheme / getTheme / theme/change`、`webServer.tapIndex / register` 未变

### 单主题（2.0.x）

- 取消 `cyui-night` / `cyui-dawn` 两套切换，只保留 `cyui`（深紫配暖灯）
- 覆盖 alias + specific 两层；不碰 static 设计系统原色
- 补齐 21 个此前漏掉的 `--dsw-specific-*`：菜单、输入框、提示气泡、侧栏玻璃等
- 修复菜单图标在嵌套结构里重复绘制；修复单主题改造遗留的浅色规则块

完整记录见仓库的 [CHANGELOG.md](https://github.com/Lygus-496/dsh-cyui/blob/main/CHANGELOG.md)。

### 安装

```
dsh plugin --profile desktop add https://github.com/Lygus-496/dsh-cyui/releases/download/v2.1.2/dsh-cyui-2.1.2.tgz
```

**装完重启一次。** 桌面端没有页面刷新，宿主侧改动（启动屏注入）必须重启；之后只改客户端可以点面板里的「刷新界面」。
"""

rel = call("GET", f"{API}/repos/{OWNER}/{REPO}/releases/tags/{TAG}")
call("PATCH", f"{API}/repos/{OWNER}/{REPO}/releases/{rel['id']}", {"name": "CYUI 2.1.2", "body": body})
print("release notes updated:", rel["html_url"])

# replace the asset so the tarball on GitHub also contains CHANGELOG.md
for asset in rel.get("assets", []):
    if asset["name"] == "dsh-cyui-2.1.2.tgz":
        call("DELETE", f"{API}/repos/{OWNER}/{REPO}/releases/assets/{asset['id']}")
        print("removed old asset")

tgz = ROOT / "dsh-cyui-2.1.2.tgz"
upload = f"https://uploads.github.com/repos/{OWNER}/{REPO}/releases/{rel['id']}/assets?name={tgz.name}"
asset = call("POST", upload, raw=tgz.read_bytes(), ctype="application/gzip")
print("uploaded:", asset["browser_download_url"], f"{asset['size']//1024} KB")

repo = call("GET", f"{API}/repos/{OWNER}/{REPO}")
print("repo:", repo["html_url"], "| default:", repo["default_branch"])

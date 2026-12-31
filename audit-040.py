"""Audit CYUI against the currently installed DSH (0.4.0-rc.2)."""
import json, re, struct
from pathlib import Path

ASAR = Path(r"D:\dsh\resources\app.asar")
OUT = Path(r"C:\Users\lenovo\Documents\deepseek-harness\default-workspace\plugins\dsh-cyui\.audit")
OUT.mkdir(exist_ok=True)

with ASAR.open("rb") as fh:
    _, hs, _, js = struct.unpack("<4I", fh.read(16))
    header = json.loads(fh.read(js).decode("utf-8"))
    fh.seek(8 + hs); data = fh.read()

def walk(node, prefix=""):
    for name, meta in node.get("files", {}).items():
        p = f"{prefix}{name}"
        if "files" in meta: yield from walk(meta, p + "/")
        else: yield p, meta

def extract(meta):
    if "offset" not in meta: return b""
    s = int(meta["offset"]); return data[s:s+int(meta["size"])]

ver = None
for path, meta in walk(header):
    if path == "package.json":
        try: ver = json.loads(extract(meta).decode("utf-8"))
        except Exception: pass
print("DSH desktop:", ver.get("name"), ver.get("version"))

bundles = {}
for path, meta in walk(header):
    if path.endswith("client.js") and ("ui-layout" in path or "ui-conversation" in path or "ui-sidebar/" in path or "client-ui-theme" in path):
        raw = extract(meta)
        if raw:
            bundles[path] = raw.decode("utf-8", "replace")
            print(f"  {path.split('node_modules/')[-1]} {len(raw)//1024} KB")

corpus = "\n".join(bundles.values())
(OUT / "bundles-040.txt").write_text(corpus, encoding="utf-8")

print("\n=== skeleton classes in 0.4.0-rc.2 ===")
for label in ("frame", "centerCol", "rightbarCol", "bottomRow", "overlayLayer", "sidebarCol", "drawerMask"):
    names = sorted(set(re.findall(r"\.[A-Za-z0-9_-]+_" + label + r"\b", corpus)))
    print(f"  {label:14} {', '.join(n.strip('.') for n in names) or 'MISSING'}")

print("\n=== conversation classes ===")
for label in ("root", "scrollBody", "composerSeat", "composerStack", "card", "bubble", "header", "item"):
    names = sorted(set(re.findall(r"\.[A-Za-z0-9_-]+_" + label + r"\b", corpus)))
    print(f"  {label:14} {', '.join(n.strip('.') for n in names[:4]) or 'MISSING'}")

print("\n=== token families ===")
for fam in ("--dsw-alias-", "--dsw-specific-", "--dsw-static-"):
    names = sorted(set(re.findall(re.escape(fam) + r"[a-z0-9][a-z0-9-]*", corpus)))
    print(f"  {fam:16} {len(names)}")
(OUT / "tokens-040.txt").write_text("\n".join(sorted(set(re.findall(r"--dsw-(?:alias|specific)-[a-z0-9][a-z0-9-]*", corpus)))), encoding="utf-8")

print("\n=== theme / webServer api ===")
for name in ("register", "setTheme", "getTheme", "theme/change", "tapIndex", "webServer"):
    print(f"  {name:14} {'YES' if name in corpus else 'no'}")

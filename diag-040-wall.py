"""1.1.0 — put a live probe inside the background panel.

The wallpaper is painted on <html> via --cyui-wall. After the 0.4.0 upgrade the
host added `background-color: var(--dsw-alias-bg-base)` on <body>, which can sit
on top of that picture. Before changing anything, make the panel show the facts:
is the variable set, does the computed background contain the image, and what is
painted on the root.
"""
from pathlib import Path

ROOT = Path(r"C:\Users\lenovo\Documents\deepseek-harness\default-workspace\plugins\dsh-cyui")
p = ROOT / "lib" / "client.template.js"
t = p.read_text(encoding="utf-8")

# a diagnostics line at the bottom of the panel
t = t.replace(
    '\t\t\'<div class="hint clear-wrap"><button class="clear" type="button">移除自定义图</button></div>\'',
    '\t\t\'<div class="hint clear-wrap"><button class="clear" type="button">移除自定义图</button></div>\',\n'
    '\t\t\'<div class="hint diag"></div>\'',
)

# fill it whenever the panel opens
t = t.replace(
    '''	wallBtn.addEventListener("click", () => {
		wallPanel.hidden = !wallPanel.hidden;
	});''',
    '''	const wallDiag = wallPanel.querySelector(".diag");
	const refreshDiag = () => {
		if (!wallDiag) return;
		const htmlStyle = window.getComputedStyle(document.documentElement);
		const bodyStyle = window.getComputedStyle(document.body);
		const wall = document.documentElement.style.getPropertyValue("--cyui-wall");
		wallDiag.textContent =
			`wallVar=${wall ? wall.slice(0, 18) + "…" : "(空)"} · htmlImgLen=${htmlStyle.backgroundImage.length}`
			+ ` · bodyBg=${bodyStyle.backgroundColor} · htmlBg=${htmlStyle.backgroundColor}`;
	};

	wallBtn.addEventListener("click", () => {
		wallPanel.hidden = !wallPanel.hidden;
		if (!wallPanel.hidden) refreshDiag();
	});''',
)

p.write_text(t, encoding="utf-8")
print("diag line:", ".diag" in t)

"""1.1.0 — wallpaper on <html> was invisible after the 0.4.0 update.

Two changes:
  1. paint the composite background inline on <html> with priority "important",
     so no host stylesheet can take the position back (the variable route stays
     as the restorable form)
  2. the background panel prints a one-line diagnostic: whether --cyui-wall is
     set, how long the computed background-image is, and what body/html paint
"""
from pathlib import Path

ROOT = Path(r"C:\Users\lenovo\Documents\deepseek-harness\default-workspace\plugins\dsh-cyui")
p = ROOT / "lib" / "client.template.js"
t = p.read_text(encoding="utf-8")

# ---- 1. state + inline paint helper -------------------------------------
old_apply = '''	const applyWallPrefs = (next) => {
		const target = document.documentElement;'''
new_apply = '''	let wallData = null;   // the imported picture (data URL), kept for repainting

	/** Compose the same three layers as the stylesheet rule, inline, important.
	 *  Inline-important beats every stylesheet declaration, so a host rule that
	 *  paints <html> or <body> can no longer hide the picture. */
	const paintInlineWall = () => {
		const target = document.documentElement;
		if (!wallData) {
			target.style.removeProperty("background-image");
			return;
		}
		const cs = window.getComputedStyle(target);
		const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
		const dimTop = v("--cyui-dim-top", ".34");
		const dimMid = v("--cyui-dim-mid", ".04");
		const dimBot = v("--cyui-dim-bottom", ".40");
		const image = "radial-gradient(120% 90% at 50% 42%, rgba(12,10,16,0) 26%, rgba(12,10,16,.30) 72%, rgba(12,10,16,.64) 100%), "
			+ `linear-gradient(180deg, rgba(12,10,16,${dimTop}), rgba(12,10,16,${dimMid}) 22%, rgba(12,10,16,${dimMid}) 70%, rgba(12,10,16,${dimBot})), `
			+ `url("${wallData}")`;
		target.style.setProperty("background-image", image, "important");
	};

	const applyWallPrefs = (next) => {
		const target = document.documentElement;'''
if old_apply in t:
    t = t.replace(old_apply, new_apply, 1)
    print("state + helper inserted")
else:
    print("MISS applyWallPrefs")

# repaint inline gradients when dim/zoom change
old_tail = '''		const glass = Number(next.glass);
		target.style.setProperty("--cyui-glass", `${Number.isFinite(glass) ? glass : 0}px`);
	};'''
new_tail = '''		const glass = Number(next.glass);
		target.style.setProperty("--cyui-glass", `${Number.isFinite(glass) ? glass : 0}px`);
		paintInlineWall();
	};'''
if old_tail in t:
    t = t.replace(old_tail, new_tail, 1)
    print("applyWallPrefs repaints")
else:
    print("MISS applyWallPrefs tail")

# ---- 2. paintWall / clear ------------------------------------------------
old_paint = '''	const paintWall = (dataUrl) => {
		document.documentElement.style.setProperty("--cyui-wall", `url("${dataUrl}")`);
	};'''
new_paint = '''	const paintWall = (dataUrl) => {
		wallData = dataUrl;
		document.documentElement.style.setProperty("--cyui-wall", `url("${dataUrl}")`);
		paintInlineWall();
	};'''
if old_paint in t:
    t = t.replace(old_paint, new_paint, 1)
    print("paintWall updated")
else:
    print("MISS paintWall")

old_clear = '''		try { localStorage.removeItem(WALL_DATA_KEY); } catch { /* ignore */ }
		document.documentElement.style.removeProperty("--cyui-wall");
		wallSay("已移除，使用默认底");'''
new_clear = '''		try { localStorage.removeItem(WALL_DATA_KEY); } catch { /* ignore */ }
		wallData = null;
		document.documentElement.style.removeProperty("--cyui-wall");
		document.documentElement.style.removeProperty("background-image");
		wallSay("已移除，使用默认底");'''
if old_clear in t:
    t = t.replace(old_clear, new_clear, 1)
    print("clear updated")
else:
    print("MISS clear")

# ---- 3. diagnostic line --------------------------------------------------
t = t.replace(
    '\t\t\'<div class="hint clear-wrap"><button class="clear" type="button">移除自定义图</button></div>\'',
    '\t\t\'<div class="hint clear-wrap"><button class="clear" type="button">移除自定义图</button></div>\',\n'
    '\t\t\'<div class="hint diag"></div>\'',
)

t = t.replace(
    '''	wallBtn.addEventListener("click", () => {
		wallPanel.hidden = !wallPanel.hidden;
	});''',
    '''	const wallDiag = wallPanel.querySelector(".diag");
	const refreshDiag = () => {
		if (!wallDiag) return;
		const htmlCs = window.getComputedStyle(document.documentElement);
		const bodyCs = window.getComputedStyle(document.body);
		wallDiag.textContent =
			`wallVar=${document.documentElement.style.getPropertyValue("--cyui-wall") ? "set" : "empty"}`
			+ ` · htmlImgLen=${htmlCs.backgroundImage.length}`
			+ ` · bodyBg=${bodyCs.backgroundColor}`
			+ ` · htmlBg=${htmlCs.backgroundColor}`;
	};
	wallBtn.addEventListener("click", () => {
		wallPanel.hidden = !wallPanel.hidden;
		if (!wallPanel.hidden) refreshDiag();
	});''',
)
print("diag:", ".diag" in t)

p.write_text(t, encoding="utf-8")

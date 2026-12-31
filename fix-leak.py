"""Delete the daylight rule bodies that lost their selector.

My single-scheme pass stripped `html[data-cyui-mode="dawn"]` from the selector
but left the declaration block behind, and those blocks sat *after* the dark
rules. Equal specificity, later wins — so the light values took over every pane,
popup and bubble. That is the regression.

Each block below is now unconditional, which is exactly wrong.
"""
from pathlib import Path

p = Path(r"C:\Users\lenovo\Documents\deepseek-harness\default-workspace\plugins\dsh-cyui\lib\client.template.js")
t = p.read_text(encoding="utf-8")

BLOCKS = [
    # the daylight wallpaper overlay, which also swallowed the dark one
    '''{
	background-image:
		linear-gradient(rgba(250, 246, 238, .34), rgba(250, 246, 238, .34)),
		radial-gradient(120% 90% at 50% 42%, rgba(250,246,238,.05) 26%, rgba(250,246,238,.42) 72%, rgba(250,246,238,.78) 100%),
		var(--cyui-wall, none) !important;
}
''',
    '''[class*="_popup"] {
	background-color: rgba(250, 247, 242, .98) !important;
}
''',
    '''[class*="_Bubble"] {
	background-color: rgba(255, 252, 246, .88) !important;
	color: #241d2c !important;
}
''',
    '''[class*="_centerCol"] {
	background-color: rgba(250, 247, 242, .42) !important;
}
''',
    # the lighter bubble variant row that also lost its gate
    '''html[data-cyui-mode="dawn"] [class*="_bubble"],
html[data-cyui-mode="dawn"] [class*="_Bubble"] {
	background-color: rgba(255, 252, 246, .88) !important;
	color: #241d2c !important;
}
''',
]

removed = 0
for block in BLOCKS:
    if block in t:
        t = t.replace(block, "")
        removed += 1

# anything still gated on a mode that no longer exists
import re
t = re.sub(r'html\[data-cyui-mode="[a-z]+"\]\s*', "", t)

p.write_text(t, encoding="utf-8")
print(f"removed {removed} leaked blocks")
print("remaining light rgba:", len(re.findall(r"rgba\(25[0-9],\s*2[0-9][0-9]", t)))
print("remaining mode refs:", t.count("data-cyui-mode"))

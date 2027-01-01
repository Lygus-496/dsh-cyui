window.__ModuleLoader__.load({
	id: "dsh-cyui",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		const React = require("react");

/**
 * dsh-cyui — 雨夜书桌 · 环境主题。
 *
 * ── 兼容性铁律（上一版把整个窗口的交互锁死，就是违反了这些）──
 *
 * 1. 只改「画出来的东西」：color / background-image / box-shadow / border-color。
 *    绝不在宿主元素上写 position、overflow、isolation、z-index、margin、padding、
 *    transform —— 这些会改变布局与命中测试，一旦选择器误命中容器，整页就不能点。
 * 2. 绝不用 z-index 抢占顶层。自有元素一律 `pointer-events: none` 且 z-index ≤ 5，
 *    只为不遮挡，不为盖住任何东西。
 * 3. 绝不覆盖宿主容器的背景色（`body > div` 那种写法上一版把鲸鱼挂件的底涂黑）。
 *    壁纸只画在 `html` 上，谁也不需要让位。
 * 4. 选择器必须先定位到侧栏那一个容器，再在里面匹配；并且只标记「矮行」
 *    （高度 < 72px），跳过任何 fixed 定位、超过 200px 的元素，避免命中根容器。
 * 5. 一切效果可通过给 `<html>` 加 `data-dsh-cyui="off"` 一次性关掉。
 *
 * 违反其中任何一条，最坏结果是「看起来不对」，而不是「点不动」。
 */

const THEME_ID = "cyui";
const BODY_ATTR = "data-dsh-cyui";
const ROOT_ID = "dsh-cyui-root";
const STYLE_ID = "dsh-cyui-style";
const PROGRESS_ID = "dsh-cyui-progress";
const FALLBACK_ID = "dsh-cyui-boot-fallback";
const OFF_ATTR = "data-dsh-cyui";
const APPEARANCE_STYLE_ID = "dsh-cyui-appearance-css";
const MODE_KEY = "dsh-cyui-appearance";
const MODES = [THEME_ID, "light", "dark", "system"];

/** The appearance choice is ours: the host only stores light / dark / system. */
function readMode() {
	try {
		const value = localStorage.getItem(MODE_KEY);
		return MODES.includes(value) ? value : THEME_ID;
	} catch { return THEME_ID; }
}
function persistMode(value) {
	try { localStorage.setItem(MODE_KEY, value); } catch { /* private mode */ }
}

/* ---- assets, inlined by scripts/build-client.mjs ---- */
const IMG_CUP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAaElEQVR4nGNgGNTg5II7/6mi8SS5BhEDGGGMN4+uEG2LiJwOXB8jssTJriCChpiXrUPRw4LMuf/oDQOpgBGZ8/3Dc6K9wSkgCdbLxEAhYBpwA1hI1QDzO04Dnj++jVOzpKwqqfbRAQAA3ewbwrQQ6uUAAAAASUVORK5CYII=";
const IMG_PENGUIN = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAmklEQVR4nGNgGPKAEV3g5II7//FpME9QQdHDRHUXgICFoQ9OV5w4vwW/CyzQNO/fPxuvPBMum+49PA/XDGLjAky4JB7eO4PCRncJVgMs0Jz3/cBEMEYHyOqYsAUQLttg4sgByYjLdGyGODqmYhjAhNUqEgCGATDTYbbhsx0EsCakdxsqwN7warwC9gosIIUCOrCqxwvwpUqQPABP50XWPy2LnAAAAABJRU5ErkJggg==";
const IMG_CATEAR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAmUlEQVR4nGNgoBAwInP+F6z4j6FgQgQjNnEYYMJr+oQIRkLyLMgCL09cgrMlTrQxoouDxF5YVP1HlmfCZjKyZmxiyGxGGCNDyAqnP7GBGe+OgfWywATUeCVI0c/A8A7JBRlotsNMRwfY1DEhu4AYV6CrY4IxCh38wJgQQFfHxEAhYIEx+g9sIkoDujoWGOPW5xdEGUCsuiEEABZpNN7aV4m8AAAAAElFTkSuQmCC";
const IMG_RADIO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAiElEQVR4nGNgoBfYsOvM/2FqCCOIyPMxIsvUSVvOMTJR6hoWEKGhIMHwSMwHqwK5V1sYpPyaMMSfbapDGAAC9XmBDNjA/JotDA4/1jEc4AgC85HZKAY0TlqP1QA5BgYUDchsol3wDOpcbICFGBfAwgcUHshsol3AgAcQ5QKYbcg2YxiALkE3AADkwjudhptmaAAAAABJRU5ErkJggg==";

/**
 * 壁纸用内联 data URI，不是 http 路由。
 * 桌面端的页面 baseURI 是 dsh-app://app/，绝对路径 "/dsh-cyui/room.jpg"
 * 会被解析成 dsh-app://app/dsh-cyui/room.jpg —— 请求根本到不了宿主的 HTTP 服务。
 * 内联字节没有 URL 解析这一步，谁都拦不住它。
 */

/** workspace menu row text → object icon */
const NAV_ICONS = [
	{ text: "插件市场", img: IMG_PENGUIN, key: "penguin" },
	{ text: "自动化任务", img: IMG_CATEAR, key: "catear" },
	{ text: "上下文洞察", img: IMG_RADIO, key: "radio" },
	{ text: "插件", img: IMG_CUP, key: "cup" }
];

/** 单套令牌：不再区分昼夜 */
const TOKENS = {
	"--dsw-alias-bg-base": "rgba(19, 16, 29, 0.82)",
	"--dsw-alias-bg-document-preview": "#13101d",
	"--dsw-alias-bg-document-selection": "rgba(167, 139, 250, 0.40)",
	"--dsw-alias-bg-presentation-stage": "#08070d",
	"--dsw-alias-label-document-preview": "#d4cce4",
	"--dsw-alias-bg-layer-1": "#1c1829",
	"--dsw-alias-bg-layer-2": "#252033",
	"--dsw-alias-bg-layer-3": "#2f2941",
	"--dsw-alias-bg-mask-1": "#00000080",
	"--dsw-alias-bg-mask-2": "#0003",
	"--dsw-alias-bg-mask-3": "#0000007a",
	"--dsw-alias-bg-mask-photo": "#000000e0",
	"--dsw-alias-bg-mask-drop": "#221d33b3",
	"--dsw-alias-bg-module-platform": "#262136",
	"--dsw-alias-appearance-selected-fill": "rgba(167, 139, 250, 0.22)",
	"--dsw-alias-appearance-selected-border": "#a78bfa",
	"--dsw-alias-bg-multi-select": "#1a1627",
	"--dsw-alias-bg-overlay": "#3b3453",
	"--dsw-alias-bg-skeleton": "#ffffff14",
	"--dsw-alias-border-inverted2": "#c8b4ff26",
	"--dsw-alias-border-inverted": "#c8b4ff1a",
	"--dsw-alias-border-l1": "#c8b4ff14",
	"--dsw-alias-border-l2-darkmode-thin": "#c8b4ff14",
	"--dsw-alias-border-l2": "#c8b4ff24",
	"--dsw-alias-border-l3": "#c8b4ff33",
	"--dsw-alias-border-l4": "#c8b4ff47",
	"--dsw-alias-border-selected": "#a78bfa",
	"--dsw-alias-brand-primary-invert": "#f4efff",
	"--dsw-alias-brand-primary-new-colorprimary-new-color": "#8b7bff",
	"--dsw-alias-brand-primary": "#b9a2ff",
	"--dsw-alias-brand-text": "#c9b8ff",
	"--dsw-alias-button-contrast-fill": "#f3ecff",
	"--dsw-alias-button-elevated-fill": "#332d4a",
	"--dsw-alias-button-floating-fill": "#272237",
	"--dsw-alias-button-floating-hover": "#332d49",
	"--dsw-alias-button-ghost-active-border": "#a78bfa8c",
	"--dsw-alias-button-ghost-active-fill": "rgba(167, 139, 250, 0.24)",
	"--dsw-alias-button-ghost-active-hover": "rgba(167, 139, 250, 0.34)",
	"--dsw-alias-button-info-fill": "#2c84a3",
	"--dsw-alias-button-info-hover": "#3697b8",
	"--dsw-alias-button-primary-dimmed": "rgba(124, 92, 240, 0.40)",
	"--dsw-alias-button-primary-fill": "#7c5cf0",
	"--dsw-alias-button-primary-hover": "#8f73ff",
	"--dsw-alias-button-tool-bar-fill-invisible": "#2620335c",
	"--dsw-alias-button-tool-bar-fill": "#4a3d6a8c",
	"--dsw-alias-button-tool-bar-hover": "#5a4a85b3",
	"--dsw-alias-card-fill": "#1f1a2e",
	"--dsw-alias-card-fill-hover": "#29233c",
	"--dsw-alias-card-tile-fill": "color-mix(in srgb, #fff 5%, transparent)",
	"--dsw-alias-chart-messages": "#8b7bff",
	"--dsw-alias-chart-system": "#b9afcd",
	"--dsw-alias-chart-tools": "#7fe3f2",
	"--dsw-alias-hovercard-bg": "#251f37",
	"--dsw-alias-hovercard-label-primary": "#f7f2ff",
	"--dsw-alias-hovercard-label-secondary": "#d4cce4",
	"--dsw-alias-hovercard-label-tertiary": "#b9afcd",
	"--dsw-alias-hovercard-state-done": "#7fe3f2",
	"--dsw-alias-hovercard-state-error": "#ff6b8a",
	"--dsw-alias-illustration-background": "#262136",
	"--dsw-alias-illustration-backing": "#39324f",
	"--dsw-alias-illustration-detail": "#9a90b3",
	"--dsw-alias-illustration-inset": "#332d49",
	"--dsw-alias-illustration-shadow": "#221d33",
	"--dsw-alias-illustration-surface": "#433a5e",
	"--dsw-alias-interactive-bg-active": "rgba(167, 139, 250, 0.20)",
	"--dsw-alias-interactive-bg-hover-accent": "rgba(167, 139, 250, 0.22)",
	"--dsw-alias-interactive-bg-hover-danger": "rgba(255, 107, 138, 0.18)",
	"--dsw-alias-interactive-bg-hover-solid": "#2e2842",
	"--dsw-alias-interactive-bg-hover": "rgba(167, 139, 250, 0.12)",
	"--dsw-alias-json-tree-hover": "#c4b5fd0d",
	"--dsw-alias-json-tree-icon": "#a99fbe",
	"--dsw-alias-json-tree-keyword": "#c4b5fd",
	"--dsw-alias-json-tree-number": "#7fe3f2",
	"--dsw-alias-json-tree-property": "#9fb4ff",
	"--dsw-alias-json-tree-punctuation": "#e9e2f7",
	"--dsw-alias-json-tree-string": "#ff9fcb",
	"--dsw-alias-label-caption": "#a79ec0",
	"--dsw-alias-label-deep-diving": "color-mix(in srgb, #a78bfa 55%, #cfc7df)",
	"--dsw-alias-label-deep-diving-shimmer": "color-mix(in srgb, #7fe3f2 65%, #a78bfa)",
	"--dsw-alias-label-dimmed": "#7f7697",
	"--dsw-alias-label-on-color": "#ffffff",
	"--dsw-alias-label-primary-bluish": "#c6b4f7",
	"--dsw-alias-label-primary-dimmed": "#e4dcf2",
	"--dsw-alias-label-primary-foreground": "#faf7ff",
	"--dsw-alias-label-primary-inverted": "#2a2438",
	"--dsw-alias-label-primary": "#f3eef9",
	"--dsw-alias-label-secondary": "#d4cce4",
	"--dsw-alias-label-shimmer": "color-mix(in srgb, #fff 45%, transparent)",
	"--dsw-alias-label-tertiary": "#b9afcd",
	"--dsw-alias-menu-icon": "#e6dff5",
	"--dsw-alias-link": "#7fe3f2",
	"--dsw-alias-markdown-citation": "#a99fbe",
	"--dsw-alias-markdown-code-block-banner": "#1d192b",
	"--dsw-alias-markdown-code-block": "#16131f",
	"--dsw-alias-markdown-code-segment-selected": "#2a2440",
	"--dsw-alias-markdown-code-segment-unselected": "#16131f",
	"--dsw-alias-markdown-inline-code": "#2a2440",
	"--dsw-alias-markdown-placeholder": "#262136",
	"--dsw-alias-markdown-tag": "#2a2440",
	"--dsw-alias-scrollbar-bg-l1": "#3a3352",
	"--dsw-alias-scrollbar-bg-l2": "#4f4568",
	"--dsw-alias-scrollbar-hover-l1": "#574b78",
	"--dsw-alias-scrollbar-hover-l2": "#6a5c90",
	"--dsw-alias-state-business-primary": "#a78bfa",
	"--dsw-alias-state-business-tertiary": "#2e2846",
	"--dsw-alias-code-diff-added": "#3ddc972e",
	"--dsw-alias-code-diff-deleted": "#ff6b8a2e",
	"--dsw-alias-file-diff-added-bg": "#16352d",
	"--dsw-alias-file-diff-added-gutter": "#0e2620",
	"--dsw-alias-file-diff-added-marker": "#3ddc97",
	"--dsw-alias-file-diff-deleted-bg": "#3b1b2a",
	"--dsw-alias-file-diff-deleted-gutter": "#28121e",
	"--dsw-alias-file-diff-deleted-marker": "#ff6b8a",
	"--dsw-alias-state-done-primary": "#7fe3f2",
	"--dsw-alias-state-error-primary": "#ff6b8a",
	"--dsw-alias-state-error-secondary": "#ff8fa6",
	"--dsw-alias-state-idle-primary": "#7f7697",
	"--dsw-alias-state-success-primary": "#3ddc97",
	"--dsw-alias-state-success-secondary": "#6ee7b7",
	"--dsw-alias-state-success-tertiary": "#163a30",
	"--dsw-alias-state-warn-label": "#ffb199",
	"--dsw-alias-state-warn-primary": "#ff9e7a",
	"--dsw-alias-state-warn-secondary": "#ffb599",
	"--dsw-alias-state-warn-tertiary": "#38252a",
	"--dsw-alias-switch-thumb": "#d4cce4",
	"--dsw-alias-toast-action": "#8fe3f7",
	"--dsw-alias-toast-bg": "#2e2842",
	"--dsw-alias-toast-label": "#f7f2ff",
	"--dsw-alias-turn-trigger-bg": "rgba(167, 139, 250, 0.12)",
	"--dsw-alias-turn-trigger-bg-hover": "rgba(167, 139, 250, 0.20)",
	"--dsw-alias-tooltip-bg": "#322b47",
	"--dsw-alias-tooltip-key-bg": "color-mix(in srgb, #322b47, white 18%)",
	"--dsw-alias-tooltip-label": "#f7f2ff",
	"--dsw-alias-trajectory-accent": "#8b7bff",
	"--dsw-specific-bubble-highlight": "#3a3253",
	"--dsw-specific-bubble": "#252034",
	"--dsw-specific-file-upload-track": "#00000014",
	"--dsw-specific-guide-hero": "#322c44",
	"--dsw-specific-sidebar-right-flash": "#e9e2ff",
	"--dsw-specific-input-major": "rgba(32, 28, 46, 0.94)",
	"--dsw-specific-login-input": "#1c1828",
	"--dsw-menu-surface-fill": "#221d33f2",
	"--dsw-alias-menu-group-header-fill": "#231e36f0",
	"--dsw-specific-menu": "#221d33",
	"--dsw-specific-selector": "#2a2440",
	"--dsw-specific-sidebar-fill": "rgba(15, 13, 24, 0.86)",
	"--dsw-specific-sidebar-nav-item-active-accent": "rgba(167, 139, 250, 0.20)",
	"--dsw-specific-sidebar-nav-item-active": "rgba(167, 139, 250, 0.14)",
	"--dsw-specific-tip": "#2f2942",
	"--dsw-alias-onboarding-accent": "#8b7bff",
	"--dsw-alias-onboarding-card-fill": "#221e31",
	"--dsw-alias-onboarding-checkbox-border": "var(--dsw-alias-border-l3)",
	"--dsw-alias-onboarding-secondary-fill": "#2c2742",
	"--dsw-alias-settings-card-fill": "var(--dsw-alias-bg-layer-2)",
	"--dsw-alias-settings-card-stroke": "var(--dsw-alias-border-l4)",
	"--dsw-specific-sidebar-glass-collapsed-fill": "rgba(20, 17, 32, 0.86)",
	"--dsw-specific-sidebar-glass-collapsed-hover": "rgba(28, 24, 44, 0.90)",
	"--dsw-specific-sidebar-glass-fill": "rgba(20, 17, 32, 0.78)",
	"--dsw-specific-sidebar-glass-hover": "rgba(28, 24, 44, 0.86)",
	"--dsw-specific-sidebar-tint": "rgba(150, 120, 255, 0.12)",
	"--dsw-specific-sidebar-wash-bottom": "#b18cff14",
	"--dsw-specific-sidebar-wash-bottom-clear": "#b18cff00",
	"--dsw-specific-sidebar-wash-top": "#8b7bff1f",
	"--dsw-specific-sidebar-wash-top-clear": "#8b7bff00"
};

/* ------------------------------------------------------------------ *
 * 样式：全部是「画」的属性，没有一条改布局
 * ------------------------------------------------------------------ */

/** Render a token dictionary as declarations. */
function tokenCss(tokens) {
	return Object.entries(tokens).map(([key, value]) => `\t${key}: ${value} !important;`).join("\n");
}

function buildCss() {
	return `
/* ---- 1. wallpaper: painted on <html>, below everything, touches nothing ---- */
html {
	background-color: #0d0b16 !important;
	background-image:
		radial-gradient(120% 90% at 50% 42%, rgba(10, 8, 18, 0) 26%, rgba(10, 8, 18, .28) 72%, rgba(10, 8, 18, .60) 100%),
		linear-gradient(180deg,
			rgba(10, 8, 18, var(--cyui-dim-top, .34)),
			rgba(10, 8, 18, var(--cyui-dim-mid, .04)) 22%,
			rgba(10, 8, 18, var(--cyui-dim-mid, .04)) 70%,
			rgba(10, 8, 18, var(--cyui-dim-bottom, .40))),
		var(--cyui-wall, radial-gradient(90% 70% at 15% 0%, rgba(124, 92, 240, .30), rgba(124, 92, 240, 0) 60%), radial-gradient(80% 60% at 100% 100%, rgba(255, 107, 158, .16), rgba(255, 107, 158, 0) 65%), linear-gradient(160deg, #15111f 0%, #0d0b16 55%, #13101d 100%)) !important;
	background-size: cover, cover, var(--cyui-wall-size, cover) !important;
	background-position: center, center, var(--cyui-wall-pos, center 46%) !important;
	background-repeat: no-repeat !important;
	background-attachment: fixed !important;
}

/* body gives up its fill; the wallpaper lives on <html> only */
body { background-color: transparent !important; }

/* ---- 2. one tokenized surface per pane ----
   The host dark theme paints frame, centre column and the conversation root with the
   same bg-base token. That is harmless while opaque; with a subtly translucent
   bg-base it stacks three times and turns near-black. So only the outer shell gives
   up its fill: the conversation root, sidebar, bottom row and input card each paint
   exactly ONE layer taken from the token set (bg-base 82%, sidebar 86%, input 94%). */
[class*="mP3x-q_frame"],
[class*="mP3x-q_centerCol"] {
	background-color: transparent !important;
	background-image: none !important;
}

/* ---- 3. pointer lamp: cool lilac / cyan glow, painted, never structural ---- */
#${ROOT_ID} .lamp {
	position: absolute; left: 0; top: 0;
	width: 560px; height: 560px; margin: -280px 0 0 -280px;
	background: radial-gradient(circle, rgba(167, 139, 250, .15), rgba(127, 227, 242, .06) 45%, rgba(127, 227, 242, 0) 66%);
	opacity: 0;
	transition: opacity .5s ease;
	will-change: transform;
}
#${ROOT_ID}[data-lamp="on"] .lamp { opacity: 1; }
#${ROOT_ID} .lamp::after {
	content: ""; position: absolute; left: 50%; top: 50%;
	width: 5px; height: 5px; margin: -2.5px 0 0 -2.5px; border-radius: 50%;
	background: rgba(214, 240, 255, .55);
	box-shadow: 0 0 10px rgba(127, 227, 242, .60);
}

/* ---- 4. wallpaper panel (our own element) ---- */
#dsh-cyui-wall-btn {
	position: absolute !important; right: 16px !important; bottom: 16px !important;
	left: auto !important; top: auto !important;
	z-index: 2147482004 !important; box-sizing: border-box !important;
	width: 34px; height: 34px; border-radius: 999px; cursor: pointer;
	border: 1px solid rgba(167, 139, 250, .42);
	background: rgba(20, 17, 32, .78);
	color: #d9ccff; display: grid; place-items: center;
	font: 13px/1 system-ui, sans-serif;
	opacity: .30; transition: opacity .18s ease, transform .18s ease;
	pointer-events: auto;
}
#dsh-cyui-wall-btn:hover { opacity: 1; transform: scale(1.06); }
#dsh-cyui-wall-panel {
	position: absolute !important;
	right: 16px !important;
	bottom: 58px !important;
	left: auto !important;
	top: auto !important;
	z-index: 2147482005 !important;
	box-sizing: border-box !important;
	width: 272px !important;
	max-width: calc(100vw - 32px) !important;
	max-height: min(72vh, 560px) !important;
	overflow-y: auto !important;
	padding: 14px !important;
	margin: 0 !important;
	border-radius: 12px;
	background: rgba(19, 16, 30, .97);
	border: 1px solid rgba(167, 139, 250, .35);
	box-shadow: 0 14px 40px rgba(0, 0, 0, .55);
	color: #e6dff5;
	font: 12px/1.6 "Microsoft YaHei", system-ui, sans-serif !important;
	text-align: left;
	pointer-events: auto;
}
#dsh-cyui-wall-panel[hidden] { display: none; }
#dsh-cyui-wall-panel h4 {
	margin: 0 0 10px !important; padding: 0 !important;
	font-size: 12px !important; font-weight: 500 !important; line-height: 1.4 !important;
	letter-spacing: .16em; color: #c6b4f7 !important;
}
#dsh-cyui-wall-panel .row {
	display: flex !important; align-items: center !important;
	gap: 8px !important; margin: 0 0 9px !important; padding: 0 !important;
	min-height: 24px !important;
}
#dsh-cyui-wall-panel .row label {
	flex: 0 0 42px !important; color: #a79ec0 !important;
	font-size: 12px !important; line-height: 1.4 !important; white-space: nowrap;
}
#dsh-cyui-wall-panel input[type="range"] { flex: 1; accent-color: #a78bfa; }
#dsh-cyui-wall-panel select,
#dsh-cyui-wall-panel button {
	background: #2a2440; color: #e6dff5;
	border: 1px solid rgba(167, 139, 250, .32); border-radius: 7px;
	padding: 4px 8px; font: inherit; cursor: pointer;
}
#dsh-cyui-wall-panel button:hover,
#dsh-cyui-wall-panel select:hover { border-color: rgba(127, 227, 242, .6); }
#dsh-cyui-wall-panel .pick { width: 100% !important; margin: 0 0 9px !important; font-size: 11px !important; }
#dsh-cyui-wall-panel button.reset,
#dsh-cyui-wall-panel button.reload,
#dsh-cyui-wall-panel button.clear {
	padding: 4px 10px !important; font-size: 11px !important;
	line-height: 1.5 !important; white-space: nowrap;
}
#dsh-cyui-wall-panel button.reload { margin-left: 6px; }
#dsh-cyui-wall-panel .hint { color: #a79ec0; font-size: 11px; line-height: 1.5; margin: 4px 0 0; }
#dsh-cyui-wall-panel .status { color: #8fe3c2; font-size: 11px; min-height: 14px; }

/* ---- 5. overlay: corners + progress, both below the UI and non-interactive ---- */
#${ROOT_ID} {
	position: fixed; inset: 0;
	z-index: 1;                 /* low layer: never intercepts a click */
	pointer-events: none;
}
#${ROOT_ID} .frame i {
	position: absolute; width: 16px; height: 16px;
	border: 1px solid rgba(167, 139, 250, .30);
}
#${ROOT_ID} .frame i:nth-child(1) { left: 14px; top: 14px; border-right: 0; border-bottom: 0; }
#${ROOT_ID} .frame i:nth-child(2) { right: 14px; top: 14px; border-left: 0; border-bottom: 0; }
#${ROOT_ID} .frame i:nth-child(3) { left: 14px; bottom: 14px; border-right: 0; border-top: 0; }
#${ROOT_ID} .frame i:nth-child(4) { right: 14px; bottom: 14px; border-left: 0; border-top: 0; }

#${PROGRESS_ID} {
	position: fixed; top: 0; left: 0; right: 0; height: 2px;
	z-index: 5; pointer-events: none;
	background: linear-gradient(90deg, rgba(127, 227, 242, 0), #7fe3f2 30%, #a78bfa 62%, #ff7ab8 100%);
	transform: scaleX(0); transform-origin: 0 50%;
	transition: transform .1s linear;
	box-shadow: 0 0 14px rgba(127, 227, 242, .45);
}

/* ---- 6. data field over the whole window, masked to the edges ---- */
#${ROOT_ID}::before {
	content: "";
	position: absolute; inset: 0;
	pointer-events: none;
	background-image:
		repeating-linear-gradient(0deg, rgba(127, 227, 242, .10) 0 1px, transparent 1px 36px),
		repeating-linear-gradient(90deg, rgba(167, 139, 250, .09) 0 1px, transparent 1px 36px);
	-webkit-mask-image: radial-gradient(125% 105% at 50% 50%, transparent 34%, #000 96%);
	mask-image: radial-gradient(125% 105% at 50% 50%, transparent 34%, #000 96%);
	opacity: .45;
	animation: cyui-grid-drift 26s linear infinite;
}
@keyframes cyui-grid-drift {
	to { background-position: 0 36px, 36px 0; }
}

/* ---- 7. sidebar chrome: accent colours only, painting only ---- */
[data-cyui-side] {
	border-right: 1px solid rgba(167, 139, 250, .38) !important;
	box-shadow:
		inset -1px 0 0 rgba(167, 139, 250, .24),
		inset -34px 0 56px -40px rgba(124, 92, 240, .45) !important;
	background-image:
		repeating-linear-gradient(180deg,
			rgba(127, 227, 242, .08) 0 1px,
			rgba(127, 227, 242, 0) 1px 34px) !important;
	background-size: 100% 34px !important;
	background-repeat: repeat !important;
	animation: cyui-stream 5.5s linear infinite;
}
@keyframes cyui-stream {
	to { background-position: 0 34px; }
}

/* the dividing edge: a lilac / cyan / pink ribbon drifting down it.
   Only enabled when the rail is actually positioned. */
[data-cyui-side]:not([data-cyui-side-static])::after {
	content: "";
	position: absolute; top: 0; right: 0; bottom: 0; width: 2px;
	pointer-events: none;
	background-image:
		linear-gradient(180deg,
			rgba(167, 139, 250, 0) 0%,
			rgba(167, 139, 250, .34) 16%,
			rgba(127, 227, 242, .34) 84%,
			rgba(127, 227, 242, 0) 100%),
		linear-gradient(180deg,
			transparent 0%,
			rgba(127, 227, 242, .30) 42%,
			rgba(167, 139, 250, .30) 50%,
			rgba(255, 122, 184, .24) 58%,
			transparent 100%);
	background-size: 100% 100%, 100% 24%;
	background-repeat: no-repeat, no-repeat;
	background-position: 0 0, 0 -30%;
	animation: cyui-edge-flow 6.5s linear infinite;
	filter: drop-shadow(0 0 5px rgba(167, 139, 250, .30));
}
@keyframes cyui-edge-flow {
	0% { background-position: 0 0, 0 -30%; }
	100% { background-position: 0 0, 0 130%; }
}

/* ---- 8. rail rows: accent on hover, no layout, no clipping ---- */
[data-cyui-row] {
	box-shadow: inset 2px 0 0 rgba(167, 139, 250, .16);
	background-image: linear-gradient(90deg, rgba(167, 139, 250, .05), transparent 52%);
	background-size: 100% 100%;
	transition: box-shadow .18s ease, background-image .18s ease, color .18s ease;
}
[data-cyui-row]:hover {
	box-shadow:
		inset 3px 0 0 rgba(167, 139, 250, .85),
		0 0 0 1px rgba(167, 139, 250, .35),
		0 0 14px -3px rgba(167, 139, 250, .35),
		inset 0 0 16px -6px rgba(127, 227, 242, .45);
	color: #fbf8ff !important;
	background-image: linear-gradient(100deg,
		rgba(127, 227, 242, .08) 0%,
		rgba(167, 139, 250, .14) 34%,
		rgba(255, 122, 184, .10) 58%,
		rgba(127, 227, 242, .08) 100%);
	background-size: 260% 100%;
	animation: cyui-rowscan 1.8s linear infinite;
}
@keyframes cyui-rowscan {
	from { background-position: 100% 0; }
	to { background-position: -60% 0; }
}
[data-cyui-row][aria-current="page"],
[data-cyui-row][aria-current="true"],
[data-cyui-row][aria-selected="true"],
[data-cyui-row][data-active="true"] {
	box-shadow:
		inset 2px 0 0 rgba(127, 227, 242, .60),
		inset 0 0 14px -8px rgba(167, 139, 250, .80);
	background-image: linear-gradient(90deg, rgba(167, 139, 250, .10), rgba(127, 227, 242, .05) 46%, transparent 78%);
}

/* ---- 9. workspace menu icons ---- */
[data-cyui-nav]:has([data-cyui-nav])::before,
[data-cyui-nav][data-cyui-nav-outer]::before { display: none !important; }
[data-cyui-nav] svg,
[data-cyui-nav] img,
[data-cyui-nav] [class*="icon" i] { display: none !important; }
[data-cyui-nav]::before {
	content: "";
	display: inline-block;
	width: 18px; height: 18px; margin-right: 10px;
	background: var(--cyui-nav-icon) center / contain no-repeat;
	image-rendering: pixelated;
	opacity: .9;
	vertical-align: -4px;
}
[data-cyui-nav]:hover::before { opacity: 1; }

/* ---- 10. kill switch: <html data-dsh-cyui="off"> disables every effect ---- */
html[data-dsh-cyui="off"] {
	background-image: none !important;
	background-color: transparent !important;
}
html[data-dsh-cyui="off"] [data-cyui-side] { border-right: 0 !important; box-shadow: none !important; }
html[data-dsh-cyui="off"] [data-cyui-row]:hover { box-shadow: none !important; }
html[data-dsh-cyui="off"] [data-cyui-nav]::before { display: none !important; }
html[data-dsh-cyui="off"] [data-cyui-nav] svg,
html[data-dsh-cyui="off"] [data-cyui-nav] img { display: revert !important; }

/* ---- 11. fallback launch screen (only when the host-injected one is missing) ---- */
#${FALLBACK_ID} {
	position: fixed; inset: 0; z-index: 2147482200;
	display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px;
	background: radial-gradient(120% 100% at 50% 30%, #100c1e 0%, #08070f 60%, #05050b 100%);
	font-family: "Microsoft YaHei", system-ui, sans-serif; color: #d9e9f2;
	transition: opacity .45s ease, transform .45s ease;
	animation: cyui-fb-out .5s ease 8s forwards;
}
#${FALLBACK_ID}.is-out {
	animation: cyui-fb-crt .52s cubic-bezier(.65, 0, .35, 1) forwards;
	pointer-events: none;
}
#${FALLBACK_ID} + .fb-flash {
	position: fixed; inset: 0; z-index: 2147482199; pointer-events: none;
	opacity: 0; transform: scaleY(.004);
	background-image:
		repeating-linear-gradient(0deg,
			rgba(255, 255, 255, .20) 0 1px,
			rgba(255, 255, 255, 0) 1px 3px),
		radial-gradient(120% 72% at 50% 50%,
			rgba(250, 240, 255, .94) 0%,
			rgba(210, 226, 255, .80) 38%,
			rgba(167, 139, 250, .35) 60%,
			transparent 76%);
	background-size: 100% 3px, 100% 100%;
}
#${FALLBACK_ID} + .fb-flash.is-on {
	animation: cyui-fb-power-on .78s cubic-bezier(.18, .8, .24, 1) forwards;
}
@keyframes cyui-fb-crt {
	0% { clip-path: inset(0 0 0 0); filter: brightness(1); opacity: 1; }
	42% { clip-path: inset(48.6% 0 48.6% 0); filter: brightness(4.5); opacity: 1; }
	60% { clip-path: inset(48.6% 0 48.6% 0); filter: brightness(7); opacity: 1; }
	100% { clip-path: inset(48.6% 0 48.6% 0); filter: brightness(9); opacity: 0; visibility: hidden; }
}
@keyframes cyui-fb-power-on {
	0% { transform: scaleY(.004) scaleX(.92); opacity: 1; filter: brightness(5); }
	22% { transform: scaleY(.014) scaleX(1); opacity: 1; filter: brightness(7); }
	30% { transform: scaleY(.014) scaleX(1); opacity: 1; filter: brightness(11); }
	62% { transform: scaleY(1) scaleX(1); opacity: .62; filter: brightness(2.2); }
	72% { transform: scaleY(1) scaleX(1); opacity: .5; filter: brightness(3.6); }
	100% { transform: scaleY(1) scaleX(1); opacity: 0; filter: brightness(1); }
}
#${FALLBACK_ID} .fb-grid {
	position: absolute; inset: -20%; opacity: .8; pointer-events: none;
	background-image:
		repeating-linear-gradient(0deg, rgba(127,227,242,.16) 0 1px, transparent 1px 36px),
		repeating-linear-gradient(90deg, rgba(167,139,250,.14) 0 1px, transparent 1px 36px);
	transform: perspective(600px) rotateX(58deg);
	-webkit-mask-image: radial-gradient(60% 50% at 50% 45%, #000 30%, transparent 78%);
	mask-image: radial-gradient(60% 50% at 50% 45%, #000 30%, transparent 78%);
}
#${FALLBACK_ID} .fb-core { position: relative; width: 200px; height: 200px; display: grid; place-items: center; }
#${FALLBACK_ID} .fb-core svg { width: 104px; height: 104px;
	filter: drop-shadow(0 0 14px rgba(127,227,242,.55)) drop-shadow(0 0 26px rgba(255,122,184,.28)); }
#${FALLBACK_ID} .fb-ring {
	position: absolute; inset: 12px; border-radius: 50%;
	box-shadow: inset 0 0 0 1px rgba(127,227,242,.22);
	animation: cyui-fb-pulse 2.4s ease-out infinite;
}
#${FALLBACK_ID} .fb-label { position: relative; text-align: center; letter-spacing: .34em; line-height: 1.9; }
#${FALLBACK_ID} .fb-label i { display: block; font-style: normal; font-size: 11px; color: #7fe3f2; opacity: .8; }
#${FALLBACK_ID} .fb-label b { display: block; font-size: 20px; font-weight: 500; letter-spacing: .5em;
	text-shadow: 0 0 16px rgba(127,227,242,.5); }
#${FALLBACK_ID} .fb-bar { position: relative; width: 132px; height: 2px; overflow: hidden;
	background: rgba(127,227,242,.14); border-radius: 2px; }
#${FALLBACK_ID} .fb-bar::after {
	content: ""; position: absolute; inset: 0;
	background: linear-gradient(90deg, transparent, #7fe3f2, #ff7ab8, transparent);
	animation: cyui-fb-scan 1.4s linear infinite;
}
#${FALLBACK_ID} .fb-call {
	position: relative;
	width: 68px; height: 68px; border-radius: 50%; cursor: pointer;
	margin-top: 2px;
	border: 1px solid rgba(127, 227, 242, .55);
	background: radial-gradient(circle at 50% 35%, rgba(167, 139, 250, .30), rgba(14, 10, 26, .92));
	display: grid; place-items: center;
	box-shadow:
		0 0 0 1px rgba(255, 122, 184, .16),
		0 0 20px rgba(127, 227, 242, .34),
		inset 0 0 16px rgba(167, 139, 250, .22);
	animation: cyui-fb-shake .9s ease-in-out infinite;
	transition: transform .18s ease, box-shadow .18s ease;
}
#${FALLBACK_ID} .fb-call:hover {
	transform: scale(1.06);
	box-shadow:
		0 0 0 1px rgba(255, 122, 184, .45),
		0 0 30px rgba(127, 227, 242, .58),
		inset 0 0 22px rgba(255, 122, 184, .3);
}
#${FALLBACK_ID} .fb-call:active { transform: scale(.94); }
#${FALLBACK_ID} .fb-call svg {
	width: 30px; height: 30px; fill: none; stroke: #dff6ff; stroke-width: 1.8;
	stroke-linecap: round; stroke-linejoin: round;
	filter: drop-shadow(0 0 8px rgba(127, 227, 242, .8));
}
@keyframes cyui-fb-shake {
	0%, 100% { transform: translate(0, 0) rotate(0); }
	20% { transform: translate(-1.4px, .6px) rotate(-1.2deg); }
	40% { transform: translate(1.4px, -.6px) rotate(1.2deg); }
	60% { transform: translate(-1px, -.4px) rotate(-.8deg); }
	80% { transform: translate(1px, .4px) rotate(.8deg); }
}
@keyframes cyui-fb-pulse { 0% { transform: scale(.8); opacity: .9 } 100% { transform: scale(1.2); opacity: 0 } }
@keyframes cyui-fb-scan { from { transform: translateX(-100%) } to { transform: translateX(100%) } }
@keyframes cyui-fb-out { to { opacity: 0; visibility: hidden } }

@media (prefers-reduced-motion: reduce) {
	#${PROGRESS_ID}, [data-cyui-row] { transition: none; }
	#${ROOT_ID}::before,
	[data-cyui-side], [data-cyui-side]::after,
	[data-cyui-row]:hover { animation: none !important; }
}
`;
}


/* ------------------------------------------------------------------ *
 * 外观：替换宿主自带的 appearance 行（四选一：浅色 / 深色 / 跟随系统 / 聪音）
 * 同一套样式变量在浅色与深色下都跟随宿主；不依赖宿主的哈希类名。
 * ------------------------------------------------------------------ */

function buildAppearanceCss() {
	return `
.cyui-appearance-group {
	border-bottom: .5px solid var(--dsw-alias-border-l2);
	display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 16px 0;
	container-name: cyui-appearance; container-type: inline-size;
}
.cyui-appearance-title { color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 400; line-height: 22px; }
.cyui-appearance-cubes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.cyui-appearance-cube {
	box-sizing: border-box; min-width: 0;
	display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4px;
	padding: 20px 12px; border-radius: var(--dsw-radius-xl);
	border: .5px solid transparent; background: var(--dsw-alias-bg-module-platform);
	color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; line-height: 22px;
	cursor: pointer; transition: background-color .15s ease, border-color .15s ease;
}
.cyui-appearance-cube svg { display: block; flex: none; }
@media (hover: hover) {
	.cyui-appearance-cube:hover:not(.cyui-appearance-selected) { background: var(--dsw-alias-interactive-bg-hover); }
}
.cyui-appearance-cube.cyui-appearance-selected {
	background: var(--dsw-alias-appearance-selected-fill);
	border-color: var(--dsw-alias-appearance-selected-border);
}
.cyui-appearance-cube:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 2px; }
@container cyui-appearance (max-width: 359px) {
	.cyui-appearance-cubes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
`;
}

let cyuiAppearanceLanguageCache = null;
function cyuiChinese() {
	if (cyuiAppearanceLanguageCache !== null) return cyuiAppearanceLanguageCache;
	try { cyuiAppearanceLanguageCache = /^zh/i.test(navigator.language || ""); }
	catch { cyuiAppearanceLanguageCache = true; }
	return cyuiAppearanceLanguageCache;
}

/** 24px line icon for one cube; CYUI draws a cat-ear headset in the theme gradient. */
function cyuiCubeIcon(kind) {
	const common = { width: 24, height: 24, viewBox: "0 0 24 24", "aria-hidden": "true", style: { display: "block" } };
	if (kind === THEME_ID) {
		return React.createElement("svg", common,
			React.createElement("defs", null,
				React.createElement("linearGradient", { id: "cyui-cube-grad", x1: "0", y1: "0", x2: "1", y2: "1" },
					React.createElement("stop", { offset: "0", stopColor: "#7fe3f2" }),
					React.createElement("stop", { offset: "0.5", stopColor: "#a78bfa" }),
					React.createElement("stop", { offset: "1", stopColor: "#ff7ab8" }))),
			React.createElement("path", { d: "M4 13a8 8 0 0 1 16 0", fill: "none", stroke: "url(#cyui-cube-grad)", strokeWidth: "2", strokeLinecap: "round" }),
			React.createElement("rect", { x: "2.5", y: "12", width: "4.5", height: "8", rx: "2.25", fill: "none", stroke: "url(#cyui-cube-grad)", strokeWidth: "2" }),
			React.createElement("rect", { x: "17", y: "12", width: "4.5", height: "8", rx: "2.25", fill: "none", stroke: "url(#cyui-cube-grad)", strokeWidth: "2" }),
			React.createElement("path", { d: "M5 6.5 7.6 2.2 11 5", fill: "none", stroke: "#7fe3f2", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
			React.createElement("path", { d: "M19 6.5 16.4 2.2 13 5", fill: "none", stroke: "#ff7ab8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
		);
	}
	const stroked = Object.assign({}, common, { fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" });
	if (kind === "light") {
		return React.createElement("svg", stroked,
			React.createElement("circle", { cx: "12", cy: "12", r: "4" }),
			React.createElement("path", { d: "M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" })
		);
	}
	if (kind === "dark") {
		return React.createElement("svg", stroked,
			React.createElement("path", { d: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" })
		);
	}
	return React.createElement("svg", stroked,
		React.createElement("rect", { x: "3", y: "4", width: "18", height: "12", rx: "2" }),
		React.createElement("path", { d: "M8 20h8M12 16v4" })
	);
}

const CYUI_APPEARANCE_ITEMS = [
	{ id: "light", zh: "浅色", en: "Light" },
	{ id: "dark", zh: "深色", en: "Dark" },
	{ id: "system", zh: "跟随系统", en: "System" },
	{ id: THEME_ID, zh: "聪音", en: "CYUI" }
];

/** The appearance cell. The slot passes the standard useTheme hook and our injected action. */
function CyuiAppearanceRow(props) {
	const useTheme = props.useTheme;
	const preference = typeof useTheme === "function"
		? useTheme((snapshot) => (snapshot && snapshot.preference) || THEME_ID)
		: THEME_ID;
	const setAppearance = props.setAppearance;
	const zh = cyuiChinese();
	return React.createElement("div", { className: "cyui-appearance-group", "data-cyui-appearance": "" },
		React.createElement("div", { className: "cyui-appearance-title" }, zh ? "外观" : "Appearance"),
		React.createElement("div", { className: "cyui-appearance-cubes", role: "group", "aria-label": zh ? "外观" : "Appearance" },
			CYUI_APPEARANCE_ITEMS.map((item) => React.createElement("button", {
				key: item.id,
				type: "button",
				"data-cyui-theme": item.id,
				className: "cyui-appearance-cube" + (preference === item.id ? " cyui-appearance-selected" : ""),
				"aria-pressed": preference === item.id,
				title: item.id === THEME_ID ? "CYUI · 聪音" : (zh ? item.zh : item.en),
				onClick: () => { if (typeof setAppearance === "function") setAppearance(item.id); }
			}, cyuiCubeIcon(item.id), React.createElement("span", null, zh ? item.zh : item.en)))
		)
	);
}

/* ------------------------------------------------------------------ *
 * 工具
 * ------------------------------------------------------------------ */

function resolveThemeService(ctx) {
	if (ctx && ctx.theme) return ctx.theme;
	try {
		if (typeof ctx.get === "function") {
			const got = ctx.get("theme");
			if (got) return got;
		}
	} catch { /* ignore */ }
	return null;
}

/**
 * Set every token as inline-important on <body>.
 *
 * The host writes its stored palette the same way during a cold start; because
 * CSSOM assignments apply in order for equal priority, our later write wins.
 */
function writeTokens(node, tokens) {
	for (const [key, value] of Object.entries(tokens)) {
		node.style.setProperty(key, value, "important");
	}
}

/** Undo writeTokens, leaving whatever the host had put there. */
function clearTokens(node, tokens) {
	for (const key of Object.keys(tokens)) node.style.removeProperty(key);
}

function el(tag, cls) {
	const node = document.createElement(tag);
	if (cls) node.className = cls;
	return node;
}

/** The rail: narrow, tall, hugging the left edge. Returns at most one node. */
function findSidebar() {
	const all = document.body.querySelectorAll('aside, nav, [class*="sidebar"], [class*="Sidebar"]');
	let best = null;
	for (const node of all) {
		const rect = node.getBoundingClientRect();
		if (rect.left > 80) continue;
		if (rect.width < 40 || rect.width > 460) continue;
		if (rect.height < window.innerHeight * 0.45) continue;
		if (!best || rect.width < best.getBoundingClientRect().width) best = node;
	}
	return best;
}

/** A row is safe to decorate only if it is small and not a fixed overlay. */
function isRowLike(node) {
	const rect = node.getBoundingClientRect();
	if (rect.height === 0 || rect.height > 72) return false;
	if (rect.width === 0 || rect.width > 460) return false;
	const position = window.getComputedStyle(node).position;
	if (position === "fixed" || position === "absolute") return false;
	return true;
}

/* ------------------------------------------------------------------ *
 * 入口
 * ------------------------------------------------------------------ */

function apply(ctx) {
	if (typeof document === "undefined") return;

	const theme = resolveThemeService(ctx);
	if (!theme || typeof theme.register !== "function") {
		console.error("dsh-cyui: theme service unavailable; enable @deepseek-ai/dsh-client-ui-theme");
		return;
	}

	let active = false;   // is the CYUI ambience painted right now?
	let mode = readMode(); // "cyui" (the default) | "light" | "dark" | "system"

	const style = el("style");
	style.id = STYLE_ID;
	style.textContent = buildCss();
	style.media = "not all"; // setActive(true) switches it to "all" once CYUI is the active appearance
	document.head.appendChild(style);

	const appearanceStyle = el("style");
	appearanceStyle.id = APPEARANCE_STYLE_ID;
	appearanceStyle.textContent = buildAppearanceCss();
	document.head.appendChild(appearanceStyle);

	// ---- overlay: corners only, low z-index, never interactive ----
	const root = el("div");
	root.id = ROOT_ID;
	root.dataset.mode = "night";
	const frameBox = el("div", "frame");
	for (let i = 0; i < 4; i += 1) frameBox.appendChild(document.createElement("i"));
	root.appendChild(frameBox);
	const lamp = el("div", "lamp");
	root.appendChild(lamp);
	document.body.appendChild(root);
	root.style.display = "none";

	// ---- pointer lamp ----
	let pointerFrame = 0;
	let pointerX = 0;
	let pointerY = 0;
	const paintLamp = () => {
		pointerFrame = 0;
		lamp.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
	};
	const onPointerMove = (event) => {
		pointerX = event.clientX;
		pointerY = event.clientY;
		if (root.dataset.lamp !== "on") root.dataset.lamp = "on";
		if (!pointerFrame) pointerFrame = requestAnimationFrame(paintLamp);
	};
	const onPointerLeave = () => { root.dataset.lamp = "off"; };
	window.addEventListener("pointermove", onPointerMove, { passive: true });
	window.addEventListener("pointerleave", onPointerLeave);

	// ---- one-time migration from the old satone keys ----
	// Renaming the plugin must not silently discard a wallpaper the user already
	// imported, so the old keys are copied over before anything reads them.
	try {
		const moves = [
			["dsh-satone-wall-data", "dsh-cyui-wall-data"],
			["dsh-satone-wall-prefs", "dsh-cyui-wall-prefs"]
		];
		for (const [oldKey, newKey] of moves) {
			const value = localStorage.getItem(oldKey);
			if (value && !localStorage.getItem(newKey)) localStorage.setItem(newKey, value);
			if (value) localStorage.removeItem(oldKey);
		}
	} catch { /* private mode */ }

	// ---- wallpaper manager ----
	const WALL_KEY = "dsh-cyui-wall-prefs";
	const readPrefs = () => {
		try { return JSON.parse(localStorage.getItem(WALL_KEY) || "{}"); } catch { return {}; }
	};
	const writePrefs = (next) => {
		try { localStorage.setItem(WALL_KEY, JSON.stringify(next)); } catch { /* private mode */ }
	};

	let wallData = null;   // the imported picture (data URL), kept for repainting

	/** Compose the same three layers as the stylesheet rule, inline, important.
	 *  Inline-important beats every stylesheet declaration, so a host rule that
	 *  paints <html> or <body> can no longer hide the picture. */
	const paintInlineWall = () => {
		const target = document.documentElement;
		if (!active || !wallData) {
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
		const target = document.documentElement;
		const zoom = Number(next.zoom) || 100;
		const fill = next.fill || "cover";
		let size;
		if (fill === "contain") size = "contain";
		else if (fill === "stretch") size = "100% 100%";
		else if (fill === "tile") size = "auto";
		else size = zoom <= 100 ? "cover" : `${zoom}%`;
		target.style.setProperty("--cyui-wall-size", size);
		target.style.setProperty("--cyui-wall-pos", next.anchor || "center 46%");
		// dim: one number drives the top/mid/bottom alphas of the overlay gradient
		const dim = Number(next.dim);
		const d = Number.isFinite(dim) ? Math.min(0.8, Math.max(0, dim / 100)) : 0.34;
		target.style.setProperty("--cyui-dim-top", String(d));
		target.style.setProperty("--cyui-dim-mid", String(Math.min(d, 0.04)));
		target.style.setProperty("--cyui-dim-bottom", String(Math.min(0.8, d + 0.06)));
		paintInlineWall();
	};

	let prefs = readPrefs();
	applyWallPrefs(prefs);

	const wallBtn = el("button");
	wallBtn.id = "dsh-cyui-wall-btn";
	wallBtn.type = "button";
	wallBtn.title = "背景图片";
	wallBtn.textContent = "▣";
	// anchored inside our own full-viewport overlay: the grid layer already proves
	// that box tracks the viewport, so position:absolute inside it is predictable
	root.appendChild(wallBtn);

	const wallPanel = el("div");
	wallPanel.id = "dsh-cyui-wall-panel";
	wallPanel.hidden = true;
	wallPanel.innerHTML = [
		"<h4>背景</h4>",
		'<input class="pick" type="file" accept="image/png,image/jpeg,image/webp">',
		'<div class="row"><label>缩放</label><input class="zoom" type="range" min="100" max="320" step="5" value="100"></div>',
		'<div class="row"><label>填充</label><select class="fill">',
		'<option value="cover">铺满（裁切）</option>',
		'<option value="contain">完整（留边）</option>',
		'<option value="stretch">拉伸铺满</option>',
		'<option value="tile">平铺</option>',
		"</select></div>",
		'<div class="row"><label>对齐</label><select class="anchor">',
		'<option value="center 46%">居中</option>',
		'<option value="center top">顶部</option>',
		'<option value="center bottom">底部</option>',
		'<option value="left center">靠左</option>',
		'<option value="right center">靠右</option>',
		"</select></div>",
		'<div class="row"><label>压暗</label><input class="dim" type="range" min="0" max="80" step="5" value="34"></div>',
		'<div class="row"><button class="reset" type="button">重置</button><button class="reload" type="button" title="重新加载页面（客户端改动生效，无需重启应用）">刷新界面</button><span class="status"></span></div>',
		'<div class="hint">图片与参数都保存在本机，重启后自动恢复。</div>',
		'<div class="hint clear-wrap"><button class="clear" type="button">移除自定义图</button></div>',
	].join("");
	root.appendChild(wallPanel);

	const wallInput = wallPanel.querySelector("input.pick");
	const wallZoom = wallPanel.querySelector("input.zoom");
	const wallFill = wallPanel.querySelector("select.fill");
	const wallAnchor = wallPanel.querySelector("select.anchor");
	const wallDim = wallPanel.querySelector("input.dim");
	const wallReset = wallPanel.querySelector("button.reset");
	const wallClear = wallPanel.querySelector("button.clear");
	const wallReload = wallPanel.querySelector("button.reload");
	const wallStatus = wallPanel.querySelector("span.status");

	wallZoom.value = String(prefs.zoom || 100);
	wallFill.value = prefs.fill || "cover";
	wallAnchor.value = prefs.anchor || "center 46%";
	wallDim.value = String(Number.isFinite(Number(prefs.dim)) ? prefs.dim : 34);

	const wallSay = (text, bad) => {
		wallStatus.textContent = text;
		wallStatus.style.color = bad ? "#e26e78" : "#8fbf9a";
	};

	const commit = () => {
		prefs = {
			...prefs,
			zoom: Number(wallZoom.value),
			fill: wallFill.value,
			anchor: wallAnchor.value,
			dim: Number(wallDim.value)
		};
		writePrefs(prefs);
		applyWallPrefs(prefs);
	};

	wallZoom.addEventListener("input", commit);
	wallFill.addEventListener("change", commit);
	wallAnchor.addEventListener("change", commit);
	wallDim.addEventListener("input", commit);

	wallBtn.addEventListener("click", () => {
		wallPanel.hidden = !wallPanel.hidden;
	});

	wallReset.addEventListener("click", () => {
		prefs = { zoom: 100, fill: "cover", anchor: "center 46%", dim: 34 };
		writePrefs(prefs);
		wallZoom.value = "100";
		wallFill.value = "cover";
		wallAnchor.value = "center 46%";
		wallDim.value = "34";
		applyWallPrefs(prefs);
		wallSay("已重置参数");
	});

	wallReload.addEventListener("click", () => {
		wallSay("刷新中…");
		// a full reload re-runs the client bundle; only host-side changes
		// (index injection, routes) still need an application restart
		window.setTimeout(() => window.location.reload(), 120);
	});

	wallClear.addEventListener("click", () => {
		try { localStorage.removeItem(WALL_DATA_KEY); } catch { /* ignore */ }
		wallData = null;
		document.documentElement.style.removeProperty("--cyui-wall");
		document.documentElement.style.removeProperty("background-image");
		wallSay("已移除，使用默认底");
	});

	// ---- imported wallpaper: stored in localStorage, not fetched over http ----
	const WALL_DATA_KEY = "dsh-cyui-wall-data";

	const shrink = (dataUrl, maxWidth = 2560, quality = 0.86) => new Promise((resolve) => {
		const img = new Image();
		img.onload = () => {
			if (img.naturalWidth <= maxWidth) {
				resolve(dataUrl);
				return;
			}
			const scale = maxWidth / img.naturalWidth;
			const canvas = document.createElement("canvas");
			canvas.width = maxWidth;
			canvas.height = Math.round(img.naturalHeight * scale);
			const ctx = canvas.getContext("2d");
			if (!ctx) {
				resolve(dataUrl);
				return;
			}
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			const asJpeg = canvas.toDataURL("image/jpeg", quality);
			resolve(asJpeg.length < dataUrl.length ? asJpeg : dataUrl);
		};
		img.onerror = () => resolve(dataUrl);
		img.src = dataUrl;
	});

	const paintWall = (dataUrl) => {
		wallData = dataUrl;
		document.documentElement.style.setProperty("--cyui-wall", `url("${dataUrl}")`);
		paintInlineWall();
	};

	// restore the imported picture before the user opens anything
	try {
		const saved = localStorage.getItem(WALL_DATA_KEY);
		if (saved && saved.indexOf("data:image/") === 0) paintWall(saved);
	} catch { /* private mode */ }

	wallInput.addEventListener("change", () => {
		const file = wallInput.files && wallInput.files[0];
		if (!file) return;
		if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
			wallSay("只支持 png / jpg / webp", true);
			return;
		}
		if (file.size > 24 * 1024 * 1024) {
			wallSay("图片超过 24 MB", true);
			return;
		}
		wallSay("读取中…");
		const reader = new FileReader();
		reader.onload = async () => {
			const raw = String(reader.result || "");
			wallSay("处理中…");
			const dataUrl = await shrink(raw);
			paintWall(dataUrl);
			let stored = false;
			try {
				localStorage.setItem(WALL_DATA_KEY, dataUrl);
				stored = true;
			} catch (error) {
				stored = false;
			}
			if (stored) wallSay(`已保存 ${Math.round(dataUrl.length / 1024)} KB · 重启后仍在`);
			else wallSay("图片过大，浏览器存不下；已临时应用", true);
			fetch("/dsh-cyui/wall", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ dataUrl })
			})
				.then((response) => response.json())
				.then((info) => {
					if (info && info.ok && !stored) wallSay(`已写入 ${Math.round(info.bytes / 1024)} KB`);
				})
				.catch(() => { /* dsh-app:// has no http origin; localStorage already holds it */ });
		};
		reader.onerror = () => wallSay("读取失败", true);
		reader.readAsDataURL(file);
	});

	// ---- fallback launch screen ----

	// The host half injects a richer "incoming call" screen into index.html. If
	// that did not reach the document (host version dependent), draw a compact
	// copy here and clear it after 3.4s. Never both.
	if (!document.getElementById("dsh-cyui-boot")
		&& !document.getElementById("dsh-cyui-boot-marker")) {
		const fb = el("div");
		fb.id = FALLBACK_ID;
		const grid = el("div", "fb-grid");
		const core = el("div", "fb-core");
		const ring = el("span", "fb-ring");
		const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		svg.setAttribute("viewBox", "0 0 64 64");
		svg.innerHTML =
			'<path d="M8 30c0-13 10.7-24 24-24s24 11 24 24" stroke="#8fe6f4" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
			+ '<rect x="4" y="28" width="11" height="20" rx="5" fill="#0d2233" stroke="#35e0f0" stroke-width="2"/>'
			+ '<rect x="49" y="28" width="11" height="20" rx="5" fill="#0d2233" stroke="#ff2b8a" stroke-width="2"/>'
			+ '<path d="M11 10L17-3l9 4-5 11z" fill="#35e0f0" opacity=".9"/>'
			+ '<path d="M53 12l9-4 6 13-9 3z" fill="#ff2b8a" opacity=".9"/>';
		core.appendChild(ring);
		core.appendChild(svg);
		const label = el("div", "fb-label");
		const kicker = document.createElement("i");
		kicker.textContent = "INCOMING / LINK";
		const name = document.createElement("b");
		name.textContent = "聪音";
		label.appendChild(kicker);
		label.appendChild(name);
		const bar = el("div", "fb-bar");
		const call = el("button", "fb-call");
		call.type = "button";
		call.setAttribute("aria-label", "接听");
		call.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">'
			+ '<path d="M6.5 4.5c.9-.4 1.9 0 2.3.9l1 2.2c.3.7.1 1.6-.5 2.1l-.9.8c.8 1.7 2.1 3 3.8 3.8l.8-.9c.5-.6 1.4-.8 2.1-.5l2.2 1c.9.4 1.3 1.4.9 2.3l-.5 1.1c-.4.9-1.4 1.4-2.4 1.2C10.2 18.2 5.8 13.8 4.2 8.6c-.2-1 .3-2 1.2-2.4z"/>'
			+ '</svg>';
		fb.appendChild(grid);
		fb.appendChild(core);
		fb.appendChild(label);
		fb.appendChild(bar);
		fb.appendChild(call);
		document.body.appendChild(fb);
		const drop = () => {
			if (!fb.parentNode || fb.dataset.dropping === "1") return;
			fb.dataset.dropping = "1";
			fb.classList.add("is-out");
			// the sheet unfolds out of the collapsing line, just like the host copy
			const flash = el("div", "fb-flash");
			document.body.appendChild(flash);
			requestAnimationFrame(() => flash.classList.add("is-on"));
			setTimeout(() => { if (flash.parentNode) flash.remove(); }, 1300);
			setTimeout(() => { if (fb.parentNode) fb.remove(); }, 1300);
		};
		call.addEventListener("click", (event) => { event.stopPropagation(); drop(); });
		fb.addEventListener("click", drop);
		setTimeout(drop, 8000);
	}

	// ---- scroll progress ----
	const progress = el("div");
	progress.id = PROGRESS_ID;
	document.body.appendChild(progress);
	progress.style.display = "none";
	const paintProgress = () => {
		let best = 0;
		const walk = (node) => {
			const max = node.scrollHeight - node.clientHeight;
			if (max > 24) {
				const ratio = Math.min(1, Math.max(0, node.scrollTop / max));
				if (ratio > 0.001 && ratio > best) best = ratio;
			}
			for (const child of node.children) walk(child);
		};
		walk(document.body);
		progress.style.transform = `scaleX(${best})`;
	};
	let progressFrame = 0;
	const onScroll = () => {
		if (progressFrame) return;
		progressFrame = requestAnimationFrame(() => { progressFrame = 0; paintProgress(); });
	};
	window.addEventListener("scroll", onScroll, { passive: true, capture: true });

	// ---- rail decoration: scoped, size-gated, never structural ----
	const paintRows = () => {
		const side = findSidebar();
		if (!side) return;
		if (!side.hasAttribute("data-cyui-side")) {
			side.setAttribute("data-cyui-side", "");
			// the edge ribbon is an absolutely positioned pseudo element: it needs a
			// positioned rail, otherwise it anchors to some far ancestor
			if (window.getComputedStyle(side).position === "static") {
				side.setAttribute("data-cyui-side-static", "");
			}
		}

		const rows = side.querySelectorAll("button, a, [role='button'], [role='menuitem'], [role='tab']");
		for (const row of rows) {
			if (row.hasAttribute("data-cyui-row")) continue;
			if (!isRowLike(row)) continue;
			row.setAttribute("data-cyui-row", "");
		}

		// 先清掉上一轮的 outer 标记，再重新判定
		side.querySelectorAll("[data-cyui-nav-outer]").forEach((n) => n.removeAttribute("data-cyui-nav-outer"));

		const nodes = [...side.querySelectorAll("button, a, [role='menuitem'], li, div, span")];
		for (const node of nodes) {
			const text = (node.textContent || "").replace(/\s+/g, "");
			if (!text || text.length > 12) continue;
			const hit = NAV_ICONS.find((item) => text === item.text);
			if (!hit) continue;
			if (!node.querySelector("svg")) continue;
			if (node.dataset.cyuiNav === hit.key) continue;
			if (node.querySelector("[data-cyui-nav]")) continue;
			if (!isRowLike(node)) continue;
			node.dataset.cyuiNav = hit.key;
			node.style.setProperty("--cyui-nav-icon", `url("${hit.img}")`);
		}
	};
	paintRows();

	let rowTimer = 0;
	const scheduleRows = () => {
		if (rowTimer) return;
		rowTimer = setTimeout(() => { rowTimer = 0; paintRows(); }, 300);
	};
	const rowObserver = typeof MutationObserver === "function" ? new MutationObserver(scheduleRows) : null;
	if (rowObserver) rowObserver.observe(document.body, { childList: true, subtree: true });

	// ---- theme ----
	const disposeTheme = theme.register({ id: THEME_ID, colorScheme: "dark", tokens: TOKENS });

	/** Repaint the whole ambience on or off.
	 *  On:  force our palette inline-important (the Presenter writes the same keys
	 *       without priority) and enable our painting layer.
	 *  Off: disable our layer and give the host's own token values back. */
	const setActive = (on) => {
		if (!on) {
			if (!active) return;
			active = false;
			style.media = "not all";
			document.body.removeAttribute(BODY_ATTR);
			root.style.display = "none";
			progress.style.display = "none";
			document.documentElement.style.removeProperty("background-image");
			return;
		}
		active = true;
		style.media = "all";
		document.body.setAttribute(BODY_ATTR, "on");
		root.style.display = "";
		progress.style.display = "";
		writeTokens(document.body, TOKENS);
		paintInlineWall();
	};

	/** Called after the host applied one of its own themes. The Presenter has just
	 *  written that theme's values inline (normal priority); our earlier important
	 *  values would shadow them, so every key we touch is set to the host snapshot's
	 *  value. Keys that the host snapshot does not know are removed. */
	const restoreHostTokens = (snapshot) => {
		const hostTokens = snapshot && snapshot.active && snapshot.active.tokens;
		for (const key of Object.keys(TOKENS)) {
			if (hostTokens && Object.prototype.hasOwnProperty.call(hostTokens, key)) {
				try { document.body.style.setProperty(key, hostTokens[key], "important"); }
				catch { /* invalid value in the host snapshot: leave as the Presenter wrote it */ }
			} else {
				document.body.style.removeProperty(key);
			}
		}
	};

	const ensureInactive = (snapshot) => {
		if (!active) return;
		restoreHostTokens(snapshot);
		setActive(false);
	};

	const readSnapshot = () => {
		try { return typeof theme.getTheme === "function" ? theme.getTheme() : null; }
		catch { return null; }
	};

	/** Bring the page in line with mode + the theme service's current snapshot. */
	const applyMode = () => {
		const snapshot = readSnapshot();
		const preference = snapshot && snapshot.preference;
		if (mode === THEME_ID) {
			if (preference === THEME_ID) {
				if (active) writeTokens(document.body, TOKENS); else setActive(true);
			} else {
				try { theme.setTheme(THEME_ID); } catch (error) { console.error("dsh-cyui: setTheme failed", error); }
				const again = readSnapshot();
				if (again && again.preference === THEME_ID) {
					if (active) writeTokens(document.body, TOKENS); else setActive(true);
				}
			}
			return;
		}
		// the user picked one of the host's appearances: the service applies it, we stand down
		if (preference === THEME_ID) {
			try { theme.setTheme(mode); } catch (error) { console.error("dsh-cyui: setTheme failed", error); }
			return;
		}
		ensureInactive(snapshot);
	};

	/** The only mutation path used by the appearance row. */
	const setMode = (id) => {
		if (!MODES.includes(id)) return;
		mode = id;
		persistMode(id); // the host ignores custom ids when persisting, so we keep our own choice
		try { theme.setTheme(id); } catch (error) { console.error("dsh-cyui: setTheme failed", error); }
		// CYUI is a registered theme: setTheme("cyui") switches to it without persisting host prefs.
		applyMode();
	};

	let enforcePending = false;
	/** The layout's ThemePresenter is mounted after this plugin, so its theme/change
	 *  listener can run AFTER ours inside the same emit. Calling setTheme() synchronously
	 *  from our listener publishes a nested CYUI snapshot which the Presenter then
	 *  overwrites with the outer, stale host snapshot — leaving light colours and no
	 *  inline tokens (observed on the web host, 0.4.0-rc.2). Defer the correction until
	 *  the current emit has finished; the next publish then lands in the right order. */
	const enforceCyui = () => {
		const snapshot = readSnapshot();
		const preference = snapshot && snapshot.preference;
		if (mode !== THEME_ID || preference === THEME_ID) return;
		try { theme.setTheme(THEME_ID); } catch (error) { console.error("dsh-cyui: setTheme failed", error); }
	};

	const offChange =
		typeof ctx.on === "function"
			? ctx.on("theme/change", (snapshot) => {
					const preference = snapshot && snapshot.preference;
					if (preference === THEME_ID) {
						if (mode !== THEME_ID) { mode = THEME_ID; persistMode(mode); }
						if (active) writeTokens(document.body, TOKENS); else setActive(true);
						return;
					}
					if (mode === THEME_ID) {
						// The host tried to switch to a stored theme (its settings snapshot arrived
						// during boot, or another window changed it): CYUI stays the default.
						if (!enforcePending) {
							enforcePending = true;
							const run = () => { enforcePending = false; enforceCyui(); };
							if (typeof queueMicrotask === "function") queueMicrotask(run);
							else Promise.resolve().then(run);
						}
						return;
					}
					ensureInactive(snapshot);
				})
			: null;

	// ---- Appearance: replace the shipped "appearance" cell with the four-way choice ----
	if (ctx.slots && typeof ctx.slots.inject === "function") {
		try {
			ctx.slots.inject("settings.general.item", () =>
				ctx.slots.register(
					{
						name: "settings.general.item",
						id: "appearance", // same cell as the built-in light/dark/system row
						priority: -1,     // lower priority shadows the shipped entry (lowest renders)
						order: 10,
						inject: () => ({ setAppearance: (id) => setMode(id) })
					},
					CyuiAppearanceRow
				)
			);
		} catch (error) { console.error("dsh-cyui: could not register the appearance row", error); }
	} else {
		console.warn("dsh-cyui: slots service unavailable; the appearance option was not registered");
	}

	// ---- startup: CYUI is the default unless the user chose a host appearance in the row ----
	if (mode === THEME_ID) {
		try { theme.setTheme(THEME_ID); } catch (error) { console.error("dsh-cyui: setTheme failed", error); }
	}
	applyMode();


	// ---- teardown: put every attribute back ----
	const dispose = () => {
		if (typeof offChange === "function") offChange();
		disposeTheme();

		if (rowObserver) rowObserver.disconnect();
		if (rowTimer) clearTimeout(rowTimer);
		window.removeEventListener("pointermove", onPointerMove);
		window.removeEventListener("pointerleave", onPointerLeave);
		window.removeEventListener("scroll", onScroll, { capture: true });
		if (pointerFrame) cancelAnimationFrame(pointerFrame);
		if (progressFrame) cancelAnimationFrame(progressFrame);
		if (active) clearTokens(document.body, TOKENS);
		document.querySelectorAll("[data-cyui-side]").forEach((n) => {
			n.removeAttribute("data-cyui-side");
			n.removeAttribute("data-cyui-side-static");
		});
		document.querySelectorAll("[data-cyui-row]").forEach((n) => n.removeAttribute("data-cyui-row"));
		document.querySelectorAll("[data-cyui-nav]").forEach((n) => {
			n.removeAttribute("data-cyui-nav");
			n.style.removeProperty("--cyui-nav-icon");
		});
		delete document.documentElement.dataset.cyuiMode;
		root.remove();
		progress.remove();
		style.remove();
		appearanceStyle.remove();
		document.body.removeAttribute(BODY_ATTR);
	};

	if (typeof ctx.effect === "function") {
		ctx.effect(() => dispose);
		return;
	}
	return dispose;
}

exports.isPlugin = true;
exports.inject = ["theme", "slots"];
exports.apply = apply;
exports.meta = { id: THEME_ID, kind: "ambience" };
		return module.exports;
	}
});

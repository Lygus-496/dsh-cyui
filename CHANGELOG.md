# 更新记录

## 2.2.0 — 不再铺色块，改为文字柔边

- 撤掉中栏 50% 衬底：整列透明，壁纸自身的暗角是唯一一层，不再有任何重叠的色块。
- 对话文字（markdown 正文、状态行、用户消息）加 `text-shadow` 柔边投影，浅紫文字从壁纸上分离出来，可读性靠投影而不是铺底。

## 2.1.9 — 输入卡片不另加底色

- 输入卡片 `GRgSLq_card` 背景改为透明，直接透出中栏 50% 衬底，只保留描边与阴影勾出输入框。

## 2.1.8 — 对话框不再叠出深色块

- 输入卡片自身的填充从 58% 降到 22%：在中栏 50% 衬底上合成后约 61%，只比周围略深，靠描边区分，不再出现近黑的矩形块。

## 2.1.7 — 阅读区加均匀衬底

- 中栏 `_centerCol` 整列铺一层 `rgba(14,11,20,.50)` 衬底，浅紫文字不再直接压在壁纸上；`_frame` / `_rightbarCol` / `_bottomRow` 保持透明，只有这一层，不会出现分段色差。
- 对话框（输入卡片）保持自己的深色底。

## 2.1.5 — 对话框以外保持壁纸一致

- 去掉 `_frame` / `_centerCol` / `_rightbarCol` / `_bottomRow` 上的 30% 深色底，主区域不再多出一层色块，壁纸在对话框以外保持同一色调。
- 对 0.4.0 会话链路（`an3WzG_root/body/scrollBody/composerStack/composerHero/composerSeat`、`WOwLGG_*`、`GRgSLq_root`）无条件透明。
- 内置一次性诊断：加载 3 秒后把页面上带大面积背景的元素写入 `localStorage["cyui-diag"]` 供排查。

## 2.1.4 — 空白页黑块（真正的原因）

- 修复：0.4.0 空白会话页的黑块来自 `an3WzG_composerSeat` —— 包住整块 hero（标题 + 工作区行 + 输入框）的“座位”，被 `[class*="composer"]` 的 62% 深色填充命中。2.1.3 只让内层 `composerHero` 透明，座位的填充仍在。现在 `composerSeat` 整层透明，只保留输入卡片本身的底色。

## 2.1.3 — 空白会话页的黑块

- 修复：0.4.0 的空白会话页把标题与输入框包在 `an3WzG_composerHero` 里，`[class*="composer"]` 的深色填充规则命中了它，在页面中间刷出一块矩形。现在 `composerHero` 保持透明，只给输入卡片本身铺底。

## 2.1.2 — 启动屏不再出现两次

- 修复：点击来电屏后，宿主注入的那层被移除，客户端兜底屏把"元素不存在"误判为"宿主没注入"，于是又画了一份，表现为启动延迟、需要点击两次。
- 宿主在启动屏旁留下一个永不消失的标记 `#dsh-cyui-boot-marker`；客户端只在 `#dsh-cyui-boot` 与标记都不存在时才创建兜底屏。

## 2.1.1 — 壁纸导入后不显示

- 修复：0.4.0 外壳给 `body` 加了背景色，壁纸原先只靠样式表规则画在 `html` 上。现在导入时同时以内联 `important` 写入 `html` 的合成 `background-image`（暗角 + 可调压暗渐变 + 图片），宿主样式表盖不掉；调整压暗时重新合成，移除自定义图时一并清理。
- 面板底部新增诊断行：`wallVar=… · htmlImgLen=… · bodyBg=… · htmlBg=…`。

## 2.1.0 — 适配 DSH 0.4.0-rc.2

- 令牌更新为 **163 个**：141 个 `--dsw-alias-*` + 22 个 `--dsw-specific-*`。
- 新增 `--dsw-alias-appearance-selected-fill`、`--dsw-alias-appearance-selected-border`、`--dsw-alias-bg-presentation-stage`。
- 删除 7 个早期正则切出的碎片键（`--dsw-alias-chart` 等半截名字）。
- 核对宿主类名与接口：`mP3x-q_frame` / `_centerCol` / `_rightbarCol` / `_bottomRow`、`an3WzG_*`、`GRgSLq_card`、`wtg9ga_root` 均未变；`theme.register / setTheme / getTheme / theme/change`、`webServer.tapIndex / register` 未变。

## 2.0.1 — 修复单主题改造遗留的浅色规则

- 2.0.0 删掉 dawn 选择器时把规则体留下了，米白色变成无条件生效并排在深色规则之后，弹窗、气泡、对话区、`html` 背景全部发白。已整块删除。

## 2.0.0 — 单主题

- **只保留一套配色 `cyui`**（深紫配暖灯），取消 `cyui-night` / `cyui-dawn` 的切换。
- 覆盖三层：141 个 alias + 22 个 specific；不碰 static（设计系统原色）。
- 补齐 21 个此前漏掉的 `--dsw-specific-*`：菜单、输入框、提示气泡、侧栏玻璃等。
- 修复菜单图标重复：嵌套元素被重复标记，只让最内层绘制。
- 版本号跳到 2.0.0。

## 1.1.0 — 刷新按钮

- 背景面板新增「刷新界面」按钮：重载页面，让客户端改动立即生效（宿主侧改动仍需重启）。

## 1.0.5 — 图标来源说明

- 标注 `icon.png` 为 AI 生成图像、非原创手绘；LICENSE 补充 Media assets 段落。

## 1.0.4 — 文档

- 重写 README：特点、实测的宿主覆盖点、兼容性铁律。

## 1.0.3 — 插件图标与元数据

- 新增 `icon.png`（512×512，AI 生成头像）、`locale/en.json`、`locale/zh.json`。

## 1.0.2 / 1.0.0 — 首个公开版本

- 雨夜书桌氛围主题：可导入/缩放/填充/压暗/磨砂的背景层、指针暖光、赛博数据流与霓虹流光、行为 hover 电磁边、来电式启幕（CRT 坍缩 + 白幕展开）、手绘菜单图标。
- 包内不含任何壁纸或第三方图片。

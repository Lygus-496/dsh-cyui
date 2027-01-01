# CYUI

> 给 DeepSeek Harness 换上聪音配色的深色外观：紫、青、粉，加上你自己的背景图。

CYUI 现在是一个正式的深色外观：以 DSH 自带的深色令牌为底，换上聪音（Satone）的配色元素。外观设置里多了一个「聪音」选项，启动默认就是它；选浅色 / 深色 / 跟随系统时完整让位给宿主主题。背景图透出得更明显，侧栏**选中的那个按钮**自带流动光带、右边框有霓虹边光，文字带暗边与紫色内晕，右下角还有一枚可拖动的聪音头像挂件，点它就能换壁纸。

包内不含壁纸图片（由你导入）；只内联了一张 256px 的聪音挂件小像（12 KB，见下方「聪音头像挂件」）。

![插件图标](icon.png)

<sub>图标为 AI 生成的图像，非原创手绘，详见文末「许可」。</sub>

## 特点

### 外观里的第四个选项：聪音

设置 → 通用设置 → 外观：浅色 / 深色 / 跟随系统 / **聪音**。默认启动即「聪音」，选择保存在本机（`localStorage` 的 `dsh-cyui-appearance`），重载后保持；选其它三项时主题完整让位给宿主。

- **底色是 DSH 自己的深色**：宿主 0.4.0 的 149 个深色令牌全部纳入，共 164 个令牌，其中 141 个染成聪音的紫 / 青 / 粉。
- **表面只有一层**：只让外壳 `frame` / `centerCol` 与侧栏内层 `wtg9ga_root` 让出底色；会话根 70%、侧栏 78%、输入卡片 94%。输入区、按钮、气泡、弹窗、菜单都回到宿主自己的组件样式；也不再叠加自造的色块。
- **文字紫晕**：会话根与侧栏的文字继承一圈硬暗边 + 紫色内晕（`0 1px 1px rgba(8,6,14,.95)`、`0 0 2px rgba(8,6,14,.9)`、`0 0 10px rgba(167,139,250,.42)`、`0 0 22px rgba(124,92,240,.24)`）；输入框占位文字单独提亮到 `#c9bfe0`。这是壁纸能更通透的前提。
- **壁纸存在感**：会话壁纸可见度从约 18% 提到约 30%，侧栏从「两层同色叠加几乎不透明」变成一层 78% 的侧栏底，约 22% 的壁纸透出；侧栏只在右侧边框和选中按钮上发光，不再铺整面流光。
- **插件管理页单独铺底**：左侧「插件」页是完整工作界面，不属于阅读氛围层——给它的根容器 `V7pFBG_page` 铺不透明深紫底 `#15111f`（加一层很轻的紫色径向与底部渐变），列表文字不再被亮壁纸干扰；聊天页与侧栏保持通透。
- **插件市场也铺同款底色**：`dshmarket` 的外层 `nUhMVa_panelHost` 与根 `[data-dsh-market-root]` 都铺 `#15111f` 不透明底，整页（含顶部 28px 留白）以及以弹窗内嵌方式打开的市场都不再有壁纸穿透；市场字体、卡片、标签与配色仍由它自己决定。
- **状态色也换成了聪音系**：成功薄荷青、错误玫红、警告珊瑚粉、链接青色、主按钮紫罗兰。

### 背景是你自己的：左下角上传小图标 + 可展开的聪音挂件

**默认只保留主区域左下角的一个 32px 圆形上传小图标**（紫 / 青 / 粉渐变 + 白色上传箭头）：紧邻侧栏右缘向右 16px、距窗口底部 16px。聪音大头像默认隐藏——不挡壁纸，也不与右下角的小鲸鱼挂件重叠。

- **点上传小图标**：打开背景面板，面板自动贴在图标上方并在视口内。
- **显示聪音挂件**：面板里的「显示聪音挂件」展开 74px 圆形聪音头像挂件（渐变描边 + 上传角标），按钮随之变成「隐藏聪音挂件」；再点即收起回小图标。
- **展开时可拖动**：按住头像拖动即可（移动超过 5px 才算拖，不会误触打开面板）；拖动时面板自动收起。位置存在 `localStorage` 的 `dsh-cyui-widget-pos`，重载后恢复。键盘聚焦后方向键每次 12px、Shift 每次 48px；面板里的「挂件归位」回到默认右下偏上位置（避开小鲸鱼挂件）。
- **隐藏时保留记忆**：收起后只显示左下角小图标（不参与拖动）；大头像上次的位置仍保存着，重新显示时回到上次位置。模式存在 `dsh-cyui-widget-mode`（缺省 `mini`，可选 `pendant`）。
- **素材**：头像复制自本机 `dsh-whale-widget` 当前的自定义角色 `roles/role_mw213u7e_bkpn41/image.png`，缩到 256×256 WebP（12 KB）后内联进 `lib/client.js`。想换图就替换 `assets/satone-chibi.webp` 并重跑构建；不改另一个插件的文件。

面板里的控件：

| 控件 | 说明 |
|---|---|
| 导入 | png / jpg / webp，≤24 MB，导入后自动压到宽 ≤2560 的 JPEG |
| 缩放 | 100–320% |
| 填充 | 铺满（裁切）/ 完整（留边）/ 拉伸铺满 / 平铺 |
| 对齐 | 居中 / 顶部 / 底部 / 靠左 / 靠右 |
| 压暗 | 0–80，越高图案越沉、文字越清楚 |

图片和参数都存在本机 `localStorage`，**重启自动恢复**，不用每次重新导入。状态行会如实告诉你结果——`已保存 320 KB · 重启后仍在`，或 `图片过大，浏览器存不下；已临时应用`。

### 深色为底，聪音着色

- 基底：DSH 0.4.0 的 `body[data-ds-dark-theme]` 深色令牌（149 个，含 135 个 alias 与 14 个 specific），以 `assets/tokens.json` 为唯一真源；131 个被重新着色，加上 15 个玻璃 / 设置 / 引导类令牌，共 164 个。
- 文字：主文字 `#f3eef9`、次文字 `#d4cce4`、三级 `#b9afcd`、说明 `#a79ec0`——在 70% 的深紫底上即使透出亮壁纸，靠暗边 + 紫晕也保持可读。
- 表面透明度收敛为一套：会话底 `rgba(19,16,29,.70)`、侧栏 `rgba(15,13,24,.78)`、输入卡片 `rgba(32,28,46,.94)`；菜单、弹窗、浮层用不透明的深紫（`#221d33` 等）。
- 令牌以 CSSOM 内联 `important` 重写到 `<body>`。宿主内置的 light / dark 主题令牌是空对象——它们的配色来自样式表；自定义主题才通过 `theme.register` 的 `tokens` 生效。
- 切换逻辑：选宿主主题时，把宿主新快照里的令牌值写回（我们多出来的 15 个移除），并停用本主题的样式与覆盖层（装饰 root、交互 dock、挂件、流光一起隐藏）；选回聪音时重新写入 164 个令牌并开启全部绘制层。

### 会动的部分，克制

| 效果 | 位置 | 做法 |
|---|---|---|
| 指针冷光 | 全局，跟随鼠标 | 560px 紫 / 青径向光，`translate3d` + `rAF` 合帧 |
| 滚读进度 | 顶部 2px | 青→紫→品红渐变 |
| 选中按钮流光 | 侧栏中当前选中的按钮 | 按钮自身 240% 宽的紫 / 青 / 粉高光带以 3.2s 循环横掠（会话条目的 `div[role=treeitem][aria-selected=true]` 与导航项的 `aria-current=page` 都识别）；悬停其它按钮预览同款光带（1.8s）。**整面侧栏不再铺流光**，壁纸保持干净 |
| 霓虹边光 | 侧栏右边框 | 3px 渐变边，叠一束青紫下行与一束粉紫上行的反向光束（6s 循环），带双色 drop-shadow |
| 电磁边 | 菜单行 / 会话行 | 左缘数据轨常驻，hover 时通电、外框、内发光、光带横滚 |
| 取景框 | 四角 | 16px 直角括号 |
| 数据网格 | 整个窗口 | 36px 网格，径向遮罩只留边缘，26s 缓漂 |

全部是 `background-image` / `box-shadow` / `background-position` / `transform` 动画。**没有一条碰布局**——最坏情况是多一点光，不会点不动。

- **按钮流光**直接画在按钮自身（`background-image` + `background-position` 动画），由 JS 给当前选中行加唯一的 `data-cyui-current`。宿主 0.4.0 的会话行是 `div[role=treeitem][aria-selected]`（不是 button/a），所以行标记选择器里加入了 `role=treeitem` / `role=option`，并跳过已标记行内部的嵌套按钮。
- **边框流光**挂在自有 dock（z-index 60、`pointer-events:none`）里的 `.cyui-rail-flow::after`，用 JS 读侧栏的 `getBoundingClientRect()`（加 `ResizeObserver`）贴合位置；覆盖层本身没有任何背景，只负责右边框 3px 的光带，不修改宿主的定位与层级。

### 启幕像接一通电话

打开时不是直接出现界面，而是一个来电画面：透视网格、猫耳耳机、脉冲环、`INCOMING / LINK`、聪音的名字。

点通话按钮后：

```
0–520ms   来电屏 clip-path 收拢 → 压成一条横线，brightness 拉到 9 过曝
400ms     白幕从那条线的位置开始，带着 CRT 扫描行展开
22–30%    线上闪一次（brightness 11）
62%       铺满全屏
72%       整屏再闪一次（brightness 3.6）
1.3s      两个节点移除，界面接管
```

宿主注入版是纯 CSS（`checkbox` + 兄弟选择器），CSP 拦掉脚本也照样能接；如果注入没生效，客户端会画一份简化的兜底屏，3.4 秒自动退场。

### 菜单图标是手绘的

水杯、企鹅、猫耳耳机、收音机——16×16 逐像素画的，替换宿主菜单里的默认字形。选中态由 `aria-current` / `aria-selected` 驱动，不用猜。

## 安装

**推荐从 git 安装**，拿到的总是仓库 `main` 的最新版：

```powershell
dsh plugin --profile desktop add github:Lygus-496/dsh-cyui
```

要固定到某个版本就加 tag：

```powershell
dsh plugin --profile desktop add github:Lygus-496/dsh-cyui#v3.1.4
```

包里的 `lib/client.js` 是构建好的，git 安装不需要本地编译，也不会运行任何构建脚本。

备选：从 Release 下载 tarball 后安装。

```powershell
dsh plugin --profile desktop add https://github.com/Lygus-496/dsh-cyui/releases/download/v3.1.4/dsh-cyui-3.1.4.tgz
```

**装完重启一次。** 桌面端没有页面刷新，client 改动一律靠重启生效。

## 兼容性笔记（DSH 0.4.0-rc.2 实测）

上一版曾在宿主元素上写 `overflow: hidden` / `isolation` / `position` / 超高 `z-index`，把整个窗口的交互锁死。现在的铁律：

- 只改画出来的东西：`color`、`background-color`、`background-image`、`box-shadow`、`border-color`；**不碰布局 / 定位 / overflow**
- 自有元素一律 `pointer-events: none`；装饰 root 的 `z-index` 为 1，交互 dock 为 60（仍低于宿主动画 / 弹窗的 1000 级）；只有挂件与背景面板 `pointer-events: auto`
- 不覆盖宿主子组件的背景色；新方案只让 `mP3x-q_frame`、Windows 下的 `mP3x-q_centerCol` 与侧栏内层 `wtg9ga_root` 让出填充（后两者都会把同一底色再铺一遍），其余全由令牌驱动
- CSS 由 `<style>` 的 `media` 属性启停（`"not all"` ↔ `"all"`）；`HTMLStyleElement` 没有可用的 `.disabled` 属性（那是 `CSSStyleSheet` 的），实测无效

### 实际踩过的三个坑

| 现象 | 原因 | 处理 |
|---|---|---|
| 外观行没出现，控制台报 `already has an entry with id "appearance"` | list slot 的同 id 必须用**不同且更低**的 priority 才能覆盖 | `ctx.slots.register({ name: "settings.general.item", id: "appearance", priority: -1, order: 10 }, CyuiAppearanceRow)` |
| 默认启动变浅色、`<body>` 上没有任何令牌 | 布局的 `ThemePresenter` 监听器注册在插件之后；在 `theme/change` 里同步 `setTheme("cyui")` 会被外层旧快照覆盖 | 把重申推迟到当前 emit 之后的微任务（`queueMicrotask`），等宿主 `adopt()` 完成再切回 |
| 切到宿主主题后残留 CYUI 颜色 | 我们写入的是内联 `important`，内置主题令牌为空不会覆盖它们 | 退出时按宿主快照逐个写回值（没有的键 `removeProperty`），再停用样式与覆盖层 |

### 令牌的真相

- 内置 `light` / `dark` 的 `tokens` 是空对象 `{}`，配色完全来自主题包里的 `body{…}` 与 `body[data-ds-dark-theme]{…}` 两段样式表（各 157 条声明）。
- 0.4.0 的 `mP3x-q_sidebarCol` 计算后的 `position` 是 `static`，所以任何挂在它身上的绝对定位伪元素都不可靠；边框流光必须在自有层里按实测矩形绘制。会话条目是 `div[role=treeitem][aria-selected=true|false]`（高 32px），旧的行标记只查 `button/a/role=button` 会漏掉它们，现已纳入并跳过行内嵌套按钮。
- 自定义主题通过 `theme.register({ id, colorScheme: "dark", tokens })` 提供令牌；`ThemePresenter.apply(snapshot)` 每次先把上一次的 `appliedTokens` 逐个 `removeProperty`，再 `body.style.setProperty(name, value)`（无优先级）。
- 外观行的 slot 目录里说「复用已发布的 id 会替换它」，实际需要配合 `priority` 才能覆盖内置行。

## 更新记录

见 [CHANGELOG.md](CHANGELOG.md)。

## 开发

```powershell
node scripts/build-client.mjs   # 内联图标与令牌 → lib/client.js
python scripts/pixel-art.py     # 重新生成四个物件图标
python scripts/make-icon.py     # 从原图生成插件图标
```

推送用 `push.ps1`（走系统 git，凭证由 Git Credential Manager 管理）。

## 许可

代码：MIT。

**插件图标（`icon.png`，猫耳耳机头像）是 AI 图像生成工具的输出，不是原创手绘**，作者不对此图主张著作权。如果介意这一点：

```powershell
# 换成你自己的图
python scripts/make-icon.py   # 改脚本里的 SRC 路径为新图片
```

或者直接删掉 `icon.png` 并从 `package.json` 的 `files`、`exports` 里去掉它——没有图标时，插件列表会显示默认图案，功能不受影响。

菜单里的四个物件图标（水杯 / 企鹅 / 猫耳耳机 / 收音机）是 `scripts/pixel-art.py` 逐像素画的原创图，16×16。

包内不含壁纸图片，壁纸由使用者导入。**可拖动挂件使用的 256px 头像**（`assets/satone-chibi.webp`，构建时内联）是使用者自己选定的 `dsh-whale-widget` 自定义角色图的缩小副本，不是作者原创，也不表示对原图主张著作权；它是可以替换的：换掉该文件并重跑 `node scripts/build-client.mjs` 即可。


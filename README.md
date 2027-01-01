# CYUI

> 给 DeepSeek Harness 换上聪音配色的深色外观：紫、青、粉，加上你自己的背景图。

CYUI 现在是一个正式的深色外观：以 DSH 自带的深色令牌为底，换上聪音（Satone）的配色元素。外观设置里多了一个「聪音」选项，启动默认就是它；选浅色 / 深色 / 跟随系统时完整让位给宿主主题。背景图、指针光与数据流装饰仍然保留。

**包里不含任何图片。** 壁纸由你导入，装上是深紫渐变底，不会出现"图丢了"的空洞感。

![插件图标](icon.png)

<sub>图标为 AI 生成的图像，非原创手绘，详见文末「许可」。</sub>

## 特点

### 外观里的第四个选项：聪音

设置 → 通用设置 → 外观：浅色 / 深色 / 跟随系统 / **聪音**。默认启动即「聪音」，选择保存在本机（`localStorage` 的 `dsh-cyui-appearance`），重载后保持；选其它三项时主题完整让位给宿主。

- **底色是 DSH 自己的深色**：宿主 0.4.0 的 149 个深色令牌全部纳入，共 164 个令牌，其中 141 个染成聪音的紫 / 青 / 粉。
- **表面只有一层**：只让外壳 `frame` / `centerCol` 让出底色；会话根 82%、侧栏 86%、输入卡片 94%。输入区、按钮、气泡、弹窗、菜单都回到宿主自己的组件样式，不再有叠加的色块、径向输入卡或文字投影。
- **状态色也换成了聪音系**：成功薄荷青、错误玫红、警告珊瑚粉、链接青色、主按钮紫罗兰。

### 背景是你自己的

右下角一个几乎看不见的圆按钮 `▣`，点开是背景面板：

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
- 文字：主文字 `#f3eef9`、次文字 `#d4cce4`、三级 `#b9afcd`、说明 `#a79ec0`——在 82% 的深紫底上即使透出亮壁纸也保持可读。
- 表面透明度收敛为一套：会话底 `rgba(19,16,29,.82)`、侧栏 `rgba(15,13,24,.86)`、输入卡片 `rgba(32,28,46,.94)`；菜单、弹窗、浮层用不透明的深紫（`#221d33` 等）。
- 令牌以 CSSOM 内联 `important` 重写到 `<body>`。宿主内置的 light / dark 主题令牌是空对象——它们的配色来自样式表；自定义主题才通过 `theme.register` 的 `tokens` 生效。
- 切换逻辑：选宿主主题时，把宿主新快照里的令牌值写回（我们多出来的 15 个移除），并停用本主题的样式与覆盖层；选回聪音时重新写入 164 个令牌并开启绘制层。

### 会动的部分，克制

| 效果 | 位置 | 做法 |
|---|---|---|
| 指针冷光 | 全局，跟随鼠标 | 560px 紫 / 青径向光，`translate3d` + `rAF` 合帧 |
| 滚读进度 | 顶部 2px | 青→紫→品红渐变 |
| 数据流 | 侧栏 | 34px 间距的青色细线，5.5s 上行 |
| 霓虹流光 | 侧栏与对话区的分界线 | 24% 高的光带，6.5s 下行，压在 2px 宽的线上 |
| 电磁边 | 菜单行 / 会话行 | 左缘数据轨常驻，hover 时通电、外框、内发光、光带横滚 |
| 取景框 | 四角 | 16px 直角括号 |
| 数据网格 | 整个窗口 | 36px 网格，径向遮罩只留边缘，26s 缓漂 |

全部是 `background-image` / `box-shadow` / `background-position` 动画。**没有一条碰布局**——最坏情况是多一点光，不会点不动。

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
dsh plugin --profile desktop add github:Lygus-496/dsh-cyui#v3.0.0
```

包里的 `lib/client.js` 是构建好的，git 安装不需要本地编译，也不会运行任何构建脚本。

备选：从 Release 下载 tarball 后安装。

```powershell
dsh plugin --profile desktop add https://github.com/Lygus-496/dsh-cyui/releases/download/v3.0.0/dsh-cyui-3.0.0.tgz
```

**装完重启一次。** 桌面端没有页面刷新，client 改动一律靠重启生效。

## 兼容性笔记（DSH 0.4.0-rc.2 实测）

上一版曾在宿主元素上写 `overflow: hidden` / `isolation` / `position` / 超高 `z-index`，把整个窗口的交互锁死。现在的铁律：

- 只改画出来的东西：`color`、`background-color`、`background-image`、`box-shadow`、`border-color`；**不碰布局 / 定位 / overflow**
- 自有元素一律 `pointer-events: none`，`z-index ≤ 5`；背景面板与按钮放在自有覆盖层里，`pointer-events: auto`
- 不覆盖宿主子组件的背景色；新方案只让 `mP3x-q_frame` 与 Windows 下的 `mP3x-q_centerCol` 让出填充，其余全由令牌驱动
- CSS 由 `<style>` 的 `media` 属性启停（`"not all"` ↔ `"all"`）；`HTMLStyleElement` 没有可用的 `.disabled` 属性（那是 `CSSStyleSheet` 的），实测无效

### 实际踩过的三个坑

| 现象 | 原因 | 处理 |
|---|---|---|
| 外观行没出现，控制台报 `already has an entry with id "appearance"` | list slot 的同 id 必须用**不同且更低**的 priority 才能覆盖 | `ctx.slots.register({ name: "settings.general.item", id: "appearance", priority: -1, order: 10 }, CyuiAppearanceRow)` |
| 默认启动变浅色、`<body>` 上没有任何令牌 | 布局的 `ThemePresenter` 监听器注册在插件之后；在 `theme/change` 里同步 `setTheme("cyui")` 会被外层旧快照覆盖 | 把重申推迟到当前 emit 之后的微任务（`queueMicrotask`），等宿主 `adopt()` 完成再切回 |
| 切到宿主主题后残留 CYUI 颜色 | 我们写入的是内联 `important`，内置主题令牌为空不会覆盖它们 | 退出时按宿主快照逐个写回值（没有的键 `removeProperty`），再停用样式与覆盖层 |

### 令牌的真相

- 内置 `light` / `dark` 的 `tokens` 是空对象 `{}`，配色完全来自主题包里的 `body{…}` 与 `body[data-ds-dark-theme]{…}` 两段样式表（各 157 条声明）。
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

包内不含任何第三方图片素材：壁纸由使用者导入，不进包。


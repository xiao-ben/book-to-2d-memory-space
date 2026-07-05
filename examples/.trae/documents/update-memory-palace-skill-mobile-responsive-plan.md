# 将最近交互与响应式改动同步到 book-to-2d-memory-space skill 的计划

## Summary

本计划用于把最近几轮在定语从句记忆宫殿中沉淀出的可复用改动，同步到项目自定义 skill：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space`。

目标是让未来使用该 skill 生成 2D 记忆宫殿时，默认继承当前已验证的工程约束与模板能力：

- 响应式全屏显示，避免固定 `960x720` 和黑边问题。
- 使用 Phaser Canvas renderer 与 `Phaser.Scale.RESIZE`。
- 大屏初始居中，小屏/移动端可随角色移动。
- DOM 弹窗覆盖层，不受 Phaser camera zoom/scroll 影响。
- DOM speech bubble 使用 camera-aware world-to-screen 坐标转换。
- 移动端圆形拖动摇杆，只锁定上下左右四方向。
- 移动端“查看”按钮和弹窗“继续/关闭”按钮。
- 弹窗内容支持触屏滚动。
- 固定单文件打包脚本，避免以后继续手工拼装单文件 HTML。
- 单文件打包输出的要求、模板和检查项。

用户已确认模板引擎更新策略：**直接同步当前项目根目录的 `memory-palace-engine.js` 作为 skill 的模板基线**，而不是在旧模板上做零散补丁。

## Current State Analysis

### 当前 skill 位置

- Skill 主文档：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/SKILL.md`
- 引擎模板：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/templates/memory-palace-engine.js`
- 入口模板：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/templates/scene-entry-template.html`
- 示例数据模板：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/templates/livingroom-agent-scene.example.js`
- 计划新增脚本目录：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/scripts/`

### 已发现的差异

当前项目根目录的 `memory-palace-engine.js` 已包含最近验证过的能力：

- `type: Phaser.CANVAS`
- `scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH }`
- `_applyResponsiveCamera`
- `_shouldCenterMapOnStart`
- `_centerCameraOnMap`
- `_startCameraFollow`
- `_worldToScreen`
- `_ensureDomDialog`
- `_ensureMobileControls`
- `mobileInput`
- `mobile-joystick`
- `mobile-joystick-knob`
- `_setMobileJoystickVector`
- `mobile-action`
- `dialog-next`
- `-webkit-overflow-scrolling: touch`
- `window.MemoryPalaceGame`
- `return game`

而 skill 模板中的 `templates/memory-palace-engine.js` 仍是旧实现：

- 使用 `Phaser.AUTO`
- 固定 `width: 960`, `height: 720`
- 使用 `Phaser.Scale.ENVELOP`
- 移动只支持键盘，不支持移动端摇杆。
- 弹窗仍是 Phaser scene 内部 graphics/text UI，不是 DOM overlay。
- dialog 仍依赖固定坐标与 Phaser camera，容易在响应式 zoom/scroll 下错位。

`templates/scene-entry-template.html` 也仍有旧约束：

- `html, body` 未使用 `100dvh`。
- `#game-wrapper` 使用 `height: 100vh`。
- 控制提示仍只写 `WASD 移动 · 空格互动 · 鼠标点击物体`，未体现移动端“查看”。

`SKILL.md` 当前技术要求仍写：

- Scaling 使用 `ENVELOP`。
- Compatibility 主要是 modern desktop browsers。
- Dialog 建议使用 Phaser 内高 depth 多页 RPG dialogue。

这些要求已经和当前项目的实际验证结果不一致，需要更新。

仓库中未发现现成的单文件打包脚本，也没有 `package.json` 或 npm scripts。当前 `定语从句-记忆宫殿-单文件.html` 是一次性产物，包含以下可抽象为脚本的规律：

- 将 Phaser CDN 脚本内联为 `<script>...</script>`。
- 将本地 `memory-palace-engine.js` 和 `data/<topic>.js` 内联。
- 将 CSS 中的 `assets/ui/speech_bubble.png` 转为 `data:image/png;base64,...`。
- 将 scene data 中 `path: 'assets/...png'` 或 `path: "assets/...png"` 改写为 `__singleFileAssetUrl("assets/...png")`。
- 在 data 脚本前插入 `__SINGLE_FILE_ASSETS__`、`__SINGLE_FILE_ASSET_URLS__` 和 `__singleFileAssetUrl()`，用 Blob URL 向 Phaser image loader 提供图片。

因此本次计划需要把这套逻辑做成固定 Node 脚本，并写入 skill 的使用说明。

## Proposed Changes

### 1. 更新 skill 主文档 `SKILL.md`

文件：

- `/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/SKILL.md`

改动内容：

- 将 Technical Requirements 中的渲染和缩放要求改为：
  - Phaser 3.60+
  - `Phaser.CANVAS`
  - `Phaser.Scale.RESIZE`
  - `autoCenter: Phaser.Scale.CENTER_BOTH`
  - 使用响应式 camera 计算 zoom 和 bounds，避免固定画布尺寸。
- 将 Controls 改为：
  - 桌面：WASD / arrow keys 移动，Space 互动，鼠标点击物体。
  - 移动端：左下角圆形拖动摇杆，输入锁定为上/下/左/右四方向；右下角“查看”按钮互动或翻页。
- 将 Dialog 要求从 Phaser 内部高 depth UI 改为：
  - 使用 DOM overlay `#memory-dialog`。
  - 弹窗必须 fixed 居中，宽高基于 viewport / `100dvh`。
  - 内容区 `overflow-y: auto`，并设置 `-webkit-overflow-scrolling: touch`。
  - 必须有可点击/可触摸的关闭按钮和 `dialog-next` 继续/关闭按钮。
- 将 UI Overlay 要求补充：
  - Speech bubble 是 DOM 元素。
  - 位置必须通过 camera-aware world-to-screen 转换计算，不能使用固定 canvas 坐标。
  - 移动端 controls 的 `touch-action: none`，按钮阻止事件穿透。
- 增加 Responsive / Mobile Constraints 小节：
  - 入口 HTML 必须使用 `height: 100dvh`。
  - 小地图/紧凑地图需使用 `fillViewportZoom` 逻辑避免黑边。
  - 大屏初始可居中地图，玩家开始移动后 camera follow。
  - 初始居中要保留底部玩家可见性，避免角色被裁切。
- 增加 Single-file Output 小节：
  - 用户要求单文件版时，必须内联 Phaser、engine、data 和图片资源。
  - 图片资源转成 base64 或 Blob URL。
  - 单文件必须保留移动端摇杆、DOM 弹窗、资源 resolver 和 `window.MemoryPalaceGame`。
- 增加 Verification Checklist 小节：
  - `node --check memory-palace-engine.js`
  - 场景结构测试（如存在）
  - 响应式/移动端字符串回归检查（如存在）
  - 浏览器验证：摇杆移动、查看按钮打开弹窗、继续按钮翻页、弹窗内容可滚动。
- 保留现有空间映射、对象设计、资产复用原则，不引入新的视觉风格要求。

### 2. 直接同步引擎模板 `templates/memory-palace-engine.js`

文件：

- 源：`/Users/bytedance/Documents/memory-palac/memory-palace-engine.js`
- 目标：`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/templates/memory-palace-engine.js`

实施方式：

- 用当前项目根目录的 `memory-palace-engine.js` 替换 skill 的 `templates/memory-palace-engine.js`。
- 替换后保留文件名和模板位置不变，让 skill 后续复制模板时直接获得最新引擎能力。

替换后必须确认模板包含：

- `Phaser.CANVAS`
- `Phaser.Scale.RESIZE`
- `_applyResponsiveCamera`
- `_shouldCenterMapOnStart`
- `_centerCameraOnMap`
- `_startCameraFollow`
- `_ensureDomDialog`
- `_worldToScreen`
- `_ensureMobileControls`
- `mobile-joystick`
- `mobile-joystick-knob`
- `_setMobileJoystickVector`
- `mobile-action`
- `dialog-next`
- `-webkit-overflow-scrolling: touch`
- `window.MemoryPalaceGame`
- `return game`

### 3. 更新入口模板 `templates/scene-entry-template.html`

文件：

- `/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/templates/scene-entry-template.html`

改动内容：

- 将 `html, body` 更新为：
  - `width: 100%; height: 100%; height: 100dvh;`
- 将 `#game-wrapper` 更新为：
  - `width: 100vw; height: 100dvh;`
- 保持 `#game-container` 全屏填充。
- 保持 `#speech-bubble` DOM 结构和高 z-index。
- 控制提示更新为兼容桌面和移动端，例如：
  - `WASD/方向键移动 · 空格/查看互动 · 鼠标点击物体`
- 引擎脚本版本示例更新到一个新的模板版本，例如：
  - `memory-palace-engine.js?v=4`
  - `data/agent-livingroom.js?v=4`
- 不在入口模板里硬编码移动端控件 DOM；移动控件仍由引擎 `_ensureMobileControls()` 注入。

### 4. 视情况补充示例模板说明，不强制改数据结构

文件：

- `/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/templates/livingroom-agent-scene.example.js`

计划默认不改该文件，因为最近几轮主要是引擎、入口、交互和打包约束变化，不是 scene data schema 变化。

仅当实施时发现 example 与同步后的当前引擎不兼容，才做最小兼容修正；不得重写示例内容或变更概念映射。

### 5. 新增固定单文件打包脚本

文件：

- `/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/scripts/bundle-memory-palace.js`

可选同步位置：

- `/Users/bytedance/Documents/memory-palac/scripts/bundle-memory-palace.js`

实施决策：

- 因用户要求“做成一个固定脚本”，本计划实施时应创建可复用脚本，而不是只在 `SKILL.md` 中描述手工步骤。
- 脚本主版本放在 skill 的 `scripts/` 下，作为后续 skill 复用资产。
- 同时在当前项目根目录创建 `scripts/bundle-memory-palace.js`，方便当前项目直接重新生成 `定语从句-记忆宫殿-单文件.html`；该脚本内容与 skill 中脚本保持一致。
- 不新增 `package.json`，不引入 npm 依赖，使用 Node 22 内置能力和标准库。

脚本命令接口：

```bash
node scripts/bundle-memory-palace.js --entry 定语从句-记忆宫殿.html --out 定语从句-记忆宫殿-单文件.html
```

支持参数：

- `--entry <path>`：必填，入口 HTML。
- `--out <path>`：必填，输出单文件 HTML。
- `--root <path>`：可选，默认使用 `--entry` 所在目录作为资源根目录。

脚本行为：

1. 读取入口 HTML。
2. 找出并内联所有 `<script src="..."></script>`：
   - 本地相对路径脚本从 `--root` 读取。
   - 远程 `https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.min.js` 使用 Node 内置 `fetch` 在打包时下载并内联；运行后的单文件不再依赖网络。
   - 保留原有 inline script。
3. 处理 CSS 中的图片 URL：
   - 至少支持 `assets/ui/speech_bubble.png`。
   - 将 `url('assets/...png')` / `url("assets/...png")` 转为 `url('data:image/png;base64,...')`。
4. 扫描本地 data 脚本中的 PNG 资源引用：
   - 匹配 `path: 'assets/...png'` 和 `path: "assets/...png"`。
   - 收集资源路径并读取为 base64。
   - 将原 path 值改写为 `path: __singleFileAssetUrl("assets/...png")`。
5. 在 data 脚本前插入资源 resolver：
   - `const __SINGLE_FILE_ASSETS__ = {...};`
   - `const __SINGLE_FILE_ASSET_URLS__ = Object.create(null);`
   - `function __singleFileAssetUrl(assetPath) { ... }`
   - resolver 使用 `atob`、`Uint8Array`、`Blob`、`URL.createObjectURL`，保持和当前单文件产物一致。
6. 输出 HTML 到 `--out`。
7. 打印明确结果：
   - 输出路径。
   - 内联脚本数量。
   - 内联 PNG 资源数量。
   - 输出文件大小。

失败处理：

- 入口文件不存在：退出码 1，提示 `Entry file not found`。
- 本地脚本或图片资源不存在：退出码 1，提示缺失路径。
- 远程 Phaser 下载失败：退出码 1，提示网络失败和 URL；不生成半成品。
- 找不到任何 data 脚本资源时不报错，但输出 warning，便于支持纯程序纹理场景。

脚本不做的事：

- 不压缩 JS/CSS。
- 不改写业务数据内容。
- 不自动启动 HTTP server。
- 不自动修改入口 HTML 版本号。
- 不处理非 PNG 资源，除非后续用户明确需要。

### 6. 更新 skill 文档里的单文件打包说明

文件：

- `/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/SKILL.md`

在 `Bundled Resources` 或新增 `Single-file Bundling` 小节中加入：

```bash
node scripts/bundle-memory-palace.js --entry <topic>-记忆宫殿.html --out <topic>-记忆宫殿-单文件.html
```

说明：

- 在当前项目内，使用项目根目录 `scripts/bundle-memory-palace.js`。
- 在新项目或隔离输出目录中，从 skill 目录复制：

```bash
cp <skill_dir>/scripts/bundle-memory-palace.js ./scripts/bundle-memory-palace.js
```

- 打包后必须检查单文件包含：
  - Phaser inline script。
  - `MemoryPalaceEngine` inline script。
  - scene data inline script。
  - `__SINGLE_FILE_ASSETS__`。
  - `__singleFileAssetUrl`。
  - `mobile-joystick`。
  - `dialog-next`。

### 7. 不修改当前业务页面和数据

本计划实施阶段不应修改：

- `/Users/bytedance/Documents/memory-palac/定语从句-记忆宫殿.html`
- `/Users/bytedance/Documents/memory-palac/定语从句-记忆宫殿-单文件.html`
- `/Users/bytedance/Documents/memory-palac/data/relative-clauses.js`
- `/Users/bytedance/Documents/memory-palac/tests/responsive-camera.test.js`
- `/Users/bytedance/Documents/memory-palac/tests/relative-clauses-scene.test.js`

这些文件已体现最近改动，可作为 skill 同步的参考和验证依据；除非用户后续明确要求，不再继续改业务页面。

例外：

- 允许使用新增的 `scripts/bundle-memory-palace.js` 重新生成 `定语从句-记忆宫殿-单文件.html` 作为脚本验收产物，但不得借机修改其业务内容、知识点、布局或交互逻辑。

## Assumptions & Decisions

- 用户目标是更新 skill，让未来生成记忆宫殿时默认符合最近几轮沉淀出的工程约束，而不是继续迭代当前定语从句页面。
- 用户已选择“直接同步当前引擎”，所以实施时不需要在旧模板上手工拼补移动端和 DOM 弹窗逻辑。
- 当前项目根目录 `memory-palace-engine.js` 是已验证的基线。
- `SKILL.md` 应描述规范、约束、模板使用方式和验收清单；不应写成某一次定语从句任务的复盘。
- 保持 skill 的触发条件和核心定位不变：把书籍、文章、概念或学习材料转换成 2D 像素记忆宫殿。
- 不新增依赖，不引入构建系统，不新增部署流程。
- 当前仓库没有发现可复用单文件打包脚本；根据用户补充要求，本计划明确新增固定脚本。
- 固定脚本采用 Node 标准库和内置 `fetch`，不新增 npm 依赖。

## Verification Steps

实施完成后运行以下检查：

1. 语法检查：

```bash
node --check .trae/skills/book-to-2d-memory-space/templates/memory-palace-engine.js
```

2. skill 模板内容检查：

```bash
rg -n "Phaser.CANVAS|Phaser.Scale.RESIZE|_ensureDomDialog|_worldToScreen|_ensureMobileControls|mobile-joystick|mobile-action|dialog-next|window.MemoryPalaceGame|return game" .trae/skills/book-to-2d-memory-space/templates/memory-palace-engine.js
```

3. 入口模板检查：

```bash
rg -n "100dvh|WASD/方向键|空格/查看|memory-palace-engine.js\\?v=4" .trae/skills/book-to-2d-memory-space/templates/scene-entry-template.html
```

4. 打包脚本语法检查：

```bash
node --check scripts/bundle-memory-palace.js
node --check .trae/skills/book-to-2d-memory-space/scripts/bundle-memory-palace.js
```

5. 打包脚本功能检查：

```bash
node scripts/bundle-memory-palace.js --entry 定语从句-记忆宫殿.html --out /tmp/定语从句-记忆宫殿-单文件-test.html
```

输出文件检查：

```bash
node -e "const fs=require('fs'); const html=fs.readFileSync('/tmp/定语从句-记忆宫殿-单文件-test.html','utf8'); for (const s of ['const MemoryPalaceEngine','const relativeClausesClassroom','__SINGLE_FILE_ASSETS__','__singleFileAssetUrl','mobile-joystick','dialog-next']) if(!html.includes(s)) throw new Error('missing '+s); console.log('bundle smoke checks passed');"
```

6. skill 文档检查：

```bash
rg -n "Phaser.CANVAS|Phaser.Scale.RESIZE|DOM overlay|移动端|圆形拖动摇杆|单文件|bundle-memory-palace|Verification" .trae/skills/book-to-2d-memory-space/SKILL.md
```

7. 回归对照：

```bash
node --check memory-palace-engine.js
node tests/responsive-camera.test.js
node tests/relative-clauses-scene.test.js
```

这些检查都通过后，才能说明 skill 的约束与模板已经和最近几轮项目改动对齐。

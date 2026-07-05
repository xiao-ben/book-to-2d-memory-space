# 技术实现参考

## 引擎纹理工作流

概念锚点的像素外观在 `memory-palace-engine.js` 注册，**不是**只在 data 里写 key。

### 实现顺序

```text
1. grep memory-palace-engine.js 搜索现有 key（obj_ / pp_ / cn_）
2. 能复用 → 直接在 data/objects[] 引用
3. 不能复用 → 在引擎 preload 加生成器 → 再在 data 引用
4. 语法教室 → 复用 cn_classroom_* 地图 + cn_* / pp_* 装饰与物件族
```

### 新增纹理示例

在 `PalaceScene` 的 preload 纹理注册区添加调用：

```js
this._obj_my_concept(scene, OW);
```

实现生成器（参考 `_obj_three_circle_mixer`）。**必须遵守视觉质量标准**，否则成品会显得扁平「乖乖的」：

- ① 深色描边勾轮廓；② ≥2 级明暗（高光 + 阴影），非纯色块；③ 画布够大让细节清晰（核心物件 ≥ 96px）；④ 剪影独特、相邻锚点一眼可分。

```js
_obj_my_concept(s, O) {
  this._make(s, 'obj_my_concept', O, g => {
    // 阴影/底座
    g.fillStyle(0x000000, 0.18); g.fillEllipse(O / 2, O * 0.86, O * 0.5, O * 0.14);
    // 主体 + 明暗
    g.fillStyle(0xcc7a2a); g.fillCircle(O / 2, O / 2, O / 3);           // 阴影面
    g.fillStyle(0xffaa44); g.fillCircle(O / 2 - 3, O / 2 - 3, O / 3.4); // 亮面
    g.fillStyle(0xffe0a0); g.fillCircle(O / 2 - 7, O / 2 - 7, O / 9);   // 高光
    // 描边
    g.lineStyle(3, 0x3a2410, 1); g.strokeCircle(O / 2, O / 2, O / 3);
  });
}
```

在 data 中引用（配 `_idle` 待机动效，按纹理尺寸调 `scale`/`markerOffsetY`）：

```js
{ key: 'obj_my_concept', x: 12, y: 10, id: 'my-concept', name: '…', scale: 0.78, markerOffsetY: 48, _idle: 'bob' }
```

改引擎后必跑：

```bash
node --check memory-palace-engine.js
node tests/responsive-camera.test.js
```

## 引擎与渲染

- **库**：Phaser 3.60+（CDN：`phaser@3.60.0`）
- **渲染器**：`Phaser.CANVAS`（单文件打包避免 WebGL 伪影）
- **缩放**：`Phaser.Scale.RESIZE` + `autoCenter: Phaser.Scale.CENTER_BOTH`
- **像素**：`Phaser.Textures.FilterMode.NEAREST`
- **文本**：UI 文本 `resolution: 2`；中文 `wordWrap: { width, useAdvancedWrap: true }`
- **视口**：HTML/body 使用 `100dvh`

## 相机

- 俯视角正交 RPG
- 根据视口计算边界与缩放
- `fillViewportZoom` 防止黑边；紧凑地图用 `cameraZoom`
- 玩家移动后启动相机跟随

## 控制

| 平台 | 输入 |
|------|------|
| 桌面 | WASD / 方向键移动；空格互动；鼠标点击物件 |
| 移动 | 左下圆形摇杆（仅四方向，无对角）；右下 `查看` 按钮 |

移动端控件由引擎注入：`#mobile-controls`、`.mobile-joystick`、`.mobile-joystick-knob`、`.mobile-action`。

- `touch-action: none`
- pointer cancel / up / lost capture / window blur 时清除输入

## 场景构建

### 环境

- 32×32 瓦片或瓦片式精灵
- **避免**不稳定 Tilemap API；用 Image 精灵 + StaticGroup 碰撞
- 通道 ≥ 2 tiles 宽
- 语法教室：`map.zones` 用 `cn_classroom_floor` + `cn_classroom_wall`

### 物件与装饰

- `objects[]` = **记忆点**：可交互概念锚点（每个核心概念一个），须视觉独特、可主动回忆
- `decorations[]` = **饱满度**：环境填充（黑板、课桌排、U 形桌、地毯、植物、灯具），不可交互
- **密度底线**（紧凑单房间）：
  - `objects.length` = 核心概念数（通常 5–15）
  - `decorations.length` ≥ **8**；推荐 ≥ `objects.length`
  - 至少 1 组**复合大家具**（如 `cn_student_rows`、`career_u_table`、`cn_front_blackboard`）
  - `map.zones` ≥ 2 种地板/地毯分区，减少「一整块空地板」
- 大家具用复合纹理 + 固定低 `depth`，防角色遮挡
- 每个交互物件上方浮动 `interaction_marker`

**反例**：10 个概念锚点 + 0–2 条装饰、无墙饰无课桌排 → 不合格，补装饰后再交付。

**参考**：`how-to-find-what-you-want.js`（10 objects + 12 decorations）、`present-perfect.js`（9 + 9 + 教室复合体）。

### 交互与对话框

靠近物件 → 标记 → 空格/点击/`查看` → DOM 对话框 `#memory-dialog`：

1. 物件名称 → 2. **先回忆**（`recallPrompt`，提示「先别看解析」）→ 3. 解释 → 4. quote → 5. relation → 6. memoryTransform → 7. selfCheck → **末页自评**「✓ 记住了，点亮 / 还模糊」

对话框：`position: fixed`、居中、`100dvh`、可滚动、有 `dialog-next` 与 `dialog-rate`。

## 游戏化层（引擎内置，默认开启）

`_initGameplay(cfg)` 在场景创建末尾自动运行，无需在 data 里手写。构成：

| 机制 | 说明 | 相关 API |
|------|------|----------|
| 进度 HUD | 顶部 `💡 已点亮 X/N`，只统计有 `conceptData` 的锚点 | `#mp-hud` |
| 引导光环 | 未点亮锚点呼吸光环（ADD 混合）；点亮后转暖金常亮 | `mp_beacon` 纹理 |
| 两段式回忆卡 | 首页强制回忆，末页自评点亮 | `dialog-rate` |
| 点亮奖励 | 粒子迸发 + 相机闪光 + WebAudio 双音 | `_rewardMastery` / `_beep` |
| 通关庆祝 | 全部点亮弹 `#mp-complete` + 彩带，可重置 | `completionTitle` / `completionMessage` |
| 进度持久化 | `localStorage`，键为 `mp_mastery::<cfg.title>` | 故 `cfg.title` 必须稳定唯一 |
| 待机动效 | `objects[]._idle`：`bob` / `wiggle` / `spin` / `pulse` | `_updateObjectAnims` |

要点：

- 每个核心概念物件都应配 `_idle`（静态柱/梯类可省）；`spin` 仅用于整体对称物件；`pulse` 慎用（与点亮弹跳冲突）。相邻锚点用不同动效或错开相位。
- 关闭整层：`gameplay: false`（一般不用）。
- 此层**通用、默认开**：新场景不要再自写进度/奖励逻辑，直接复用。

## 本地预览

多文件版依赖 `assets/` 路径，**不能**直接用 `file://` 打开：

```bash
cd /path/to/memory-palac
python3 -m http.server 8080
# 访问 http://localhost:8080/<主题>-记忆宫殿.html
```

单文件 `-单文件.html` 可双击离线打开。

## 资源

**仓库内**：直接用根目录 `assets/`。

**skill bootstrap**：

```bash
cp -R /path/to/memory-palac/assets ./assets
cp .../templates/memory-palace-engine.js ./memory-palace-engine.js
cp .../scripts/bundle-memory-palace.js ./scripts/
cp .../scripts/validate-scene.js ./scripts/
```

不要依赖运行时远程图像 URL。

## 单文件打包

```bash
node scripts/bundle-memory-palace.js \
  --entry <主题>-记忆宫殿.html \
  --out <主题>-记忆宫殿-单文件.html
```

打包后检查：`__SINGLE_FILE_ASSETS__`、`__singleFileAssetUrl`、`mobile-joystick`、`dialog-next`。

## 验证清单

### 流程

- [ ] 内容拆分与场景映射已在内部完成；无未解决的 **弱** 映射
- [ ] 预览图已展示并获用户确认或选定（3.5），或符合豁免条件
- [ ] 核心概念均为 **强**（或经用户接受的 **中**）
- [ ] 每个 concept 有回忆三字段；锚点视觉可区分，路线可主动回忆
- [ ] 每个 concept 有唯一或语义区分的 `objects[].key`
- [ ] 场景**饱满**：`decorations` 达密度底线，有复合大家具与分区，非空旷
- [ ] **布局对齐预览图**：物件相对位置、区域分布、装饰密度还原确认稿
- [ ] **像游戏**：游戏化层未被关闭；每个概念物件配了 `_idle`；`cfg.title` 稳定唯一
- [ ] **视觉不扁平**：新增纹理有描边 + 明暗 + 独特剪影；`scale`/`markerOffsetY` 调好不穿模
- [ ] data 文件头含动线与空间隐喻
- [ ] 行走路线可主动回忆

### 命令

```bash
node --check memory-palace-engine.js
node --check scripts/bundle-memory-palace.js
node scripts/validate-scene.js --html <主题>-记忆宫殿.html --data data/<topic>.js
node tests/<topic-kebab>-scene.test.js
node tests/responsive-camera.test.js   # 改引擎时
```

### 浏览器手测

- [ ] 桌面 WASD/方向键正常
- [ ] 移动摇杆仅四方向
- [ ] `查看` / 空格打开对话框；`recallPrompt` 在解释之前；末页有「记住了 / 还模糊」自评
- [ ] 点「记住了」→ 锚点点亮（金色对勾）+ 奖励特效 + 顶部进度 +1
- [ ] 全部点亮触发通关庆祝；刷新页面进度仍在（localStorage）
- [ ] 房间有待机动效（物件在轻微浮动/摇摆），非死板静止
- [ ] 长内容移动端可滚动
- [ ] 单文件版离线无 404

## 测试分层

### 层 1：基础（必做）

- HTML 加载引擎 + data，`MemoryPalaceEngine.launch(<Config>)`
- `conceptData` 字段完整；`objects[].id` 与 concept 键一一对应
- 地图尺寸在合理范围

### 层 2：回忆与内容（新场景必做）

- 每个 concept 有 `memoryTransform` / `recallPrompt` / `selfCheck`
- `quote` 含多行示例；语法类 ≥2 个「例N」
- `explanation.length > 80`

### 层 3：空间语义（推荐）

根据场景原型加布局断言，例如：

```js
// 工作室：三要素围绕中心
assert.ok(byId['important-values'].x < byId['three-circles'].x);
assert.ok(byId['strength-patterns'].x > byId['three-circles'].x);

// 语法教室：对比概念在左右
assert.ok(byId['have-has'].x < byId['past-participle'].x);

// 动线关键词出现在 route 文本中
const routeText = Object.values(config.conceptData)
  .map(c => `${c.relation}\n${c.memoryTransform}`).join('\n');
assert.ok(routeText.includes('过去'));
```

### 层 4：引擎（改引擎时）

- `node tests/responsive-camera.test.js`

## 新场景测试模板

```js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, '<主题>-记忆宫殿.html');
const dataPath = path.join(root, 'data', '<topic-kebab>.js');
const configName = '<topicCamelCase>';

assert.ok(fs.existsSync(htmlPath));
assert.ok(fs.existsSync(dataPath));

const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('memory-palace-engine.js'));
assert.ok(html.includes(`MemoryPalaceEngine.launch(${configName})`));

const code = `${fs.readFileSync(dataPath, 'utf8')}\n${configName};`;
const config = vm.runInNewContext(code, {});

const concepts = Object.keys(config.conceptData);
for (const [id, c] of Object.entries(config.conceptData)) {
  assert.ok(c.title && c.location && c.explanation.length > 80);
  assert.ok(c.quote && c.relation);
  assert.ok(c.memoryTransform && c.recallPrompt && c.selfCheck, `${id} needs recall fields`);
}

const objectIds = new Set(config.objects.map(o => o.id));
for (const id of concepts) assert.ok(objectIds.has(id));

// TODO: 层 3 空间语义断言（按场景原型添加）

console.log(`${configName}: ${concepts.length} concepts OK`);
```

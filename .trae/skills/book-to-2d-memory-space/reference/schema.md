# 场景数据 Schema 与命名约定

## 文件命名

| 产物 | 约定 | 示例 |
|------|------|------|
| 数据文件 | `data/<topic-kebab>.js` | `data/how-to-find-what-you-want.js` |
| 配置常量 | `<topicCamelCase>` | `howToFindWhatYouWantStudio` |
| 入口 HTML | `<中文主题>-记忆宫殿.html` | `如何找到想做的事-记忆宫殿.html` |
| 单文件输出 | `<中文主题>-记忆宫殿-单文件.html` | `如何找到想做的事-记忆宫殿-单文件.html` |
| 场景测试 | `tests/<topic-kebab>-scene.test.js` | `tests/how-to-find-what-you-want-scene.test.js` |

入口 HTML 启动方式：

```html
<script src="memory-palace-engine.js?v=N"></script>
<script src="data/how-to-find-what-you-want.js?v=N"></script>
<script>
  MemoryPalaceEngine.launch(howToFindWhatYouWantStudio);
</script>
```

## data 文件头注释（必填）

每个 `data/<topic>.js` 顶部写块注释，记录场景设计与动线：

```js
/**
 * 现在完成时 · 语法教室记忆宫殿数据
 *
 * 场景：中国英语教室（28×20 tiles）
 * 动线：入口作业篮 -> have/has闸门 -> done加工台 -> 结果印章 -> 信号词卡 -> …
 * 空间隐喻：后方/入口代表过去，前方/黑板代表现现在，中间是时间走廊
 */
const presentPerfectClassroom = {
```

## 配置对象结构

```js
const howToFindWhatYouWantStudio = {
  title: '如何找到想做的事 · 职业探索工作室',  // 稳定唯一：游戏化层用它作 localStorage 进度键
  cameraZoom: 1.08,  // 可选；紧凑场景 1.05–1.15
  // gameplay: false,           // 可选，关闭内置游戏化层（进度/点亮/奖励/通关）；默认开启，一般不写
  // completionTitle: '毕业啦！',// 可选，自定义通关标题
  // completionMessage: '……',   // 可选，自定义通关文案（支持 <br>）

  tileAssets: [
    { key: 'home_floor_wood', path: 'assets/tiles/floor_wood.png' },
  ],

  conceptData: {
    'concept-id': {
      title: '物件标题：概念名',
      location: '空间中的具体位置描述',
      explanation: '详细解释（>80 字）',
      quote: '例1：...\n例2：...\n例3：...',
      relation: '该物件与空间路线/相邻概念的关系',
      memoryTransform: '概念如何转成可回忆图像',
      recallPrompt: '打开对话框前先让用户回忆的提示',
      selfCheck: '自测题或重建任务',
    },
  },

  map: {
    width: 24,
    height: 18,
    zones: [{ floor: 'cn_classroom_floor', x: [1, 26], y: [3, 18], wall: 'cn_classroom_wall' }],
    walls: [{ type: 'border' }, { x: 1, y: [1, 18], key: 'cn_classroom_wall' }],
    doorways: [],
  },

  characters: [
    { key: 'player_sheet', path: 'assets/characters/player.png' },
  ],

  player: { startX: 12, startY: 16, spriteKey: 'player_sheet' },

  objects: [
    {
      key: 'obj_three_keys',       // 必须在引擎中已注册纹理
      x: 12, y: 13,
      id: 'self-understanding',
      name: '三钥匙开题卡',
      scale: 0.98,
      markerOffsetY: 38,
      _idle: 'bob',                // 待机动效：bob/wiggle/spin/pulse（让房间会呼吸；静态柱梯类可省）
    },
  ],

  decorations: [
    { key: 'cn_front_blackboard', x: 14, y: 3, depth: 20 },
  ],

  npcs: [],  // 默认空；见下方 NPC 准则
};
```

## objects[].key 与引擎纹理

`objects[].key` **不是**随意字符串。纹理由 `memory-palace-engine.js` 在 preload 阶段通过 `generateTexture` 或 PNG 加载注册。

### 可复用 key 族

| 前缀 | 用途 | 示例 |
|------|------|------|
| `obj_*` | 通用/职业/Agent 概念物件 | `obj_three_circle_mixer`, `obj_confusion_map` |
| `pp_*` | 现在完成时语法物件 | `pp_have_has_gate`, `pp_done_machine` |
| `rc_*` | 定语从句语法物件 | `rc_pronoun_rack`, `rc_eraser_tray` |
| `cn_*` | 语法教室物件 | `cn_antecedent_desk`, `cn_sentence_basket` |
| `career_*` | 咨询工作室装饰 | `career_u_table`, `career_whiteboard_wall` |
| `home_*` | 家居瓦片/装饰（常配合 tileAssets PNG） | `home_desk_a`, `home_plant_a` |
| `memo_board`, `mirror` 等 | **旧版通用锚点** | 新场景禁止用于核心概念 |

### 新增概念纹理流程

1. 在 `memory-palace-engine.js` 的 `preload` 中注册：调用 `this._obj_<name>(scene, OW)` 或 `_make` / `_makeRect`
2. 实现 `_obj_<name>` 绘制函数，生成唯一视觉形态
3. 在 `data/<topic>.js` 的 `objects[]` 引用该 key
4. 若改引擎，跑 `node tests/responsive-camera.test.js`

详见 [technical.md](technical.md#引擎纹理工作流)。

## conceptData 字段要求

| 字段 | 新场景 | 旧场景 |
|------|--------|--------|
| title, location, explanation, quote, relation | 必填 | 必填 |
| memoryTransform, recallPrompt, selfCheck | 必填 | 迁移时补齐 |

`quote` 应含 `\n` 分隔的多条示例；语法类每条 concept 至少 2 个「例N」。

## 场景饱满度（decorations）

| 检查项 | 要求 |
|--------|------|
| 装饰数量 | `decorations.length` ≥ 8；推荐 ≥ `objects.length` |
| 复合家具 | 至少 1 项：`cn_student_rows` / `career_u_table` / `cn_front_blackboard` 等 |
| 生活细节 | 植物、灯具、地毯、书架、墙饰等分散在边缘与角落 |
| 地板分区 | `map.zones` 多种 floor/carpet，避免单一大色块空房间 |
| 与锚点分工 | `objects` = 记忆点；`decorations` = 让空间像真实房间，二者都要足 |

语法教室常用装饰：`cn_front_blackboard`、`cn_podium`、`cn_student_rows`、`cn_left/right_grammar_posters`、`cn_back_notice_board`、`home_plant_*`、`home_bookshelf_*`。

## objects 与 conceptData 对应

- `objects[].id` 必须与 `conceptData` 键一一对应
- 每个核心概念恰好一个交互物件
- 相邻核心概念不使用相同 `key`（除非差异由位置/名称编码对比）
- `objects[]._idle`：待机动效，值为 `bob` / `wiggle` / `spin` / `pulse`；每个概念物件都应配（静态柱/梯类可省），相邻锚点用不同动效或相位。`scale` / `markerOffsetY` 按纹理实际尺寸调好，标记浮于物件正上方

## NPC 准则

| 规则 | 说明 |
|------|------|
| 默认 | `npcs: []` 或不写 |
| 何时加 | 需要氛围、引导员、「咨询师生/练习同桌」角色时 |
| 数量 | 0–3 个 |
| 职责 | 不承载核心概念；概念解释在 `objects` + `conceptData` |
| 位置 | 不遮挡核心锚点动线 |

## 地图尺寸参考

| 场景类型 | 建议尺寸 (tiles) | map.zones 地板 key |
|----------|------------------|-------------------|
| 语法教室 | 26–28 × 18–21 | `cn_classroom_floor` |
| 咨询工作室 | 22–26 × 17–20 | `floor_wood` / `floor_tile` |
| 中型客厅 | 24–30 × 18–23 | `floor_wood` |

通道宽度至少 2 tiles；玩家 `startX/startY` 放在入口附近。

## 编辑已有场景

| 改动类型 | 操作 | 是否重出预览图 |
|----------|------|-------------------|
| 改 explanation / quote / 回忆字段 | 编辑 `conceptData` | 否 |
| 改物件坐标 | 编辑 `objects[]` | 否 |
| 改碰撞/墙壁 | 编辑 `map.walls` | 否 |
| 增删核心概念 | 同步改 `conceptData` + `objects` + 可能改引擎 | **是**（重出预览图） |
| 换空间隐喻 | 重做映射并重新出预览图 | **是** |

## 参考文件分级

| 文件 | 级别 | 说明 |
|------|------|------|
| `data/how-to-find-what-you-want.js` | **Gold** | 方法论场景；含回忆三字段；专属 obj 纹理 |
| `data/present-perfect.js` | **Gold** | 语法教室；pp/cn 纹理；含回忆三字段 |
| `data/present-continuous.js` | **Gold** | 语法教室；pc 纹理；含回忆三字段 |
| `data/relative-clauses.js` | **Gold** | 定语从句教室；rc/cn 纹理；含回忆三字段 |
| `data/agent-livingroom.js` | 布局参考 | Agent 客厅物件映射 |
| `data/santi-chapter1.js` | 叙事参考 | 大厅多区域章节映射 |

## 多章节 / 多房间

当前引擎为**单地图单场景**。长书拆分方式：

```text
第一章-记忆宫殿.html + data/chapter-1.js
第二章-记忆宫殿.html + data/chapter-2.js
…
```

交付时在说明中列出各章 HTML 链接；不做引擎内跨文件传送门（除非后续专门实现）。

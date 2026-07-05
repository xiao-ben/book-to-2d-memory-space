# 修改 book-to-2d-memory-space Skill：内容拆解与场景强适配强制闸门

## Summary

修改本地 skill：

`/Users/bytedance/Documents/memory-palac/.trae/skills/book-to-2d-memory-space/SKILL.md`

目标是让后续使用该 skill 生成记忆宫殿时，不能只把知识点机械贴到通用物件上。执行者必须先把用户要拆解的内容整理成概念结构，再把每个概念映射到高度贴合场景逻辑的具体物件，并在实现前进行强制二次确认。

用户已确认二次确认采用“强制闸门”：生成场景前必须先给出“内容拆解表 + 场景映射表”，并明确等待用户确认；未确认不得进入实现。

## Current State Analysis

当前 skill 已有以下相关内容：

* `Step 2: Analyze Content`：要求抽取 key concepts、logical structure、memorable details、themes。

* `Step 3: Design Spatial Mapping`：要求 zone theming、object association、spatial logic、memory anchors。

* `Design Principles`：已有 “One Object, One Concept” 和 “Spatial Logic” 原则。

* `Example Mapping`：已有概念到物件的示例表。

当前缺口：

* 没有明确禁止“内容拆解和场景物件弱关联”的实现方式。

* 没有要求先输出可审查的内容拆解表。

* 没有要求先输出可审查的场景映射表。

* 没有实现前强制等待用户确认的流程闸门。

* 没有适配性评分或检查项，执行者容易把抽象规则挂到通用海报、镜子、卡片等弱锚点上。

## Proposed Changes

### 1. 更新 Overview / Core Principle

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

在开头核心原则附近补充一句强约束：

* 记忆宫殿不是“文本摘要 + 任意房间装饰”。

* 内容拆解、场景选择、物件隐喻必须相互支撑。

* 如果概念只能挂在通用海报、公告板、抽象图标上，执行者必须重新设计空间隐喻或向用户确认。

这样让 skill 的最早部分直接设定质量底线。

### 2. 强化 Step 2：Analyze Content

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

在 Step 2 后新增“Content Breakdown Requirements”小节，要求执行者在进入空间设计前产出概念拆解：

每个概念至少包含：

* `Concept`：知识点名称。

* `Role`：它在整体内容中的作用，例如核心公式、前置条件、例外、对比、流程步骤、结果。

* `Relationship`：与其他概念的关系，例如因果、顺序、对比、层级、时间线。

* `Memory Need`：为什么这个概念需要一个独立空间锚点。

规则：

* 不允许只按原文段落机械切分。

* 不允许只列标题而不说明概念关系。

* 如果概念之间存在明显流程、时间线、对比或层级，拆解必须保留这些结构。

### 3. 强化 Step 3：Design Spatial Mapping

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

在 Step 3 增加“High-Fit Mapping Rules”：

* 场景必须服务内容结构，而不是先选场景再硬塞概念。

* 每个交互物件必须解释它为什么适合该概念。

* 物件位置必须解释它为什么放在那里。

* 物件之间的空间关系必须反映概念关系：顺序、对比、因果、层级、起点/终点。

* 优先使用生活化、动作化、流程化物件；避免把多个概念都挂在 `memo_board`、海报、镜子、抽象卡片等通用锚点上。

新增映射质量标准：

* `Strong`：物件的外形、位置、交互含义都和概念吻合。

* `Medium`：物件只在其中一两个维度吻合，可接受但应说明原因。

* `Weak`：只是贴标签或摆海报，不可直接实现，必须重新设计或向用户确认。

### 4. 新增强制二次确认闸门

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

在 Step 3 和 Step 4 之间新增：

`### Step 3.5: Confirm Content-to-Scene Fit`

要求执行者在写代码或生成场景前，必须向用户展示两个表：

1. 内容拆解表：

| Concept | Role   | Relationship | Memory Need |
| ------- | ------ | ------------ | ----------- |
| <br />  | <br /> | <br />       | <br />      |

1. 场景映射表：

| Concept | Scene Object | Location | Fit Rationale | Fit Level |
| ------- | ------------ | -------- | ------------- | --------- |
| <br />  | <br />       | <br />   | <br />        | <br />    |

硬性规则：

* 必须明确问用户是否确认该拆解和映射。

* 用户未确认前，不得进入 Step 4，不得生成或修改场景代码。

* 如果用户认为关联不够好，必须回到 Step 2 或 Step 3 调整，而不是直接实现。

* 如果存在任何 `Weak` 映射，不能请求实现确认；必须先修正到 `Strong` 或有明确用户认可的 `Medium`。

### 5. 更新 Design Principles

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

在现有原则中补充或改写：

* `Content-Scene Fit First`：内容结构和场景结构必须互相解释。

* `No Generic Anchors By Default`：除非用户明确要课堂海报或公告板，否则不要把核心概念默认塞到通用牌子上。

* `Path Encodes Logic`：玩家行走路线应编码概念学习顺序。

保留现有原则：

* Familiarity First

* One Object, One Concept

* Visual Distinctness

* Spatial Logic

* Progressive Disclosure

* Memorable Absurdity

### 6. 更新 Example Mapping

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

把示例表扩展一列 `Fit Rationale` 或 `Why This Object Fits`。

目的：

* 让示例本身体现“不是只列映射，而是解释适配性”。

* 给后续执行者一个可模仿的输出格式。

### 7. 更新 Verification Checklist

文件：`.trae/skills/book-to-2d-memory-space/SKILL.md`

在现有验证清单前增加 skill 流程验证：

* 是否先产出内容拆解表。

* 是否先产出场景映射表。

* 是否所有映射至少为 `Medium`，且核心概念为 `Strong`。

* 是否拿到用户确认后才进入实现。

* 是否避免了多个核心概念共用弱关联通用物件。

保留已有技术验证：

* `node --check memory-palace-engine.js`

* `node --check scripts/bundle-memory-palace.js`

* 项目测试和浏览器验证。

## Assumptions & Decisions

* 只修改 `.trae/skills/book-to-2d-memory-space/SKILL.md`，不修改游戏引擎、数据文件、HTML 或打包脚本。

* 不新增单独测试脚本；本次是 skill 文档流程约束修改，验证以文档结构检查为主。

* “二次确认”采用用户确认的强制闸门，而不是轻量提示或条件触发。

* 不要求每个映射都必须离奇或复杂；要求是高适配、可解释、能帮助记忆。

* 对课堂类场景仍允许黑板、公告栏、海报，但核心概念不能全部依赖这些通用锚点。通用锚点必须有强适配理由。

## Verification Steps

实施完成后执行以下只读验证：

1. 检查 skill 文档包含新增强制闸门：

```bash
rg -n "Step 3\\.5|Confirm Content-to-Scene Fit|Fit Level|Weak|Strong|Content-Scene Fit" .trae/skills/book-to-2d-memory-space/SKILL.md
```

1. 检查文档中明确禁止未确认即实现：

```bash
rg -n "未确认|不得进入 Step 4|must.*confirm|Do not.*implement|Weak" .trae/skills/book-to-2d-memory-space/SKILL.md
```

1. 快速阅读修改片段，确认没有破坏原有技术要求：

```bash
sed -n '1,140p' .trae/skills/book-to-2d-memory-space/SKILL.md
sed -n '260,340p' .trae/skills/book-to-2d-memory-space/SKILL.md
```

1. 如果需要更严格，可运行：

```bash
wc -w .trae/skills/book-to-2d-memory-space/SKILL.md
```

用于确认文档没有无谓膨胀。该 skill 本身已经较长，本次新增内容应集中在流程约束和验证，不展开无关示例。

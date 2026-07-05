# 映射示例与场景原型

## 场景原型

### 原型 A：咨询工作室（方法论 / 决策）

**参考**：`data/how-to-find-what-you-want.js`

| 空间区域 | 编码角色 | 示例物件 |
|----------|----------|----------|
| 入口地毯 | 迷茫起点 | `obj_confusion_map` |
| U 形桌左臂 | 价值观 | `obj_heart_compass` |
| U 形桌右臂 | 擅长 | `obj_glowing_tools` |
| U 形桌上臂 | 兴趣 | `obj_curiosity_cabinet` |
| U 形桌中心 | 三要素交汇 | `obj_three_circle_mixer` |
| 桌边/出口 | 筛选、验证 | `obj_career_filter`, `obj_action_board` |

动线：进门 → 开题 → 围桌收集 → 中心合成 → 筛选 → 行动验证 → 离开

### 原型 B：语法教室（规则 / 时态 / 对比）

**参考**：`data/present-perfect.js`

| 空间区域 | 编码角色 | 示例物件 |
|----------|----------|----------|
| 入口作业篮 | 练习起点 | `cn_sentence_basket` |
| 左墙 | 主语/第一组件 | `pp_have_has_gate` |
| 右墙 | 动词变形 | `pp_done_machine` |
| 前方黑板 | 核心公式/结果 | `pp_result_stamp` |
| 中央课桌 | 句式变化 | `pp_sentence_flips` |
| 左/右或前/后 | 对比组 | `pp_tense_compare` |

动线：入口（过去端）→ 左右组件 → 中央翻牌 → 前方公式 → 后方时间尺

**装饰**（非交互）：`cn_front_blackboard`, `cn_student_rows`, `cn_left_grammar_posters`（纯环境，不承载核心概念）

### 原型 C：叙事章节（小说 / 长篇节选）

**参考**：`data/santi-chapter1.js`

按情节阶段分区：大厅中央 = 核心事件；侧厅 = 支线；入口 = 铺垫。复用 `obj_bookstack`, `obj_vortex` 等叙事纹理。

---

## 正例：神经网络 × 童年家园

| 概念 | 场景物件 | 位置 | 契合等级 | 契合理由 |
|------|----------|------|----------|----------|
| 输入层 | 门铃摄像头 | 前门 | 强 | 前门 = 信息入口；摄像头捕捉传入信号 |
| 权重 | 彩色编码走廊地毯 | 走廊地板 | 强 | 不同颜色路径承载不同「权重」 |
| 隐藏层 | 发光咖啡桌核心 | 客厅中心 | 强 | 中心处理核心，转换输入后再输出 |
| 激活函数 | 阶梯灯开关 | 厨房楼梯 | 强 | 阶梯 + 开关 = 跨越阈值才开启 |
| 反向传播 | 环形纱线轨迹 | 后院路径 | 强 | 纱线物理向后循环 = 误差反向更新 |
| 损失函数 | 厨房秤 + 红灯计分器 | 厨房操作台 | 强 | 秤评估结果；红灯显示误差分数 |

## 正例：语法教室 × 现在完成时

| 概念 | 场景物件 | key | 契合等级 | 契合理由 |
|------|----------|-----|----------|----------|
| have/has | 主语闸门 | `pp_have_has_gate` | 强 | 闸门 = 主语先过关；左右分流 have/has |
| 过去分词 | done 加工台 | `pp_done_machine` | 强 | 机器把动词加工成 done 形态 |
| 核心公式 | 结果印章 | `pp_result_stamp` | 强 | 黑板上的印章 = 过去动作盖到现在 |
| 时态对比 | 岔路对比板 | `pp_tense_compare` | 强 | 绿/灰两路 = 现在完成时 vs 一般过去时 |

每个 key 有**独特视觉形态**，不是 memo_board 换 name。

## 反例：弱映射（不要实现）

| 概念 | 错误做法 | 问题 | 应改为 |
|------|----------|------|--------|
| 区块链 | 公告板贴「区块链」 | 形式与概念无关，纯标签 | 链式门闩、串联账本抽屉 |
| 关系代词 | 同一 `memo_board` key 贴不同 name | 锚点雷同，无法定桩 | 专属纹理或左右不同形态物件 |
| 梯度下降 | 海报写公式 | 静态标签，无空间逻辑 | 滚球沿斜坡滑向最低点 |
| 三个对比概念 | 三面相同镜子 | 视觉不可区分 | 三种动作物件 + 位置编码对比 |

### 旧场景 `relative-clauses.js` 的迁移说明

该场景已迁移为 `rc_*` 专属纹理（如 `rc_pronoun_rack`、`rc_eraser_tray`），并补齐回忆三字段。新场景不要回退到 `memo_board` / `mirror` 弱锚点。

---

## Gold Standard A：工作室概念片段

来源：`data/how-to-find-what-you-want.js`

```js
'three-circles': {
  title: '三色合成台：真正想做的事',
  location: 'U形咨询桌中心桌面 · 三色液体合成职业蓝图',
  explanation: '真正想做的事来自三者交汇...',
  quote: '核心公式：\n重要的事 × 擅长的事 × 喜欢的事 = 想做的事。',
  relation: '三色合成台嵌在 U形咨询桌中心，三臂的线索都指向这里。',
  memoryTransform: '三要素被转成三色液体，合成后变成职业蓝图。',
  recallPrompt: '看到三色合成台时，先复述核心公式，并说出缺少任一要素会发生什么偏差。',
  selfCheck: '自测：举一个「喜欢但不擅长」的例子，说明为什么它还不是最终方向。',
}
```

```js
{ key: 'obj_three_circle_mixer', x: 12, y: 10, id: 'three-circles', name: '三色合成蓝图', scale: 1.08, markerOffsetY: 40 }
```

## Gold Standard B：语法教室概念片段

来源：`data/present-perfect.js`

```js
'have-has': {
  title: 'have/has闸门：主语先过关',
  location: '左侧墙 · 时间走廊的主语闸门',
  explanation: '现在完成时中的 have/has 要看主语选择...',
  quote: '搭配表：\nI / you / we / they → have\nhe / she / it → has\n例1：I have seen the film.',
  relation: 'have/has闸门位于时间走廊左侧，是从过去走向现在的第一道检查。',
  memoryTransform: '主语被转成两道闸门：I/you/we/they 走 have 门，he/she/it 走 has 门。',
  recallPrompt: '看到闸门时，先说出 I 和 he 分别用 have 还是 has。',
  selfCheck: '自测：My sister ___ lost her key. 填 have 还是 has？',
}
```

```js
{ key: 'pp_have_has_gate', x: 4, y: 8, id: 'have-has', name: 'have/has闸门', scale: 0.9, markerOffsetY: 38 }
```

---

## 空间布局速查

| 空间区域 | 常编码的概念角色 |
|----------|------------------|
| 入口 | 感知、输入、先决条件、迷茫起点 |
| 中心 | 核心机制、公式、交汇点 |
| 左/右墙 | 对比、并列组件 |
| 书架/档案 | 记忆、规则库、案例 |
| 书桌/操作台 | 规划、应用、实验 |
| 出口 | 复习、验证、行动 |

## 转换策略示例

| 抽象概念 | 策略 | 图像 |
|----------|------|------|
| 「反向」 | 字面 + 动作 | 环形倒转 conveyor |
| 「阈值」 | 代替 | 阶梯 + 开关 |
| 「筛选」 | 动作 | 漏斗漏掉卡片 |
| 「1905」 | 数字编码 | 药瓶标签 19-05 |
| 「photosynthesis」 | 谐音 | 照片 + 合成机器 |

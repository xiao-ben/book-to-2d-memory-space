/**
 * Agent Loop · 机械循环工坊记忆宫殿数据
 *
 * 场景：机械循环工坊（26×20 tiles）
 * 动线：入口控制台方向盘 → 左侧ReAct三站传送带 → 中央六步循环转盘 → 右侧Plan-Execute计划台 → 后墙四大机制仪表盘 → 出口反模式警示灯墙
 * 空间隐喻：工坊=工程掌控，方向盘=代码握控制权，传送带=流水线循环，转盘=六步闭环，仪表盘=安全监控，警示墙=避坑指南
 */
const agentLoopWorkshop = {
  title: 'Agent Loop · 循环工坊记忆宫殿',
  cameraZoom: 1.1,

  tileAssets: [
    { key: 'home_floor_wood', path: 'assets/tiles/floor_wood.png' },
    { key: 'home_floor_tile', path: 'assets/tiles/floor_tile2.png' },
    { key: 'home_wall', path: 'assets/tiles/wall_mid_0.png' },
    { key: 'home_wall_top', path: 'assets/tiles/wall_top_0.png' },
    { key: 'home_wall_base', path: 'assets/tiles/wall_bot_0.png' },
    { key: 'home_desk_a', path: 'assets/tiles/desk_real.png' },
    { key: 'home_chair_a', path: 'assets/tiles/chair_real.png' },
    { key: 'home_computer_a', path: 'assets/tiles/computer_real.png' },
    { key: 'home_lamp_a', path: 'assets/tiles/lamp_real.png' },
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_bookshelf_a', path: 'assets/tiles/bookshelf_real.png' },
  ],

  // ==================== 概念数据 ====================
  conceptData: {
    'loop-essence': {
      title: '控制台方向盘：代码掌控 Loop',
      location: '工坊入口 · 中央控制台',
      explanation: 'Loop 的本质是一个由代码掌控的控制流，不是让模型自由循环。正确的分工是：模型负责在每一步判断"下一步该做什么"，工程代码负责"什么时候停、要不要重试、循环不能超过几轮、状态怎么更新"。把"何时停、是否继续"交给模型，等于把方向盘交给会走神的司机——这是无数 Agent 烧钱、失控的根源。',
      quote: '核心原则：\n1. 代码掌控控制流，模型只负责每步决策\n2. 循环、终止、状态更新由工程代码显式控制\n3. 12-Factor Agents："掌控你自己的控制流"',
      relation: '控制台方向盘位于工坊入口中央，是所有循环的起点。它提醒玩家：进入 Loop 之前，首先要确立"代码握方向盘"的工程原则。',
      memoryTransform: 'Loop 控制权被转成方向盘：工程师（代码）紧握方向，模型只是提供建议的副驾驶。',
      recallPrompt: '看到控制台方向盘时，先说出 Loop 的本质分工——谁决定"走哪一步"，谁决定"什么时候到站"。',
      selfCheck: '自测：如果把"是否继续循环"的决定权交给大模型，会出现什么问题？'
    },
    'react-loop': {
      title: 'ReAct 三站传送带：边想边做边看',
      location: '工坊左侧 · 三站流水线',
      explanation: 'ReAct（Reasoning + Acting）是最基础的 Loop 范式。节奏是：Think（思考）→ Act（行动）→ Observe（观察），然后循环。模型先想"我该干什么"，做一个动作（调工具），看返回结果，再基于结果想下一步。它边想边做边看，适合路径不确定、需要探索的任务。局限是：如果缺乏全局规划，可能中途走偏，绕很多无用的弯。',
      quote: 'ReAct 节奏：\nThink → Act → Observe →（循环）\n例：查询订单 → 看到结果 → 决定下一步退款',
      relation: 'ReAct 传送带位于工坊左侧，是 Loop 的经典入门范式。三站流水线对应 Think→Act→Observe，像工厂里一边思考一边加工一边质检。',
      memoryTransform: 'ReAct 被转成三站传送带：灯泡工位(Think)→扳手工位(Act)→眼睛工位(Observe)，边想边做边看。',
      recallPrompt: '看到三站传送带时，先复述 ReAct 的三个步骤，并说出它适合什么类型的任务。',
      selfCheck: '自测：ReAct 的主要局限是什么？'
    },
    'plan-execute': {
      title: 'Plan-Execute 计划台：先规划再执行',
      location: '工坊右侧 · 计划板与执行台',
      explanation: 'Plan-Execute Loop 的节奏是：Plan（规划）→ Execute（执行）→ Verify（校验）。模型先把整个任务拆成一个计划，再逐步执行，最后校验。相比 ReAct 的"走一步看一步"，它多了一个全局视角，适合步骤较明确、需要统筹规划的任务，能减少中途乱走。代价是：计划一旦在执行中被证明不对，调整起来比 ReAct 更笨重。',
      quote: 'Plan-Execute 节奏：\nPlan → Execute → Verify →（循环）\n例：先排好投标书章节顺序 → 逐项撰写 → 最后统一校验',
      relation: 'Plan-Execute 计划台位于工坊右侧，与左侧 ReAct 传送带形成对比。一边是边做边看，一边是先想后做。',
      memoryTransform: 'Plan-Execute 被转成计划台：先写计划板（Plan）→ 再用工具执行（Execute）→ 最后盖章验证（Verify）。',
      recallPrompt: '看到计划台时，先复述 Plan-Execute 的三个步骤，并说出它与 ReAct 的核心区别。',
      selfCheck: '自测：什么情况下 Plan-Execute 比 ReAct 更适合？'
    },
    'enterprise-loop': {
      title: '六步循环转盘：企业级完整闭环',
      location: '工坊中央 · 六格旋转转盘',
      explanation: '企业级 Loop 把 Prompt、Context、Harness 等所有层串成一个持续运转的系统，共六步：Retrieve（检索）→ Decide（决策）→ Execute（执行）→ Validate（校验）→ Update State（更新状态）→ Repeat（重复）。它把前几层 runtime 真正盘活成一台运转机器：Retrieve 对应 Context 工程，Decide 对应 LLM 判断，Execute 对应 Harness 调度工具，Validate 对应 Harness 校验器，Update State 是 Loop 独有的核心职责——把每一步结果写进状态供下一轮使用。',
      quote: '企业级六步：\nRetrieve → Decide → Execute → Validate → Update State → Repeat\n例：检索招标条款 → 判断废标风险 → 调用条款库比对 → 校验引用真实性 → 更新已审条款状态 → 进入下一条',
      relation: '六步循环转盘位于工坊中央，是整个场景的核心。左侧 ReAct 和右侧 Plan-Execute 都是它的简化或子集，四大机制仪表盘则为它提供安全保障。',
      memoryTransform: '企业级 Loop 被转成六格转盘：检索(红)→决策(橙)→执行(绿)→校验(蓝)→更新(紫)→重复(粉)，顺时针循环。',
      recallPrompt: '看到六步转盘时，按顺时针顺序说出企业级 Loop 的六个步骤。',
      selfCheck: '自测：六步中哪一步是 Loop 独有的核心职责，Context 和 Harness 都替代不了？'
    },
    'four-mechanisms': {
      title: '四大机制仪表盘：Loop 安全带',
      location: '工坊后墙 · 四块仪表控制台',
      explanation: '让 Loop 真正能上生产，有四个机制必须显式设计：① 终止条件（termination condition）——什么情况算做完了；② 循环预算（loop budget）——最大轮数、token 上限；③ 错误恢复（error recovery）——失败时自我修正，但设三振机制，连续失败就升级给人；④ 状态更新（state update）——把执行状态和业务状态统一管理，做到可暂停、可恢复。这四个机制不是锦上添花，而是 loop 能不能上生产的及格线。',
      quote: '四大机制：\n① 终止条件：所有硬性条款已核对且结论通过校验\n② 循环预算：最多 8 轮，超了交人\n③ 错误恢复：检索超时重试 2 次，不行升级\n④ 状态更新：实时写入"已审条款、待核疑点、当前报价草案"',
      relation: '四大机制仪表盘挂在后墙中央，像汽车仪表盘监控引擎状态。它支撑着中央六步转盘的可靠运转，没有它，Loop 会在深夜的真实流量里以意想不到的方式翻车。',
      memoryTransform: '四大机制被转成四块仪表：终止(红灯)、预算(黄灯)、恢复(绿灯)、状态(蓝灯)，实时监控 Loop 健康度。',
      recallPrompt: '看到四仪表时，说出 Loop 上生产的四个及格线机制。',
      selfCheck: '自测：为什么"带 error counter、会及时升级给人的小 loop"比"塞了复杂恢复逻辑的大 loop"更可靠？'
    },
    'anti-patterns': {
      title: '反模式警示灯墙：五种致命错误',
      location: '工坊出口 · 五盏红灯警示墙',
      explanation: 'Loop 最常见的五种反模式：① 无终止条件 → 死循环，模型在某判断上反复横跳；② 无预算 → 成本失控，开放式难题可能烧掉惊人 token；③ 状态丢失/不更新 → 重复劳动与遗忘，模型忘了自己做过什么；④ 把控制权交给模型 → 不可控，等于放弃方向盘；⑤ 一个大 loop 扛所有 → 脆弱，超过 20 步就拆。它们的共同点是：都源于"放任循环"而非"掌控控制流"。',
      quote: '五种反模式：\n① 无终止条件 → 死循环\n② 无预算 → 成本失控\n③ 状态丢失 → 重复劳动\n④ 控制权给模型 → 不可控\n⑤ 大 loop 扛所有 → 脆弱',
      relation: '反模式警示灯墙位于工坊出口，是离开前的最后一道提醒。看清这五种红灯，才能在实际工程中避开 Loop 的致命陷阱。',
      memoryTransform: '五种反模式被转成五盏红灯：死循环、成本失控、重复劳动、不可控、脆弱——出口前必须全部识别。',
      recallPrompt: '看到警示灯墙时，说出至少三种 Loop 反模式及其后果。',
      selfCheck: '自测：你的 Agent 有没有显式的终止条件和循环预算？如果没有，属于哪种反模式？'
    }
  },

  // ==================== 地图 ====================
  map: {
    width: 24,
    height: 18,

    zones: [
      { floor: 'floor_wood', x: [1, 22], y: [3, 16], wall: 'home_wall' },
      { floor: 'floor_tile', x: [2, 7], y: [14, 16], wall: 'home_wall' },
      { floor: 'floor_tile', x: [17, 22], y: [14, 16], wall: 'home_wall' },
    ],

    walls: [
      { type: 'border' },
      { rect: { x: [1, 22], y: [1, 2] }, key: 'home_wall' },
      { x: 1, y: [1, 16], key: 'home_wall' },
      { x: 22, y: [1, 16], key: 'home_wall' },
    ],

    doorways: []
  },

  // ==================== 角色精灵 ====================
  characters: [
    { key: 'player_sheet', path: 'assets/characters/player.png' },
  ],

  // ==================== 玩家 ====================
  player: {
    startX: 12,
    startY: 15,
    spriteKey: 'player_sheet'
  },

  // ==================== 概念物品 ====================
  objects: [
    { key: 'obj_loop_steering', x: 12, y: 13, id: 'loop-essence', name: '控制台方向盘', scale: 1, markerOffsetY: 40 },
    { key: 'obj_loop_react_belt', x: 5, y: 9, id: 'react-loop', name: 'ReAct三站传送带', scale: 1, markerOffsetY: 38 },
    { key: 'obj_loop_plan_desk', x: 19, y: 9, id: 'plan-execute', name: 'Plan-Execute计划台', scale: 1, markerOffsetY: 38 },
    { key: 'obj_loop_cycle_wheel', x: 12, y: 8, id: 'enterprise-loop', name: '六步循环转盘', scale: 1.1, markerOffsetY: 42 },
    { key: 'obj_loop_dashboard', x: 12, y: 4, id: 'four-mechanisms', name: '四大机制仪表盘', scale: 1, markerOffsetY: 38 },
    { key: 'obj_loop_warning_wall', x: 20, y: 14, id: 'anti-patterns', name: '反模式警示灯墙', scale: 1, markerOffsetY: 38 },
  ],

  // ==================== 装饰 ====================
  decorations: [
    // 后墙书架墙（仪表盘两侧大块填充）
    { key: 'living_bookshelf_wall', x: 6, y: 4, depth: 24 },
    { key: 'living_bookshelf_wall', x: 18, y: 4, depth: 24 },
    // 后墙工作台（仪表盘正两侧）
    { key: 'home_desk_a', x: 8, y: 4, depth: 50 },
    { key: 'home_desk_a', x: 16, y: 4, depth: 50 },
    { key: 'home_computer_a', x: 8, y: 4, depth: 55 },
    { key: 'home_computer_a', x: 16, y: 4, depth: 55 },
    // 后墙灯具
    { key: 'home_lamp_a', x: 7, y: 5, depth: 60 },
    { key: 'home_lamp_a', x: 17, y: 5, depth: 60 },
    // 左侧 ReAct 区：工具角
    { key: 'living_work_corner', x: 4, y: 9, depth: 48 },
    // 右侧 Plan-Execute 区：窗角
    { key: 'living_window_nook', x: 20, y: 9, depth: 42 },
    // 中央转盘周围：沙发组合（填充转盘下方空地）
    { key: 'living_sofa_set', x: 12, y: 11, depth: 70 },
    // 中央大地毯（沙发下方）
    { key: 'living_rug', x: 12, y: 11, depth: 0.6 },
    // 中央转盘两侧：茶几 + 椅子
    { key: 'home_chair_a', x: 9, y: 7, depth: 45 },
    { key: 'home_chair_a', x: 15, y: 7, depth: 45 },
    { key: 'home_chair_a', x: 9, y: 10, depth: 45 },
    { key: 'home_chair_a', x: 15, y: 10, depth: 45 },
    // 中央转盘和后墙之间：小桌 + 电脑
    { key: 'home_desk_a', x: 8, y: 6, depth: 50 },
    { key: 'home_desk_a', x: 16, y: 6, depth: 50 },
    { key: 'home_computer_a', x: 8, y: 6, depth: 55 },
    { key: 'home_computer_a', x: 16, y: 6, depth: 55 },
    // 侧墙书架
    { key: 'home_bookshelf_a', x: 3, y: 12, depth: 48 },
    { key: 'home_bookshelf_a', x: 21, y: 12, depth: 48 },
    // 入口区：玄关柜
    { key: 'living_entry_set', x: 5, y: 15, depth: 62 },
    // 入口两侧植物 + 灯具
    { key: 'home_plant_a', x: 3, y: 13, depth: 35 },
    { key: 'home_plant_a', x: 21, y: 13, depth: 35 },
    { key: 'home_lamp_a', x: 8, y: 13, depth: 60 },
    { key: 'home_lamp_a', x: 16, y: 13, depth: 60 },
    // 四角植物
    { key: 'home_plant_a', x: 3, y: 4, depth: 35 },
    { key: 'home_plant_a', x: 21, y: 4, depth: 35 },
    // 侧墙装饰椅
    { key: 'home_chair_a', x: 3, y: 7, depth: 45 },
    { key: 'home_chair_a', x: 21, y: 7, depth: 45 },
    // 茶几（沙发和入口方向盘之间）
    { key: 'coffee_table', x: 12, y: 14, depth: 50 },
    // 转盘上方过渡：落地灯 + 边桌填充
    { key: 'home_lamp_a', x: 9, y: 5, depth: 60 },
    { key: 'home_lamp_a', x: 15, y: 5, depth: 60 },
    { key: 'home_plant_a', x: 10, y: 6, depth: 35 },
    { key: 'home_plant_a', x: 14, y: 6, depth: 35 },
    // 沙发两侧边桌
    { key: 'coffee_table', x: 8, y: 11, depth: 50 },
    { key: 'coffee_table', x: 16, y: 11, depth: 50 },
    // 右侧窗边区补充：书架填充
    { key: 'home_bookshelf_a', x: 21, y: 6, depth: 48 },
    { key: 'home_plant_a', x: 19, y: 11, depth: 35 },
    // 左侧 ReAct 区补充
    { key: 'home_plant_a', x: 5, y: 11, depth: 35 },
  ],

  // ==================== NPC ====================
  npcs: []
};

/**
 * Agent 搭建 · 记忆宫殿数据
 *
 * 场景：标准客厅（30×23 tiles）
 * 区域：玄关、沙发区、电视区、餐桌区、书桌区、窗台
 * 将 Agent 核心概念映射到客厅物品
 */
const agentLivingRoom = {
  title: 'Agent 搭建 · CuteRPG记忆宫殿',

  // 来自本地室内像素素材切片，接近 generative_agents / CuteRPG 的精致室内风格。
  tileAssets: [
    { key: 'home_floor_wood', path: 'assets/tiles/floor_wood.png' },
    { key: 'home_floor_tile', path: 'assets/tiles/floor_tile2.png' },
    { key: 'home_wall', path: 'assets/tiles/wall_mid_0.png' },
    { key: 'home_wall_top', path: 'assets/tiles/wall_top_0.png' },
    { key: 'home_wall_base', path: 'assets/tiles/wall_bot_0.png' },
    { key: 'home_bookshelf_a', path: 'assets/tiles/bookshelf_real.png' },
    { key: 'home_bookshelf_b', path: 'assets/tiles/bookshelf_real2.png' },
    { key: 'home_bookshelf_c', path: 'assets/tiles/bookshelf_real3.png' },
    { key: 'home_desk_a', path: 'assets/tiles/desk_real.png' },
    { key: 'home_desk_b', path: 'assets/tiles/desk_real2.png' },
    { key: 'home_chair_a', path: 'assets/tiles/chair_real.png' },
    { key: 'home_chair_b', path: 'assets/tiles/chair_real2.png' },
    { key: 'home_computer_a', path: 'assets/tiles/computer_real.png' },
    { key: 'home_computer_b', path: 'assets/tiles/computer_real2.png' },
    { key: 'home_lamp_a', path: 'assets/tiles/lamp_real.png' },
    { key: 'home_lamp_b', path: 'assets/tiles/lamp_real2.png' },
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_plant_b', path: 'assets/tiles/plant_real2.png' },
    { key: 'home_carpet_a', path: 'assets/tiles/carpet_0.png' },
    { key: 'home_carpet_b', path: 'assets/tiles/carpet_1.png' },
    { key: 'home_carpet_c', path: 'assets/tiles/carpet_2.png' },
    { key: 'home_carpet_d', path: 'assets/tiles/carpet_3.png' },
    { key: 'home_carpet_e', path: 'assets/tiles/carpet_4.png' },
    { key: 'home_carpet_f', path: 'assets/tiles/carpet_5.png' },
  ],

  // ==================== 概念数据 ====================
  conceptData: {
    'llm-brain': {
      title: 'LLM 大脑',
      location: '客厅中央 · 发光茶几',
      explanation: '大语言模型（LLM）是 Agent 的核心推理引擎，相当于 Agent 的"大脑"。它负责理解用户意图、生成回复、进行逻辑推理。常见的 LLM 包括 GPT-4、Claude、DeepSeek 等。LLM 通过预训练获得了广泛的世界知识，但本身不具备实时信息获取能力，需要配合其他组件使用。',
      quote: '"LLM 是 Agent 的认知核心，它决定了 Agent 的理解能力、推理深度和创造力上限。"',
      relation: '位于客厅中央的茶几上，像一家人围坐时共同注视的中心物件。它不再是裸露的技术图标，而是被生活化为一个微微发光的客厅核心：周围的书架、电视柜、计划板和玄关感知装置都把信息送回这里。'
    },
    'tool-use': {
      title: '工具调用',
      location: '电视墙 · 遥控器与工具盒',
      explanation: '工具调用（Tool Use / Function Calling）让 Agent 能够与外部世界交互。Agent 可以调用搜索引擎、代码执行器、数据库查询、API 接口等工具，从而突破 LLM 自身的知识边界。工具调用的关键在于：定义清晰的工具描述（schema）、解析 LLM 输出的调用参数、执行后把结果返回给 LLM。',
      quote: '"工具调用让 Agent 从"只会说话"变成"能做事"。它是 Agent 连接数字世界与现实世界的桥梁。"',
      relation: '位于电视墙和电视柜区域，工具被隐喻成遥控器、主机和收纳盒。客厅里你通过遥控器调动电视、音响和游戏机；Agent 通过工具调用调动搜索、代码执行和外部 API。'
    },
    'memory-system': {
      title: '记忆系统',
      location: '书架墙 · 文件盒与藏书',
      explanation: '记忆系统是 Agent 存储和检索信息的能力。分为短期记忆（当前对话上下文）、长期记忆（跨会话持久化存储）和工作记忆（当前任务状态）。常见实现方式包括向量数据库（RAG）、摘要压缩、滑动窗口等。好的记忆系统让 Agent 能够"记住"用户偏好和历史交互，提供个性化体验。',
      quote: '"没有记忆的 Agent 就像每次见面都要重新自我介绍的朋友。记忆让 Agent 真正理解"你"是谁。"',
      relation: '位于客厅上方的书架墙，记忆被生活化为书、文件盒和收纳格。书架不是技术数据库图标，而是一个可被反复取用的家庭知识储藏区，暗示长期记忆需要被整理、检索和更新。'
    },
    'task-planning': {
      title: '任务规划',
      location: '右侧工作角 · 墙上计划板',
      explanation: '任务规划（Planning）是 Agent 将复杂目标分解为可执行步骤的能力。常见策略包括：ReAct（推理-行动循环）、Plan-and-Solve（先规划再执行）、Tree of Thoughts（思维树搜索）。规划模块决定 Agent 先做什么、后做什么、遇到问题如何调整。它是 Agent 从"单步回答"走向"多步自主执行"的关键。',
      quote: '"规划让 Agent 不只是回答问题，而是能完成一个完整的目标——从"帮我查天气"到"帮我规划一次旅行"。"',
      relation: '位于右侧贴墙的小工作角，规划被隐喻成墙上的便签板和日程卡。它靠近客厅核心但不占据主要动线，像家庭中处理事务的工作台：先把目标拆成步骤，再把执行结果带回茶几核心讨论。'
    },
    'self-reflection': {
      title: '自我反思',
      location: '窗边 · 镜子与静思椅',
      explanation: '自我反思（Reflection / Self-Critique）让 Agent 能够审视自己的输出质量，发现错误并自我修正。典型实现包括：让 Agent 生成初步回答后，再以"审查者"角色重新评估；或者使用 Reflexion 框架，通过多次迭代改进输出。反思机制大幅提升了 Agent 输出的准确性和可靠性。',
      quote: '"反思是 Agent 的"元认知"能力——它让 Agent 不仅能思考，还能思考自己的思考是否正确。"',
      relation: '位于窗边静思角，反思被隐喻成镜子和单人椅。窗户提供外部光线，镜子让 Agent 看见自己的输出：这是一处从行动中抽离出来、检查错误并修正策略的安静角落。'
    },
    'multi-agent': {
      title: '多智能体协作',
      location: '沙发围合区 · 三个座位',
      explanation: '多智能体系统（Multi-Agent）让多个专业 Agent 协同工作，各自扮演不同角色。例如：一个 Agent 负责研究、一个负责写作、一个负责审核。框架如 AutoGen、CrewAI 提供了多 Agent 编排能力。关键挑战包括：任务分配、通信协议、冲突解决和结果合并。',
      quote: '"一个 Agent 是独奏，多个 Agent 是交响乐。多智能体系统让复杂任务被分解给最擅长的人（Agent）来完成。"',
      relation: '位于沙发围合区，三只抱枕和三个座位代表不同 Agent 的角色分工。它们围绕同一张茶几交流，像家庭会议一样把研究、执行和审核结果合并到一个共享目标中。'
    },
    'perception': {
      title: '环境感知',
      location: '玄关 · 门铃摄像头',
      explanation: '环境感知（Perception）是 Agent 获取外部信息的能力。包括：读取用户输入、解析文件内容、理解图像/音频、感知系统状态变化。多模态 Agent 可以同时处理文本、图像、语音等多种输入。感知是 Agent 工作流的起点——没有准确的感知，后续的推理和行动都无从谈起。',
      quote: '"感知是 Agent 的"眼睛和耳朵"。它决定了 Agent 能看到什么、听到什么，是一切智能行为的起点。"',
      relation: '位于玄关入口，感知被隐喻成门铃摄像头、鞋柜和门垫。所有外部信息都先从入口进入，Agent 也必须先读懂用户输入、文件、图片和环境状态，后续推理才有可靠依据。'
    }
  },

  // ==================== 地图 ====================
  map: {
    width: 30,
    height: 23,

    // 开敞式标准客厅：木地板为主，玄关和窗边用地砖，中央靠家具与地毯组织空间。
    zones: [
      { floor: 'floor_wood', x: [1, 28], y: [3, 20], wall: 'home_wall' },
      { floor: 'floor_tile', x: [2, 8], y: [16, 21], wall: 'home_wall' },
      { floor: 'floor_wood', x: [22, 27], y: [3, 8], wall: 'home_wall' },
    ],

    walls: [
      { type: 'border' },
      { rect: { x: [1, 28], y: [1, 2] }, key: 'home_wall' },
      { x: 1, y: [1, 21], key: 'home_wall' },
      { x: 28, y: [1, 21], key: 'home_wall' },
    ],

    doorways: [
    ]
  },

  // ==================== 角色精灵 ====================
  characters: [
    { key: 'player_sheet', path: 'assets/characters/player.png' },
    { key: 'npc_maria',    path: 'assets/characters/Maria_Lopez.png' },
    { key: 'npc_klaus',    path: 'assets/characters/Klaus_Mueller.png' },
    { key: 'npc_abigail',  path: 'assets/characters/Abigail_Chen.png' },
  ],

  // ==================== 玩家 ====================
  player: {
    startX: 6,
    startY: 19,
    spriteKey: 'player_sheet'
  },

  // ==================== 概念物品 ====================
  objects: [
    { key: 'obj_llm_brain',    x: 15, y: 12, id: 'llm-brain',      name: '发光茶几核心', scale: 0.58, markerOffsetY: 36 },
    { key: 'game_console',     x: 15, y: 6,  id: 'tool-use',        name: '遥控器与工具盒', scale: 1, markerOffsetY: 34 },
    { key: 'home_bookshelf_b', x: 7,  y: 3,  id: 'memory-system',   name: '记忆书架', markerOffsetY: 34 },
    { key: 'memo_board',       x: 24, y: 13, id: 'task-planning',   name: '墙上计划板', markerOffsetY: 34 },
    { key: 'mirror',           x: 24, y: 5,  id: 'self-reflection', name: '窗边镜子', markerOffsetY: 36 },
    { key: 'cushion',          x: 14, y: 12, id: 'multi-agent',     name: '三色协作抱枕', markerOffsetY: 32 },
    { key: 'obj_perception',   x: 6,  y: 18, id: 'perception',      name: '门铃摄像头', scale: 0.55, markerOffsetY: 36 },
  ],

  // ==================== 装饰 ====================
  decorations: [
    // 复合贴图：减少碎片拼接感，提升 CuteRPG 室内完整度。
    { key: 'living_bookshelf_wall', x: 6, y: 4, depth: 24 },
    { key: 'living_work_corner', x: 24, y: 13, depth: 48 },
    { key: 'living_window_nook', x: 25, y: 5, depth: 42 },
    { key: 'living_tv_wall', x: 15, y: 6, depth: 64 },
    { key: 'living_rug', x: 15, y: 13, depth: 0.8 },
    { key: 'living_sofa_set', x: 14, y: 14, depth: 70 },
    { key: 'living_entry_set', x: 6, y: 19, depth: 62 },

    // 小件点缀，保留生活密度但不再主导画面。
    { key: 'home_plant_a', x: 3, y: 7 },
    { key: 'home_plant_b', x: 27, y: 18 },
    { key: 'side_table', x: 10, y: 15 },
    { key: 'books', x: 21, y: 14 },
    { key: 'home_lamp_b', x: 22, y: 12 },
  ],

  // ==================== NPC ====================
  npcs: [
    { spriteKey: 'npc_maria',   x: 13, y: 14, frame: 1, flipX: true,  name: 'Maria Lopez' },
    { spriteKey: 'npc_klaus',   x: 17, y: 14, frame: 1, flipX: false, name: 'Klaus Mueller' },
    { spriteKey: 'npc_abigail', x: 24, y: 12, frame: 1, flipX: true,  name: 'Abigail Chen' },
  ]
};

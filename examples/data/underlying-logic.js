/**
 * 底层逻辑 · 商业思维咨询厅（2D 像素场景）
 *
 * 场景：30×22 tiles 咨询厅，中央 U 形咨询桌 + 后墙白板，两侧书架墙、地毯分区
 * 动线：入口① -> 左墙②③④ -> 后墙⑩ -> 右上⑪⑫，另一支从入口向右经中央⑤⑥⑦到右侧⑧⑨
 * 空间隐喻：整间咨询厅按预览图布局，12 个核心概念是沿墙的交互工位，U 形桌居中不承载概念
 */
const underlyingLogicStudio = {
  title: '底层逻辑 · 商业思维咨询厅',
  cameraZoom: 0.92,
  completionMessage: '你已经走完整座咨询厅，点亮全部 12 个底层逻辑。<br>合上书，闭上眼，试着在脑海里再走一遍这条动线。',

  tileAssets: [
    { key: 'img_wall_beige', path: 'assets/tiles/wall_beige.png' },
    { key: 'floor_wood3', path: 'assets/tiles/floor_wood3.png' },
    { key: 'floor_tile2', path: 'assets/tiles/floor_tile2.png' },
    { key: 'carpet_0', path: 'assets/tiles/carpet_0.png' },
    { key: 'carpet_1', path: 'assets/tiles/carpet_1.png' },
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_plant_b', path: 'assets/tiles/plant_real2.png' },
    { key: 'home_lamp_a', path: 'assets/tiles/lamp_real.png' },
    { key: 'home_lamp_b', path: 'assets/tiles/lamp_real2.png' },
    { key: 'home_chair_a', path: 'assets/tiles/chair_real.png' },
    { key: 'home_chair_b', path: 'assets/tiles/chair_real2.png' },
    { key: 'img_ul_fish_big', path: 'assets/objects/ul_fish_big.png' },
    { key: 'img_ul_three_scales_wide', path: 'assets/objects/ul_three_scales_wide.png' },
    { key: 'img_ul_wisdom_stairs_tall', path: 'assets/objects/ul_wisdom_stairs_tall.png' },
    { key: 'img_ul_funnel_big', path: 'assets/objects/ul_funnel_big.png' },
    { key: 'img_ul_snowball_big', path: 'assets/objects/ul_snowball_big.png' },
    { key: 'img_ul_dice_big', path: 'assets/objects/ul_dice_big.png' },
    { key: 'img_ul_gears_big', path: 'assets/objects/ul_gears_big.png' },
    { key: 'img_ul_value_big', path: 'assets/objects/ul_value_big.png' },
    { key: 'img_ul_rings_big', path: 'assets/objects/ul_rings_big.png' },
    { key: 'img_ul_three_laws_wide', path: 'assets/objects/ul_three_laws_wide.png' },
    { key: 'img_ul_fountain_big', path: 'assets/objects/ul_fountain_big.png' },
    { key: 'img_ul_vault_big', path: 'assets/objects/ul_vault_big.png' },
  ],

  conceptData: {
    'formula-fish': {
      title: '渔网公式台：方法论 = 底层逻辑 + 环境变量',
      location: '① 入口 · 渔网公式台',
      explanation: '刘润在全书开篇强调：只教「干货方法论」是授人以鱼，环境一变就失效；教底层逻辑才是授人以渔。核心公式是：方法论 = 底层逻辑 + 环境变量。底层逻辑是不变的规律，环境变量是时势、行业、技术的变化。掌握不变，才能推演出万变中的有效方法。',
      quote: '核心公式：\n方法论 = 底层逻辑 + 环境变量\n要点1：底层逻辑是万变中的不变。\n要点2：环境变量变了，方法论要重新推导。\n要点3：授人以渔 > 授人以鱼。',
      relation: '① 位于入口，是整条路线的起点。进门先看见渔网与公式，再沿左墙进入「是非对错」区域。',
      memoryTransform: '底层逻辑被转成「渔网」——网是渔的方法（不变），鱼是具体干货（随环境变）。',
      recallPrompt: '站在 ① 渔网公式台时，先说出「方法论 = 底层逻辑 + 环境变量」，并解释为什么只学干货不够。',
      selfCheck: '自测：某行业政策突变后，应该换底层逻辑还是调整环境变量再推导方法论？'
    },
    'three-scales': {
      title: '三秤对错观：法学 / 经济学 / 商人',
      location: '② 左区 · 三秤对错观（红毯）',
      explanation: '第一章「是非对错的底层逻辑」提出：同一件事，不同角色有不同对错标准。法学对错看是否违法；经济学对错看是否提高效率、增加总财富；商人对错看是否达成交易、创造利润。争论时先问「我们在用哪把秤」，否则只是各说各话。',
      quote: '三把秤：\n1. 法学对错：是否违法、是否伤害他人。\n2. 经济学对错：是否提高效率、增加社会总福利。\n3. 商人/商业对错：是否达成交易、创造利润。',
      relation: '② 在左下地毯上，紧挨入口。承接「看清底牌」的第一问：先对齐评判标准，再判断。',
      memoryTransform: '三种对错观被转成三把金色秤——法学、经济学、商人，各问不同问题。',
      recallPrompt: '站在 ② 三秤前，先说出法学、经济学、商人三种对错观各问什么问题。',
      selfCheck: '自测：「提高票价减少拥挤」在经济学和商人视角下可能得出什么不同结论？'
    },
    'wisdom-layers': {
      title: '三层智慧梯：博弈 · 定力 · 选择',
      location: '③ 左墙 · 三层智慧梯',
      explanation: '刘润把人生智慧分为三层：第一层是选择（做对的事），第二层是定力（长期坚守），第三层是博弈（在互动中争取最优）。很多人卡在只会博弈、缺少定力和选择。楼梯从下到上：先会选、再守得住、最后在博弈中不丢底线。',
      quote: '三层智慧：\n1. 选择：做对的事（方向）。\n2. 定力：长期坚守（耐心）。\n3. 博弈：互动中争取最优（策略）。',
      relation: '③ 在三秤上方左墙，沿红色路线向上到达，表示分清对错后升级人生智慧。',
      memoryTransform: '三层智慧被转成三级台阶——博弈、定力、选择，从下到上编码层次。',
      recallPrompt: '站在 ③ 智慧梯前，按从下到上顺序说出三层智慧。',
      selfCheck: '自测：一个人频繁换赛道但技巧很强，可能缺哪一层智慧？'
    },
    'fact-filter': {
      title: '四层信息漏斗：事实 / 观点 / 立场 / 信仰',
      location: '④ 左上 · 四层信息漏斗',
      explanation: '第二章「思考问题的底层逻辑」区分四层信息：事实是客观存在、可验证；观点是看待事实的角度；立场是被利益位置决定的观点；信仰是不接受挑战的终极信念。讨论前先问「这是哪一层」，避免把立场当事实、把观点当真理。',
      quote: '四层信息：\n1. 事实：可验证的客观存在。\n2. 观点：对事实的看法。\n3. 立场：被利益位置决定的观点。\n4. 信仰：不可被挑战的信念。',
      relation: '④ 在左上角，是「思考问题」区的第一个工位，玩家从智慧梯继续向上走到达。',
      memoryTransform: '四层信息被转成越往下越窄的蓝色漏斗——事实→观点→立场→信仰。',
      recallPrompt: '站在 ④ 漏斗前，按从上到下的顺序说出四层信息。',
      selfCheck: '自测：「这个产品最好」属于事实、观点、立场还是信仰？为什么？'
    },
    'compound-interest': {
      title: '复利滚雪球：时间的朋友',
      location: '⑤ 中央 · 复利滚雪球',
      explanation: '复利思维是全书反复出现的底层逻辑：做正确的事，让时间发挥复利效应。雪球在斜坡上越滚越大，象征本金与收益再投入。短期看技巧，长期看复利；与复利为友，需要耐心和正确的方向。',
      quote: '复利要点：\n1. 正确方向 + 时间 = 指数增长。\n2. 中断复利比低收益率伤害更大。\n3. 知识、能力、信用都可以复利。',
      relation: '⑤ 在 U 形桌左前方，与 ⑥ 概率骰子、⑦ 齿轮并列，构成入口向右的「思考/进化」工具带。',
      memoryTransform: '复利被转成斜坡上越滚越大的雪球，体积即累积结果。',
      recallPrompt: '站在 ⑤ 滚雪球前，先说出复利思维的核心，并举一个可以复利的非金钱例子。',
      selfCheck: '自测：为什么频繁打断学习路径会损害复利？'
    },
    'probability-think': {
      title: '概率骰子盘：在不确定中决策',
      location: '⑥ 中央 · 概率骰子盘',
      explanation: '概率思维要求用「可能性」而非「确定性」看世界：大多数结果服从概率分布，单次失败不代表策略错误。刘润用它解释创业、投资、招聘——关键是提高胜率、控制下行风险，并在足够多轮次后让大数定律生效。',
      quote: '概率要点：\n1. 世界不是非黑即白，而是概率分布。\n2. 单次结果噪声大，要看长期频率。\n3. 好决策 = 胜率 × 赔率合理。',
      relation: '⑥ 在 U 形桌正前方，与 ⑤ 滚雪球形成「长期积累 vs 不确定性」对比。',
      memoryTransform: '概率被转成两颗骰子 + 概率分布饼图。',
      recallPrompt: '站在 ⑥ 骰子盘前，说出概率思维与「非黑即白思维」的核心区别。',
      selfCheck: '自测：一次面试失败能否否定「这套筛选方法」？用概率思维怎么回答？'
    },
    'ability-formula': {
      title: '能力×效率×杠杆仪：人生商业模式',
      location: '⑦ 中右 · 能力效率杠杆仪',
      explanation: '第三章「个体进化的底层逻辑」给出人生商业模式公式：人生商业模式 = 能力 × 效率 × 杠杆。能力是做什么、做多好；效率是用更少时间做更多；杠杆是放大产出（人力、资本、媒体、代码等）。三者相乘，任一为零则整体为零。',
      quote: '人生商业模式：\n能力 × 效率 × 杠杆 = 个人产出\n杠杆例：人力/资本/媒体/代码放大器。',
      relation: '⑦ 在 U 形桌右前方三个啮合齿轮处，是「个体进化」区核心，承接思考工具带。',
      memoryTransform: '公式被转成黄/绿/蓝三个联动齿轮——能力、效率、杠杆相乘。',
      recallPrompt: '站在 ⑦ 齿轮前，完整说出人生商业模式公式，并各举一个杠杆的例子。',
      selfCheck: '自测：能力很强但不用杠杆的人，和杠杆高但能力弱的人，谁更可能突破？为什么？'
    },
    'value-exchange': {
      title: '价值交换天平：人脉的本质',
      location: '⑧ 右下 · 价值交换天平（蓝毯）',
      explanation: '刘润指出：人脉的本质不是「认识多少人」，而是「价值交换」。你能提供什么价值、是否平等交换、是否持续积累信用，决定了人脉质量。单方面索取的关系不可持续；先给予、建立信任，才有长期网络效应。',
      quote: '人脉要点：\n1. 人脉 = 价值交换，不是名片数量。\n2. 先给予，后索取。\n3. 信用是人脉的底层货币。',
      relation: '⑧ 在右下地毯，天平两端是「我能提供 ↔ 对方需要」，连接进化区与沟通区。',
      memoryTransform: '人脉被转成「我能提供 ↔ 对方需要」的天平，倾斜表示不平等交换不可持续。',
      recallPrompt: '站在 ⑧ 天平前，说出人脉的本质，并反驳「人脉就是多认识人」。',
      selfCheck: '自测：为什么只索取的关系会在三次互动后迅速枯竭？'
    },
    'what-why-how': {
      title: 'What/Why/How 三环门：知行合一',
      location: '⑨ 右墙 · What/Why/How 三环门',
      explanation: '第四章「理解他人的底层逻辑」强调：真正理解一件事需要 What（是什么）、Why（为什么）、How（怎么做）三层。只知道 How 不知道 Why，容易机械执行；只知道 What 缺少动力。沟通时按对方缺失的层补全，才能知行合一。',
      quote: '沟通三层：\n1. What：是什么（事实与定义）。\n2. Why：为什么（动机与逻辑）。\n3. How：怎么做（方法与步骤）。',
      relation: '⑨ 在右墙三个连环门处，是「理解他人」区入口，位于价值天平上方。',
      memoryTransform: '沟通三层被转成 What/Why/How 三个彩色环，环环相扣。',
      recallPrompt: '站在 ⑨ 三环门前，按 What → Why → How 顺序说出各自回答什么问题。',
      selfCheck: '自测：员工只会执行不懂原因，缺的是 Why 还是 How？怎么补？'
    },
    'three-laws': {
      title: '三大法则柱：自然 / 族群 / 普遍',
      location: '⑩ 后墙 · 三大法则柱',
      explanation: '第五章「社会协作的底层逻辑」提出世界三大法则：自然法则（弱肉强食、适者生存，适用于个体生存）；族群法则（组内互助、组间竞争，适用于组织内部）；普遍法则（跨群体交换与信任，适用于商业与社会协作）。不同场景要切换法则。',
      quote: '三大法则：\n1. 自然法则：个体生存竞争。\n2. 族群法则：组内互助、组间竞争。\n3. 普遍法则：跨群体信任与交换。',
      relation: '⑩ 在后墙白板下方三根大理石柱，是「社会协作」区起点，玩家沿左墙走到顶后转向此处。',
      memoryTransform: '三大法则被转成自然/族群/普遍三根高柱，高度不同表示适用范围。',
      recallPrompt: '站在 ⑩ 三柱前，说出三大法则各适用于什么场景，并各举一个例子。',
      selfCheck: '自测：公司内部用族群法则，对客户应切换到哪条法则？'
    },
    'profit-monopoly': {
      title: '无竞争利润泉：利润来自没有竞争',
      location: '⑪ 右上 · 无竞争利润泉',
      explanation: '刘润引用德鲁克：利润来自没有竞争。真正可持续的利润，往往来自差异化、护城河、稀缺性——让你在某一刻没有直接竞争对手。价格战是利润杀手；创造独特价值、占据心智空白，才是利润之泉。',
      quote: '利润要点：\n1. 利润来自没有竞争。\n2. 同质化 → 价格战 → 利润消失。\n3. 品牌/专利/网络效应都是「无竞争之泉」。',
      relation: '⑪ 在后墙右侧喷泉，三柱右边，把社会协作法则落到可持续利润这一商业结果。',
      memoryTransform: '利润被转成无对手的喷泉水源——无竞争 = 持续利润。',
      recallPrompt: '站在 ⑪ 利润泉前，说出「利润来自什么」，并解释为什么价格战损害利润。',
      selfCheck: '自测：两个完全同质的产品为何很难都有高利润？'
    },
    'credit-vault': {
      title: '信用金库：一个人最大的资产',
      location: '⑫ 出口 · 信用金库',
      explanation: '全书收尾强调：信用是一个人最大的资产。短期可以靠技巧，长期必须靠信用积累。信用包括专业能力、守承诺、公平交换、长期主义。信用可以复利，失信则一次性摧毁多年积累。出口前在金库停步，提醒底牌最终落在信用上。',
      quote: '信用要点：\n1. 信用 = 长期最大的个人资产。\n2. 信用可复利。\n3. 失信成本高，往往不可逆。',
      relation: '⑫ 在右上角金库门，是整条路线终点与出口，完成逻辑→思考→进化→理解→协作→信用的闭环。',
      memoryTransform: '信用被转成出口前的金色金库门——底牌最终落在信用上。',
      recallPrompt: '站在 ⑫ 金库前，说出为什么信用是「最大的资产」，并举一个信用复利的例子。',
      selfCheck: '自测：一次严重失信后，为什么技巧难以弥补？'
    }
  },

  map: {
    width: 30,
    height: 22,
    zones: [
      { floor: 'floor_wood3', x: [1, 28], y: [1, 20], wall: 'img_wall_beige' },
      { floor: 'carpet_0', x: [2, 9], y: [2, 19], wall: 'img_wall_beige' },
      { floor: 'floor_tile2', x: [10, 20], y: [2, 10], wall: 'img_wall_beige' },
      { floor: 'carpet_1', x: [21, 28], y: [2, 19], wall: 'img_wall_beige' },
    ],
    walls: [
      { type: 'border' },
      { rect: { x: [1, 28], y: [1, 2] }, key: 'img_wall_beige' },
      { x: 1, y: [1, 20], key: 'img_wall_beige' },
      { x: 28, y: [1, 20], key: 'img_wall_beige' },
    ],
    doorways: [{ x: 15, y: 21 }]
  },

  characters: [
    { key: 'player_sheet', path: 'assets/characters/player.png' },
  ],

  player: {
    startX: 15,
    startY: 20,
    spriteKey: 'player_sheet'
  },

  objects: [
    { key: 'img_ul_fish_big', x: 15, y: 16, id: 'formula-fish', name: '① 渔网公式台', scale: 0.12, markerOffsetY: 54, _idle: 'bob' },
    { key: 'img_ul_three_scales_wide', x: 6, y: 17, id: 'three-scales', name: '② 三秤对错观', scale: 0.12, markerOffsetY: 56, _idle: 'wiggle' },
    { key: 'img_ul_wisdom_stairs_tall', x: 4, y: 11, id: 'wisdom-layers', name: '③ 三层智慧梯', scale: 0.12, markerOffsetY: 66 },
    { key: 'img_ul_funnel_big', x: 6, y: 5, id: 'fact-filter', name: '④ 四层信息漏斗', scale: 0.12, markerOffsetY: 64, _idle: 'bob' },
    { key: 'img_ul_snowball_big', x: 12, y: 5, id: 'compound-interest', name: '⑤ 复利滚雪球', scale: 0.12, markerOffsetY: 50, _idle: 'bob' },
    { key: 'img_ul_dice_big', x: 15, y: 4, id: 'probability-think', name: '⑥ 概率骰子盘', scale: 0.12, markerOffsetY: 50, _idle: 'wiggle' },
    { key: 'img_ul_gears_big', x: 18, y: 5, id: 'ability-formula', name: '⑦ 能力效率杠杆仪', scale: 0.12, markerOffsetY: 56, _idle: 'wiggle' },
    { key: 'img_ul_value_big', x: 24, y: 5, id: 'value-exchange', name: '⑧ 价值交换天平', scale: 0.12, markerOffsetY: 58, _idle: 'wiggle' },
    { key: 'img_ul_rings_big', x: 26, y: 11, id: 'what-why-how', name: '⑨ What/Why/How 三环门', scale: 0.12, markerOffsetY: 50, _idle: 'bob' },
    { key: 'img_ul_three_laws_wide', x: 24, y: 17, id: 'three-laws', name: '⑩ 三大法则柱', scale: 0.12, markerOffsetY: 66 },
    { key: 'img_ul_fountain_big', x: 18, y: 16, id: 'profit-monopoly', name: '⑪ 无竞争利润泉', scale: 0.12, markerOffsetY: 64, _idle: 'bob' },
    { key: 'img_ul_vault_big', x: 15, y: 10, id: 'credit-vault', name: '⑫ 信用金库', scale: 0.12, markerOffsetY: 54, _idle: 'bob' },
  ],

  decorations: [
    { key: 'career_whiteboard_wall', x: 15, y: 2, depth: 4 },
    // 铺满整面墙的书架
    { key: 'living_bookshelf_wall', x: 2, y: 2, depth: 4 },
    { key: 'living_bookshelf_wall', x: 6, y: 2, depth: 4 },
    { key: 'living_bookshelf_wall', x: 24, y: 2, depth: 4, flipX: true },
    { key: 'living_bookshelf_wall', x: 28, y: 2, depth: 4, flipX: true },
    // 植物
    { key: 'home_plant_a', x: 2, y: 3 },
    { key: 'home_plant_b', x: 28, y: 3 },
    { key: 'home_plant_a', x: 2, y: 20 },
    { key: 'home_plant_b', x: 28, y: 20 },
    { key: 'home_plant_a', x: 10, y: 3 },
    { key: 'home_plant_b', x: 20, y: 3 },
    // 灯具
    { key: 'home_lamp_a', x: 8, y: 3 },
    { key: 'home_lamp_b', x: 22, y: 3 },
    { key: 'home_lamp_a', x: 2, y: 11 },
    { key: 'home_lamp_b', x: 28, y: 11 },
  ],

  npcs: []
};

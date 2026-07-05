/**
 * 如何找到想做的事 · 职业探索工作室
 *
 * 场景：紧凑型 U 形职业咨询工作室（24×18 tiles）
 * 动线：入口坐下 -> 三钥匙开题 -> U 形桌三臂收集三要素 -> 中央合成 -> 右侧筛选和行动验证
 * 空间隐喻：找想做的事像一次真实职业咨询，所有线索围绕同一张咨询桌被整理、合成、验证。
 */
const howToFindWhatYouWantStudio = {
  title: '如何找到想做的事 · 职业探索工作室',
  cameraZoom: 1.08,

  tileAssets: [
    { key: 'home_floor_wood', path: 'assets/tiles/floor_wood.png' },
    { key: 'home_floor_tile', path: 'assets/tiles/floor_tile2.png' },
    { key: 'home_wall', path: 'assets/tiles/wall_mid_0.png' },
    { key: 'home_wall_top', path: 'assets/tiles/wall_top_0.png' },
    { key: 'home_wall_base', path: 'assets/tiles/wall_bot_0.png' },
    { key: 'home_bookshelf_a', path: 'assets/tiles/bookshelf_real.png' },
    { key: 'home_bookshelf_b', path: 'assets/tiles/bookshelf_real2.png' },
    { key: 'home_desk_a', path: 'assets/tiles/desk_real.png' },
    { key: 'home_desk_b', path: 'assets/tiles/desk_real2.png' },
    { key: 'home_chair_a', path: 'assets/tiles/chair_real.png' },
    { key: 'home_chair_b', path: 'assets/tiles/chair_real2.png' },
    { key: 'home_computer_a', path: 'assets/tiles/computer_real.png' },
    { key: 'home_lamp_a', path: 'assets/tiles/lamp_real.png' },
    { key: 'home_lamp_b', path: 'assets/tiles/lamp_real2.png' },
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_plant_b', path: 'assets/tiles/plant_real2.png' },
    { key: 'home_carpet_a', path: 'assets/tiles/carpet_0.png' },
    { key: 'home_carpet_b', path: 'assets/tiles/carpet_1.png' },
    { key: 'home_carpet_c', path: 'assets/tiles/carpet_2.png' },
  ],

  conceptData: {
    'confusion-start': {
      title: '雾气入口：迷茫不是缺答案',
      location: 'U形咨询桌下方入口 · 入门地毯上的打结路线图',
      explanation: '很多人找不到想做的事，并不是因为世界上没有适合自己的方向，而是因为把价值观、擅长方式、兴趣领域混在一起想。入口的雾气提醒你：先不要急着选职业名，先把自己拆开整理。',
      quote: '要点1：迷茫通常不是缺少一个标准答案。\n要点2：先整理自己，再比较职业选项。\n要点3：乱试错会消耗精力，系统拆解能缩小范围。',
      relation: '这是整条路线的起点。玩家从入门地毯进入，先看见打结地图，再走到 U形咨询桌的开题位置，表示从混乱进入一次真实咨询。',
      memoryTransform: '迷茫被转成入口雾气，错误路线被转成打结地图。你只要记住“雾里不要乱跑，先解地图”，就能回忆出本书的起点问题。',
      recallPrompt: '先不要打开解析：看到入口雾气和打结地图时，试着说出为什么“找不到想做的事”不等于“没有答案”。',
      selfCheck: '自测：如果一个人只说“我不知道适合什么工作”，你会先让他直接查职业榜单，还是先拆分自我理解？为什么？'
    },
    'self-understanding': {
      title: '三钥匙门架：自我理解方法',
      location: 'U形咨询桌前沿 · 三把钥匙插在开题桌面',
      explanation: '这本书的通用框架可以压缩为三类问题：重要的事、擅长的事、喜欢的事。三把钥匙不是三个答案，而是三个入口；只有都打开，后面的职业蓝图才有可靠依据。它提醒玩家先做自我理解，再去看行业、岗位和机会。',
      quote: '三把钥匙：\n1. 重要的事：我重视什么？\n2. 擅长的事：我自然做得好的方式是什么？\n3. 喜欢的事：我想持续了解的领域是什么？',
      relation: '三钥匙放在 U形咨询桌前沿，像咨询开始时摆出的三张问题卡。它把雾气中的问题分成三条清晰路线，是整张桌子的操作说明。',
      memoryTransform: '自我理解被转成三把钥匙。钥匙的形状提醒玩家：每个问题都负责打开一种信息，不能用一把钥匙开所有门。',
      recallPrompt: '看到三钥匙门架时，先说出三把钥匙分别对应哪三个问题，再打开解析核对。',
      selfCheck: '自测：请用一句话区分“自我理解方法”和“职业推荐测试”。'
    },
    'important-values': {
      title: '心脏指南针：重要的事',
      location: 'U形咨询桌左臂桌面 · 红色心脏指南针',
      explanation: '重要的事指价值观，是你希望人生和工作朝向的方向。它不是“我想做哪个职业”，而是“我希望用工作实现什么样的状态或贡献”。没有价值观，职业选择容易被收入、名气和别人期待带偏。',
      quote: '回忆线索：\n重要的事 = 价值观 = 选择方向。\n问题示例：什么事情让我觉得有意义？我不想违背什么原则？我希望帮助谁或创造什么？',
      relation: '心脏指南针固定在 U形咨询桌左臂，左臂负责“方向判断”。它和右臂的发光工具、上沿的好奇标本共同围住中央合成区。',
      memoryTransform: '价值观被转成“心脏指南针”：心脏代表内在重视，指南针代表方向。这个组合比写一张价值观清单更容易回忆。',
      recallPrompt: '看到心脏指南针时，先回答：重要的事解决的是职业选择中的哪个问题？',
      selfCheck: '自测：列出一个“重要的事”的例子，并说明它如何影响职业筛选。'
    },
    'strength-patterns': {
      title: '发光工具台：擅长的事',
      location: 'U形咨询桌右臂桌面 · 一拿就亮的工具组',
      explanation: '擅长的事不是某张证书或单项技能，而是你自然做得顺手的行为模式。例如整理、倾听、分析、表达、连接资源。技能可以后天学，擅长方式更像你使用技能时的默认姿势，也更容易迁移到不同工作场景中。',
      quote: '回忆线索：\n擅长的事 = 自然做得好的行为模式。\n不要只问“我会什么技能”，还要问“我用什么方式做事最顺手”。',
      relation: '发光工具台固定在 U形咨询桌右臂，和左臂的心脏指南针相对。左臂问方向，右臂问做法，两侧都把线索推向中心。',
      memoryTransform: '擅长被转成“一拿就发光的工具”。发光表示低耗能、自然顺手；工具表示它能迁移到不同职业中使用。',
      recallPrompt: '看到工具台时，先区分“技能”和“擅长的事”：它们为什么不是同一个东西？',
      selfCheck: '自测：请把“会做 PPT”改写成一个更底层的擅长行为模式。'
    },
    'interest-fields': {
      title: '好奇标本柜：喜欢的事',
      location: 'U形咨询桌上沿左侧 · 靠档案柜的好奇标本盒',
      explanation: '喜欢的事是你愿意持续了解、研究和靠近的领域。它不一定直接等于职业名，例如喜欢心理学、教育、游戏、商业模式，都还需要和价值观、擅长方式结合，才会变成具体方向。兴趣提供主题，但不能单独替你完成职业选择。',
      quote: '回忆线索：\n喜欢的事 = 想持续了解的领域。\n它回答“我对什么主题有好奇心”，不直接回答“我该做哪份工作”。',
      relation: '好奇标本盒贴着 U形咨询桌上沿和档案柜，像咨询师拿出的兴趣资料盒。它把兴趣领域推入中央合成台，但不会单独决定职业。',
      memoryTransform: '喜欢被转成“放大镜照亮标本”。放大镜代表持续好奇，标本柜代表可长期研究的主题。',
      recallPrompt: '看到标本柜时，先说出“喜欢的事”和“具体职业”有什么区别。',
      selfCheck: '自测：把一个兴趣领域拆成三个可能职业方向，并说明为什么还需要另外两把钥匙。'
    },
    'three-circles': {
      title: '三色合成台：真正想做的事',
      location: 'U形咨询桌中心桌面 · 三色液体合成职业蓝图',
      explanation: '真正想做的事来自三者交汇：重要的事给方向，擅长的事给做法，喜欢的事给主题。只看兴趣可能变成空想，只看擅长可能缺少意义，只看价值观可能不知道怎么落地。中心合成台要求三者同时出现。',
      quote: '核心公式：\n重要的事 × 擅长的事 × 喜欢的事 = 想做的事。\n三者缺一不可，交汇后才进入职业筛选。',
      relation: '三色合成台嵌在 U形咨询桌中心，三臂的线索都指向这里。玩家围桌移动时会自然记住：交汇才是核心。',
      memoryTransform: '三要素被转成三色液体，合成后变成职业蓝图。颜色混合的动作让“交汇”成为可见过程。',
      recallPrompt: '看到三色合成台时，先复述核心公式，并说出缺少任一要素会发生什么偏差。',
      selfCheck: '自测：举一个“喜欢但不擅长”或“擅长但不重要”的例子，说明为什么它还不是最终方向。'
    },
    'work-purpose': {
      title: '方向旗与合同章：工作目的',
      location: 'U形咨询桌上沿中央 · 白板墙下的盖章台',
      explanation: '工作目的把价值观落成选择标准。它帮助你从“什么都可以试试”变成“我用什么标准判断这份工作值得投入”。这个标准会影响行业、岗位、环境和合作对象的选择，也能帮助你拒绝看似诱人但不匹配的机会。',
      quote: '回忆线索：\n工作目的 = 价值观的职业化表达。\n它不是漂亮口号，而是筛选职业时真正使用的判断标准。',
      relation: '方向旗与合同章放在白板墙下，紧挨中央蓝图。白板墙像咨询记录板，表示蓝图需要被工作目的盖章确认。',
      memoryTransform: '工作目的被转成“合同章和方向旗”。盖章代表确认标准，方向旗代表把价值观插到职业路线中。',
      recallPrompt: '看到盖章台时，先说出工作目的和价值观之间的关系。',
      selfCheck: '自测：把“我重视帮助他人成长”改写成一个可用于筛选工作的工作目的。'
    },
    'career-filter': {
      title: '候选卡漏斗机：职业方向筛选',
      location: 'U形咨询桌上沿右侧 · 白板墙旁的候选卡筛选机',
      explanation: '有了三要素之后，不是立刻锁死唯一职业，而是生成候选方向，再用价值观、擅长方式、喜欢领域逐层筛选。筛选的结果应该是少数值得验证的方向，而不是一个永远正确的答案。漏斗机强调先缩小范围，再行动测试。',
      quote: '筛选顺序：\n1. 候选方向是否符合重要的事？\n2. 是否能使用擅长的事？\n3. 是否属于喜欢的领域？\n4. 是否值得小步验证？',
      relation: '漏斗机放在 U形咨询桌上沿右侧，承接中央蓝图和盖章台。玩家走到这里时，像把候选职业卡放进桌面筛选器。',
      memoryTransform: '职业筛选被转成“候选卡漏斗”。卡片经过漏斗留下少数选项，直观表达缩小范围。',
      recallPrompt: '看到漏斗机时，先说出筛选职业方向时要用哪三类自我理解信息。',
      selfCheck: '自测：如果一个方向收入高但违背重要的事，它应该通过漏斗吗？说明理由。'
    },
    'wrong-choice-traps': {
      title: '红色警示坑：错误选择陷阱',
      location: 'U形咨询桌左下角脚边 · 热门、收入、期待三张红色陷阱卡',
      explanation: '找想做的事时，常见偏差是追热门、只看收入、迎合他人期待。这些因素不是完全不能考虑，但不能替代自我理解。警示坑放在侧路，提醒你偏离主线时要停下，先回到三把钥匙重新判断。',
      quote: '三个陷阱：\n1. 热门：大家说好，不等于适合我。\n2. 收入：钱重要，但不能单独决定方向。\n3. 期待：别人的期待不能替代自己的标准。',
      relation: '警示陷阱被放在 U形咨询桌左下角脚边，离入口很近，表示一进来就容易被热门、收入、期待带偏；但它仍贴着咨询桌，方便立刻拉回主线。',
      memoryTransform: '错误选择被转成三个红色坑。坑不是墙，表示你可能主动跳进去；红色警示让它在空间记忆中更突出。',
      recallPrompt: '看到三个警示坑时，先说出三个常见错误选择标准。',
      selfCheck: '自测：请判断“因为父母觉得稳定所以选择某职业”属于哪个陷阱，为什么？'
    },
    'action-validation': {
      title: '小步实验看板：行动与验证',
      location: 'U形咨询桌右下角桌面 · 靠出口的小步实验看板',
      explanation: '找到想做的事不是停在脑内分析。筛出的方向需要用小行动验证，例如访谈、短项目、体验课、作品练习。验证不是立刻辞职或重大押注，而是用低成本方式获得真实反馈，并根据反馈修正下一步。',
      quote: '验证方式：\n1. 访谈正在做这件事的人。\n2. 做一个小作品或短项目。\n3. 参加体验或观察真实工作。\n4. 根据反馈修正方向。',
      relation: '行动看板固定在 U形咨询桌右下角，靠近出口。玩家最后从这里离开咨询桌，表示自我理解要回到现实行动中接受验证。',
      memoryTransform: '行动验证被转成“实验看板”。每张卡都是一个小测试，提醒玩家用行动产生反馈，而不是继续空想。',
      recallPrompt: '看到行动看板时，先说出为什么找到方向后还需要小步验证。',
      selfCheck: '自测：为一个候选方向设计一个一周内可以完成的小步验证任务。'
    }
  },

  map: {
    width: 24,
    height: 18,
    zones: [
      { floor: 'floor_wood', x: [1, 22], y: [3, 16], wall: 'home_wall' },
      { floor: 'floor_tile', x: [8, 16], y: [13, 16], wall: 'home_wall' },
      { floor: 'floor_tile', x: [6, 18], y: [5, 12], wall: 'home_wall' },
    ],
    walls: [
      { type: 'border' },
      { rect: { x: [1, 22], y: [1, 2] }, key: 'home_wall' },
      { x: 1, y: [1, 16], key: 'home_wall' },
      { x: 22, y: [1, 16], key: 'home_wall' },
    ],
    doorways: []
  },

  characters: [
    { key: 'player_sheet', path: 'assets/characters/player.png' },
    { key: 'npc_maria', path: 'assets/characters/Maria_Lopez.png' },
    { key: 'npc_klaus', path: 'assets/characters/Klaus_Mueller.png' },
    { key: 'npc_abigail', path: 'assets/characters/Abigail_Chen.png' },
  ],

  player: {
    startX: 12,
    startY: 16,
    spriteKey: 'player_sheet'
  },

  objects: [
    { key: 'obj_confusion_map', x: 12, y: 15, id: 'confusion-start', name: '雾气入口地图', scale: 0.98, markerOffsetY: 38 },
    { key: 'obj_three_keys', x: 12, y: 13, id: 'self-understanding', name: '三钥匙开题卡', scale: 0.98, markerOffsetY: 38 },
    { key: 'obj_warning_traps', x: 8, y: 13, id: 'wrong-choice-traps', name: '红色陷阱卡', scale: 0.96, markerOffsetY: 36 },
    { key: 'obj_heart_compass', x: 8, y: 10, id: 'important-values', name: '心脏指南针', scale: 1, markerOffsetY: 38 },
    { key: 'obj_curiosity_cabinet', x: 10, y: 7, id: 'interest-fields', name: '好奇标本盒', scale: 0.98, markerOffsetY: 38 },
    { key: 'obj_work_purpose_stamp', x: 12, y: 7, id: 'work-purpose', name: '方向旗盖章台', scale: 0.98, markerOffsetY: 38 },
    { key: 'obj_career_filter', x: 15, y: 7, id: 'career-filter', name: '候选卡漏斗机', scale: 0.98, markerOffsetY: 38 },
    { key: 'obj_glowing_tools', x: 16, y: 10, id: 'strength-patterns', name: '发光工具组', scale: 1, markerOffsetY: 38 },
    { key: 'obj_three_circle_mixer', x: 12, y: 10, id: 'three-circles', name: '三色合成蓝图', scale: 1.08, markerOffsetY: 40 },
    { key: 'obj_action_board', x: 16, y: 13, id: 'action-validation', name: '小步实验看板', scale: 0.98, markerOffsetY: 38 },
  ],

  decorations: [
    { key: 'career_entry_rug', x: 12, y: 15, depth: 0.7 },
    { key: 'career_u_table', x: 12, y: 10, depth: 7 },
    { key: 'career_whiteboard_wall', x: 12, y: 4, depth: 4 },
    { key: 'career_file_wall', x: 6, y: 7, depth: 4 },
    { key: 'home_chair_a', x: 12, y: 14, depth: 58 },
    { key: 'home_chair_b', x: 10, y: 14, depth: 58 },
    { key: 'home_chair_b', x: 14, y: 14, depth: 58 },
    { key: 'home_lamp_a', x: 7, y: 11 },
    { key: 'home_lamp_b', x: 17, y: 11 },
    { key: 'home_plant_a', x: 3, y: 5 },
    { key: 'home_plant_b', x: 20, y: 15 },
    { key: 'books', x: 6, y: 12 },
    { key: 'side_table', x: 18, y: 14 },
  ],

  npcs: [
    { spriteKey: 'npc_maria', x: 9, y: 12, frame: 1, flipX: false, name: '价值观记录员' },
    { spriteKey: 'npc_klaus', x: 15, y: 12, frame: 1, flipX: true, name: '行动教练' },
    { spriteKey: 'npc_abigail', x: 17, y: 8, frame: 1, flipX: true, name: '方向筛选员' },
  ]
};

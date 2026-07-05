/**
 * 定语从句 · 语法教室记忆宫殿数据
 *
 * 场景：中国英语教室（28×20 tiles）
 * 动线：入口作业篮 -> 前方主句讲台 -> 中央先行词课桌 -> 左关系代词架/右关系副词牌 -> 后排限定/非限定对比 -> 黑板 that/which 题 -> 板擦省略区 -> 介词轨道
 * 空间隐喻：讲台是主句骨架，中央课桌是被修饰的先行词，左右墙分别是代词区和副词区，后排对比必要限定与补充说明。
 */
const relativeClausesClassroom = {
  title: '定语从句 · 语法教室记忆宫殿',
  cameraZoom: 1.13,

  tileAssets: [
    { key: 'home_floor_wood', path: 'assets/tiles/floor_wood.png' },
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
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_plant_b', path: 'assets/tiles/plant_real2.png' },
    { key: 'home_carpet_a', path: 'assets/tiles/carpet_0.png' },
    { key: 'home_carpet_b', path: 'assets/tiles/carpet_1.png' },
    { key: 'home_carpet_c', path: 'assets/tiles/carpet_2.png' },
  ],

  conceptData: {
    'main-clause': {
      title: '主句：完整句子的讲台',
      location: '教室前方 · 老师讲台',
      explanation: '主句是整个句子的骨架，定语从句只是附着在某个名词后面的说明部分。判断定语从句时，先找到主句在说什么，再看哪个名词后面接了一段补充说明。主句本身通常能够独立表达一个基本意思。',
      quote: '例1：The boy is my brother. 这是主句骨架。\n例2：The boy who is wearing a blue coat is my brother. 后半段说明是哪一个男孩。\n例3：The book is interesting. 这是主句骨架；后面可以接 that I bought yesterday 来说明 the book。',
      relation: '讲台放在教室最前方，代表句子的主线。所有规则都从这里展开：先有主句，再把需要解释的名词送到中央课桌。',
      memoryTransform: '主句被转成前方讲台上的完整句子骨架：先站稳主线，再挂从句。',
      recallPrompt: '看到主句讲台时，先说出 The boy is my brother. 哪部分是主句骨架。',
      selfCheck: '自测：The boy who is wearing a blue coat is my brother. 主句部分是什么？'
    },
    antecedent: {
      title: '先行词：被说明的课桌名牌',
      location: '教室中央 · 发光课桌',
      explanation: '先行词是定语从句要修饰的名词或代词。它通常站在关系词前面，被后面的从句进一步说明。先行词可以是人、物、地点、时间、原因，也可能是一整句话。找准先行词，是选择关系词的第一步。',
      quote: '例1：The book that I bought yesterday is interesting. 先行词是 the book。\n例2：The girl who sits near the window is my friend. 先行词是 the girl。\n例3：This is the school where I studied English. 先行词是 the school。',
      relation: '中央课桌是整间教室的焦点，所有关系词都像从这张课桌发出去的通行证。玩家先记住“找先行词”，再去左右两侧选择关系词。',
      memoryTransform: '先行词被转成中央发光课桌的名牌：被修饰的名词先发光，关系词再从它出发。',
      recallPrompt: '看到先行词课桌时，先说出 The book that I bought 里的先行词。',
      selfCheck: '自测：The girl who sits near the window 的先行词是什么？'
    },
    'relative-pronouns': {
      title: '关系代词：人和物的学生证',
      location: '左侧墙 · who/whom/whose/which/that 海报',
      explanation: '关系代词在从句中充当主语、宾语或定语，常用于指代人或物。who 指人并常作主语；whom 指人并常作宾语；whose 表所属；which 指物；that 可指人也可指物。选择时要同时看先行词类别和它在从句中的成分。',
      quote: '例1：The girl who sits near the window is my friend. who 指人，并在从句中作主语。\n例2：The man that helped me is my uncle. that 可以指人。\n例3：The book which is on the desk is mine. which 指物，并在从句中作主语。',
      relation: '左侧墙像学生证展示栏，专门处理“人/物身份”。从中央先行词课桌往左走，就进入关系代词区。',
      memoryTransform: 'who/which/that 被转成左侧学生证架：不同颜色卡片代表不同代词身份。',
      recallPrompt: '看到代词架时，先说出 who 和 which 分别常指什么。',
      selfCheck: '自测：The man ___ helped me 填 who、which 还是 where？'
    },
    'relative-adverbs': {
      title: '关系副词：地点、时间、原因的门牌',
      location: '右侧墙 · where/when/why 门牌',
      explanation: '关系副词在从句中作状语，常见有 where、when、why。where 对应地点，when 对应时间，why 对应原因。它们可以理解为“介词 + which”的压缩形式，例如 where 常相当于 in/at which，when 常相当于 on/in which。',
      quote: '例1：This is the school where I studied English. where 指地点。\n例2：I still remember the day when we first met. when 指时间。\n例3：This is the reason why he was late. why 指原因。',
      relation: '右侧墙像三块门牌：地点门、时间钟、原因档案。它和左侧关系代词区相对，帮助记住“代词管成分，副词管状语”。',
      memoryTransform: 'where/when/why 被转成右侧三块门牌：地点、时间、原因各一块。',
      recallPrompt: '看到副词门牌时，先说出 where 和 when 各表什么。',
      selfCheck: '自测：I remember the day ___ we first met. 填 when 还是 which？'
    },
    'restrictive-clause': {
      title: '限制性定语从句：必须贴上的标签',
      location: '后排左侧 · 红色必需标签',
      explanation: '限制性定语从句用于限定先行词范围，是句子核心信息的一部分，通常不用逗号隔开。去掉它，句子意思会变宽或不清楚。它像给物品贴上不可缺少的标签，告诉你到底是哪一个人或哪一个物。',
      quote: '例1：Students who finish the homework can leave early. 从句限定是哪部分学生。\n例2：The book that has a red cover is mine. 从句限定是哪本书。\n例3：People who work hard often succeed. 从句限定是哪类人。',
      relation: '红色标签贴在后排课桌上，表示“这段说明不能随便拿掉”。它靠近中央课桌，强调它紧紧限定先行词。',
      memoryTransform: '限制性从句被转成红色必需标签：拿掉标签，就不知道说的是哪一个。',
      recallPrompt: '看到红色标签时，先说出限制性从句能不能随便去掉。',
      selfCheck: '自测：Students who finish the homework 若去掉从句，范围会怎样？'
    },
    'nonrestrictive-clause': {
      title: '非限制性定语从句：逗号里的补充说明',
      location: '后排右侧 · 逗号展示牌',
      explanation: '非限制性定语从句用于补充说明，通常用逗号隔开。去掉它，主句核心意思仍然完整。它不能用 that 引导，常用 who、which、whose、where、when 等。记忆重点是：有逗号，补充信息，不用 that。',
      quote: '例1：My brother, who lives in Beijing, is a teacher. 逗号中是补充说明。\n例2：Tom, who is our monitor, is very helpful. who is our monitor 补充说明 Tom。\n例3：This book, which I bought yesterday, is useful. which I bought yesterday 补充说明这本书。',
      relation: '逗号展示牌放在后排右侧，与红色必需标签形成对比：一个是必要限定，一个是额外说明。',
      memoryTransform: '非限制性从句被转成逗号展示牌：有逗号=补充信息，去掉主句仍完整。',
      recallPrompt: '看到逗号牌时，先说出非限制性从句为什么常用逗号。',
      selfCheck: '自测：My brother, who lives in Beijing, is a teacher. 去掉从句后主句还完整吗？'
    },
    'that-which': {
      title: 'that 与 which：黑板上的选择题',
      location: '前方黑板 · that/which 规则题',
      explanation: 'that 和 which 都可以指物，但使用范围不同。限制性从句中两者有时都可用；非限制性从句中不用 that，只用 which。先行词被 all、everything、nothing、the only、the very、最高级或序数词修饰时，常优先用 that。',
      quote: '例1：This is the best movie that I have ever seen. 最高级 best 后常用 that。\n例2：Everything that he said is true. 不定代词 everything 后常用 that。\n例3：This is the only book that I need. the only 后常用 that。',
      relation: '黑板是规则最集中的地方，that/which 像一道选择题贴在最显眼的位置，提醒玩家在写句子前先检查逗号和先行词修饰语。',
      memoryTransform: 'that/which 被转成黑板上的双选测验：绿色 that、灰色 which，先看有没有逗号。',
      recallPrompt: '看到 that/which 题时，先说出非限制性从句能不能用 that。',
      selfCheck: '自测：This is the best movie ___ I have ever seen. 填 that 还是 which？'
    },
    omission: {
      title: '关系词省略：被擦掉的粉笔字',
      location: '黑板右下 · 板擦和粉笔灰',
      explanation: '当关系代词在限制性定语从句中作宾语时，常常可以省略。比如 The book that I bought 中 that 作 bought 的宾语，可以说 The book I bought。但如果关系词作主语，通常不能省略。',
      quote: '例1：The movie I watched last night was great. 省略的是作宾语的 that/which。\n例2：The book you gave me is useful. 省略的是作宾语的 that/which。\n例3：The man we met yesterday is kind. 省略的是作宾语的 who/that。',
      relation: '板擦代表“能擦掉的关系词”。它贴在黑板旁边，提醒只有宾语位置的关系代词更容易被擦掉，主语位置不能随便擦。',
      memoryTransform: '省略被转成板擦和粉笔灰：宾语位置的 that/which/who 可以擦掉，主语位置不能。',
      recallPrompt: '看到板擦区时，先说出 The book I bought 省略了什么。',
      selfCheck: '自测：The man helped me 和 The man who helped me 哪句省略了关系词？'
    },
    'preposition-fronting': {
      title: '介词提前：正式语体的粉笔轨道',
      location: '前排右侧 · 介词轨道',
      explanation: '有些定语从句中，介词可以放在关系词前，形成更正式的表达，如 the house in which he lives。口语中常把介词放在从句末尾，如 the house which he lives in。介词提前时通常不用 that。',
      quote: '例1：The person to whom I spoke was kind. 介词 to 提前，表达更正式。\n例2：This is the room in which we had a meeting. in which 比 which we had a meeting in 更正式。\n例3：The topic about which we talked was interesting. about which 是介词提前。',
      relation: '前排右侧的轨道把介词从句尾推到关系词前面，像把粉笔沿着轨道送到黑板开头，帮助记住正式语体的顺序。',
      memoryTransform: '介词提前被转成粉笔轨道：介词沿轨道滑到关系词前面，更正式。',
      recallPrompt: '看到介词轨道时，先说出 the house which he lives in 更正式怎么说。',
      selfCheck: '自测：the person ___ I spoke 更正式能否写成 the person to whom I spoke？'
    },
    'sentence-combining': {
      title: '合并句子：两张纸合成一句话',
      location: '入口旁 · 例句作业篮',
      explanation: '学习定语从句时，最有效的训练是把两个简单句合并。先找重复名词，把其中一个变成关系词，再把从句放到先行词后面。这个过程能同时训练先行词识别、关系词选择和从句位置。',
      quote: '例1：I know the boy. The boy won the prize. 合并为：I know the boy who won the prize.\n例2：This is the book. I bought the book yesterday. 合并为：This is the book that I bought yesterday.\n例3：The girl is my friend. The girl is reading. 合并为：The girl who is reading is my friend.',
      relation: '作业篮放在入口旁，表示玩家一进教室就拿到两张简单句纸条，然后沿着动线完成“找先行词 -> 选关系词 -> 合并”的过程。',
      memoryTransform: '合并练习被转成入口两张纸条：先找重复名词，再选关系词合成一句。',
      recallPrompt: '看到作业篮时，先说出合并 I know the boy. The boy won the prize. 的第一步。',
      selfCheck: '自测：把 This is the book. I bought the book yesterday. 合并成一句。'
    }
  },

  map: {
    width: 28,
    height: 20,
    zones: [
      { floor: 'cn_classroom_floor', x: [1, 26], y: [3, 18], wall: 'cn_classroom_wall' },
    ],
    walls: [
      { type: 'border' },
      { rect: { x: [1, 26], y: [1, 2] }, key: 'cn_classroom_wall' },
      { x: 1, y: [1, 18], key: 'cn_classroom_wall' },
      { x: 26, y: [1, 18], key: 'cn_classroom_wall' },
    ],
    doorways: []
  },

  characters: [
    { key: 'player_sheet', path: 'assets/characters/player.png' },
    { key: 'npc_maria', path: 'assets/characters/Maria_Lopez.png' },
    { key: 'npc_klaus', path: 'assets/characters/Klaus_Mueller.png' },
  ],

  player: {
    startX: 14,
    startY: 18,
    spriteKey: 'player_sheet'
  },

  objects: [
    { key: 'rc_main_clause_podium', x: 14, y: 3, id: 'main-clause', name: '主句讲台', scale: 0.9, markerOffsetY: 38 },
    { key: 'cn_antecedent_desk', x: 14, y: 10, id: 'antecedent', name: '先行词课桌', scale: 0.86, markerOffsetY: 36 },
    { key: 'rc_pronoun_rack', x: 4, y: 8, id: 'relative-pronouns', name: '关系代词架', scale: 0.9, markerOffsetY: 38 },
    { key: 'rc_adverb_signs', x: 23, y: 8, id: 'relative-adverbs', name: '关系副词门牌', scale: 0.9, markerOffsetY: 38 },
    { key: 'cn_clause_label', x: 9, y: 14, id: 'restrictive-clause', name: '必需限定标签', scale: 0.82, markerOffsetY: 34 },
    { key: 'cn_comma_card', x: 19, y: 14, id: 'nonrestrictive-clause', name: '逗号补充卡', scale: 0.82, markerOffsetY: 34 },
    { key: 'rc_that_which_quiz', x: 12, y: 4, id: 'that-which', name: 'that/which 黑板题', scale: 0.82, markerOffsetY: 38 },
    { key: 'rc_eraser_tray', x: 16, y: 4, id: 'omission', name: '板擦省略区', scale: 0.86, markerOffsetY: 36 },
    { key: 'cn_prep_track', x: 21, y: 10, id: 'preposition-fronting', name: '介词提前轨道', scale: 0.82, markerOffsetY: 36 },
    { key: 'cn_sentence_basket', x: 5, y: 17, id: 'sentence-combining', name: '例句作业篮', scale: 0.86, markerOffsetY: 36 },
  ],

  decorations: [
    { key: 'cn_front_blackboard', x: 14, y: 3, depth: 20 },
    { key: 'cn_podium', x: 14, y: 5, depth: 58 },
    { key: 'cn_student_rows', x: 14, y: 12, depth: 42 },
    { key: 'cn_left_grammar_posters', x: 3, y: 9, depth: 35 },
    { key: 'cn_right_grammar_posters', x: 24, y: 9, depth: 35 },
    { key: 'cn_back_notice_board', x: 14, y: 17, depth: 32 },
    { key: 'cn_homework_corner', x: 5, y: 17, depth: 50 },
    { key: 'home_plant_a', x: 24, y: 17 },
    { key: 'home_bookshelf_a', x: 3, y: 16, depth: 34 },
  ],

  npcs: [
    { spriteKey: 'npc_maria', x: 14, y: 6, frame: 1, flipX: false, name: '语法老师' },
    { spriteKey: 'npc_klaus', x: 16, y: 13, frame: 1, flipX: true, name: '练习同桌' },
  ]
};

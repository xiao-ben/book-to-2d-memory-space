/**
 * 现在进行时 · 语法教室记忆宫殿数据
 *
 * 场景：中国英语教室（28×20 tiles）
 * 动线：入口练习篮 -> 前方讲台公式 -> 左侧主语座位表 -> 右侧-ing加工台 -> now时钟 -> 中央句式翻牌桌 -> 后墙时态对比 -> 禁用动词牌
 * 知识点映射：
 * - 讲台公式卡：老师正在演示“主语 + be + doing”
 * - 左侧主语座位表：不同主语坐到 am/is/are 三组座位
 * - 右侧-ing加工台：动词原形被加工成 -ing
 * - 黑板 now 时钟：动作发生在此刻
 * - 中央翻牌课桌：肯定、否定、疑问三张牌可互换
 * - 后墙对比展板：正在做 vs 经常做
 * - 黑板禁用牌：状态动词不能进入进行时
 * - 入口练习篮：把规则带进造句练习
 */
const presentContinuousClassroom = {
  title: '现在进行时 · 语法教室记忆宫殿',
  cameraZoom: 1.13,

  tileAssets: [
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_bookshelf_a', path: 'assets/tiles/bookshelf_real.png' },
  ],

  conceptData: {
    'core-structure': {
      title: '讲台公式：主语 + be + doing',
      location: '教室前方 · 老师正在讲的公式卡',
      explanation: '现在进行时表示"此时此刻正在发生的动作"，公式是：主语 + am/is/are + 动词-ing。讲台上的三张彩色卡片把公式拆成三块：先放主语，再选正确的be动词，最后让动作变成doing。只要缺少be或-ing，句子就不像正在发生。',
      quote: '公式：主语 + be(am/is/are) + V-ing\n例1：I am reading a book. 我正在读书。\n例2：She is singing. 她正在唱歌。\n例3：They are playing football. 他们正在踢足球。',
      relation: '讲台是全班视线最集中的地方，像整间教室的语法发动机。玩家先在这里看到完整公式，再分别走向左侧座位表和右侧-ing加工台。',
      memoryTransform: '公式被转成讲台上的三色卡片：主语 + be + doing，三块缺一不可。',
      recallPrompt: '看到讲台公式卡时，先复述现在进行时的完整结构。',
      selfCheck: '自测：She ___ singing. 缺了哪一部分？'
    },
    'be-verbs': {
      title: '主语座位表：I am / he is / you are',
      location: '左侧墙 · 三组主语座位表',
      explanation: 'be动词要跟着主语换座位：I 坐在 am 这一排；he/she/it/单数名词坐在 is 这一排；you/we/they/复数名词坐在 are 这一排。把它想成教室座位表，主语坐错排，后面的doing再正确也会出错。',
      quote: '座位表：\nI → am (I am writing.)\nyou/we/they → are (You are listening.)\nhe/she/it/单数 → is (He is running.)\n例1：I am doing my homework now.\n例2：My mother is cooking in the kitchen.\n例3：We are having an English class.',
      relation: '左侧座位表紧挨讲台公式，表示写句子时第二步就是给主语安排正确的be动词。',
      memoryTransform: 'be 动词被转成三组座位：I→am，he/she/it→is，you/we/they→are。',
      recallPrompt: '看到座位表时，先说出 he 和 they 分别坐哪一排。',
      selfCheck: '自测：They ___ playing football. 填 am、is 还是 are？'
    },
    'ing-rules': {
      title: '-ing加工台：动词穿上正在外套',
      location: '右侧墙 · 动词-ing加工台',
      explanation: '右侧像一台动词加工机，把普通动作送进去，出来时就穿上-ing外套。加工有四条路线：①一般动词直接加-ing（read→reading）；②不发音e结尾去e加-ing（write→writing）；③重读闭音节且末尾只有一个辅音字母，双写最后字母加-ing（run→running）；④ie结尾变ie为y加-ing（lie→lying）。',
      quote: '规则表：\n例1：一般情况 +ing → play→playing, watch→watching\n例2：去e+ing → make→making, dance→dancing\n例3：双写+ing → sit→sitting, swim→swimming\n例4：变ie为y+ing → lie→lying, die→dying',
      relation: '它和左侧主语座位表相对：左边解决be，右边解决doing。两边都完成后，讲台公式才完整。',
      memoryTransform: '动词被送进 -ing 加工台，出来时穿上 doing 外套：一般加 ing、去 e、双写、ie 变 y。',
      recallPrompt: '看到加工台时，先说出 run 和 write 的 -ing 形式。',
      selfCheck: '自测：He is ___ (run) in the park. 填什么？'
    },
    'signal-words': {
      title: 'now时钟：正在发生的信号',
      location: '前方黑板左 · 指向此刻的时钟',
      explanation: '现在进行时常常被时间信号叫醒：now（现在）、at the moment（此刻）、look!（看！）、listen!（听！）、right now（就在现在）、these days（这些天）。黑板上的时钟指针停在"此刻"，提醒玩家：如果动作正在眼前或最近一段时间发生，就优先考虑现在进行时。',
      quote: '常见标志词：\nnow, right now, at the moment\nLook! Listen! (句首感叹)\n例1：Listen! Someone is crying.\n例2：Look! The children are flying kites.\n例3：What are you doing at the moment?',
      relation: '时钟挂在讲台公式旁边，表示先看时间信号，再决定是否启动“be + doing”这套结构。',
      memoryTransform: 'now/look/listen 被转成指向此刻的时钟：指针停在“正在发生”。',
      recallPrompt: '看到 now 时钟时，先说出三个常见信号词。',
      selfCheck: '自测：Look! Someone ___ crying. 用什么时态？'
    },
    'sentence-types': {
      title: '句式翻牌桌：肯定·否定·疑问',
      location: '教室中央 · 三张可翻动的句式牌',
      explanation: '中央课桌像句式翻牌桌：绿牌是肯定句，结构为主语+be+doing；红牌是否定句，只要在be后加not；蓝牌是疑问句，把be提到主语前。现在进行时变句的核心不是加do/does，而是移动或改造be动词。',
      quote: '句式变换：\n例1 肯定：He is reading.\n例2 否定：He is not reading. / He isn\'t reading.\n例3 一般疑问：Is he reading? (回答：Yes, he is. / No, he isn\'t.)\n例4 特殊疑问：What is he reading?',
      relation: '翻牌桌位于教室中央，连接前方公式和入口练习篮。玩家学完be和-ing后，在这里把同一个动作翻成不同句式。',
      memoryTransform: '肯定/否定/疑问被转成绿/红/蓝三张牌：变句时移动 be，不加 do/does。',
      recallPrompt: '看到翻牌桌时，先把 He is reading. 改成否定句和疑问句。',
      selfCheck: '自测：What ___ he reading? 填 am、is 还是 are？'
    },
    'tense-compare': {
      title: '后墙对比：正在做 vs 经常做',
      location: '后墙公告栏 · 红蓝时态对比展板',
      explanation: '后墙把两种容易混淆的时态并排贴出来：红色区域是现在进行时，强调"现在正在做"；蓝色区域是一般现在时，表示"经常做、习惯做、事实真理"。看动作是正在发生，还是反复发生，是区分两者的关键。',
      quote: '对比示例：\n例1：He reads books every day. 他每天读书。(习惯)\n例2：He is reading a book now. 他现在正在读书。(正在进行)\n例3：I usually get up at 7. 我通常7点起床。(习惯)\n例4：It\'s 7 o\'clock. I am getting up. 现在7点，我正在起床。(此刻)',
      relation: '公告栏放在教室后方，像离开前的复盘墙。玩家走完公式路线后，在这里确认不要把now和every day混在一起。',
      memoryTransform: '两种时态被转成红蓝对比展板：红色=此刻正在做，蓝色=习惯/经常做。',
      recallPrompt: '看到对比展板时，先区分 now 和 every day 各对应哪种时态。',
      selfCheck: '自测：He reads every day. 和 He is reading now. 哪句是正在进行？'
    },
    'non-action-verbs': {
      title: '禁用动词牌：状态词别穿-ing',
      location: '黑板右下 · 红色禁止标志',
      explanation: '不是所有动词都能进入-ing加工台。有些动词表示状态、感情、想法、感官，本身就不像一个正在做的动作，通常不用进行时。常见的有 know（知道）、like/love（喜欢）、want（想要）、have（有）、think（认为）、see/hear（看见/听见）、believe（相信）等。例如要说 I know，不能说 I am knowing。',
      quote: '常见非动作动词：\n例1 知道/想法：know, think, believe, understand, remember\n例2 喜好：like, love, hate, want, need\n例3 拥有：have, own, belong\n例4 感官：see, hear, smell, taste\n错：I am knowing the answer.\n对：I know the answer.',
      relation: '禁用牌放在-ing加工台和黑板公式之间，像一道检查门：先确认这个动词真的是动作，再让它变成doing。',
      memoryTransform: '状态动词被转成红色禁止标志：know/like/want 等不能穿 -ing 外套。',
      recallPrompt: '看到禁用牌时，先说出三个不能用于进行时的动词。',
      selfCheck: '自测：I am knowing the answer. 错在哪里？'
    },
    'practice-examples': {
      title: '入口练习篮：把规则变成句子',
      location: '入口旁 · 待完成的例句篮',
      quote: '翻译练习：\n例1：看！那些鸟正在飞。→ Look! The birds are flying.\n例2：我现在没在看电视。→ I am not watching TV now.\n例3：你在做什么？→ What are you doing?\n例4：听！谁在唱歌？→ Listen! Who is singing?\n例5：他们此刻不在打篮球。→ They aren\'t playing basketball at the moment.',
      explanation: '练习篮里装着中译英和句型转换题。做题顺序对应整间教室的路线：先找 now/look/listen 这类时间信号，再选 am/is/are，把动作变成-ing，最后根据题目要求翻成肯定、否定或疑问句。',
      relation: '练习篮放在入口旁，表示玩家一进教室就带着题目出发；学完一圈后回到这里，规则就能落到真实句子里。',
      memoryTransform: '造句练习被转成入口例句篮：带着题目沿讲台→座位→加工台→翻牌路线完成翻译。',
      recallPrompt: '看到练习篮时，先说出做现在进行时翻译题的三步顺序。',
      selfCheck: '自测：你现在在做什么？→ 写出英文问句。'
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
    { key: 'pc_core_structure', x: 14, y: 5, id: 'core-structure', name: '讲台公式卡', scale: 0.88, markerOffsetY: 38 },
    { key: 'pc_be_verbs', x: 4, y: 8, id: 'be-verbs', name: '主语座位表', scale: 0.9, markerOffsetY: 38 },
    { key: 'pc_ing_rules', x: 23, y: 8, id: 'ing-rules', name: '-ing加工台', scale: 0.9, markerOffsetY: 38 },
    { key: 'pc_signal_words', x: 10, y: 4, id: 'signal-words', name: 'now时钟', scale: 0.8, markerOffsetY: 32 },
    { key: 'pc_sentence_types', x: 14, y: 11, id: 'sentence-types', name: '句式翻牌桌', scale: 0.9, markerOffsetY: 38 },
    { key: 'pc_tense_compare', x: 14, y: 17, id: 'tense-compare', name: '时态对比展板', scale: 0.88, markerOffsetY: 36 },
    { key: 'pc_non_action', x: 18, y: 4, id: 'non-action-verbs', name: '禁用动词牌', scale: 0.86, markerOffsetY: 34 },
    { key: 'pc_practice_basket', x: 5, y: 17, id: 'practice-examples', name: '入口练习篮', scale: 0.86, markerOffsetY: 36 },
  ],

  decorations: [
    { key: 'cn_front_blackboard', x: 14, y: 3, depth: 20 },
    { key: 'cn_podium', x: 14, y: 6, depth: 58 },
    { key: 'cn_student_rows', x: 14, y: 13, depth: 42 },
    { key: 'cn_left_grammar_posters', x: 3, y: 9, depth: 35 },
    { key: 'cn_right_grammar_posters', x: 24, y: 9, depth: 35 },
    { key: 'cn_back_notice_board', x: 14, y: 17, depth: 32 },
    { key: 'home_plant_a', x: 24, y: 17 },
    { key: 'home_bookshelf_a', x: 3, y: 16, depth: 34 },
  ],

  npcs: [
    { spriteKey: 'npc_maria', x: 14, y: 7, frame: 1, flipX: false, name: '英语老师' },
    { spriteKey: 'npc_klaus', x: 16, y: 12, frame: 1, flipX: true, name: '练习同桌' },
  ]
};

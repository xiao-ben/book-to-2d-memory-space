/**
 * 现在完成时 · 语法教室记忆宫殿数据
 *
 * 场景：中国英语教室（28x20 tiles）
 * 动线：入口过去作业篮 -> have/has闸门 -> done加工台 -> 讲台结果印章 -> 信号词卡 -> 经历打卡墙 -> for/since时间尺 -> 中央句式翻牌桌 -> 过去时对比板
 * 空间隐喻：后方/入口代表过去，前方/黑板代表现在，中间路线是一条“过去连接现在”的时间走廊。
 */
const presentPerfectClassroom = {
  title: '现在完成时 · 语法教室记忆宫殿',
  cameraZoom: 1.13,

  tileAssets: [
    { key: 'home_plant_a', path: 'assets/tiles/plant_real.png' },
    { key: 'home_bookshelf_a', path: 'assets/tiles/bookshelf_real.png' },
  ],

  conceptData: {
    'core-structure': {
      title: '结果印章：have / has + done',
      location: '教室前方 · 盖在黑板公式上的完成印章',
      explanation: '现在完成时表示“过去发生的动作对现在有影响”，或“从过去一直持续到现在”。公式是：主语 + have/has + 过去分词。黑板上的完成印章提醒玩家：这不是单纯讲过去，而是过去动作已经盖章，结果留到了现在。',
      quote: '公式：主语 + have / has + 过去分词\n例1：I have finished my homework. 我已经完成作业了。\n例2：She has cleaned the classroom. 她已经打扫了教室。\n例3：They have arrived. 他们已经到了。',
      relation: '结果印章放在时间走廊的最前方，代表过去动作抵达现在后留下的结果。玩家从入口的过去作业篮出发，最终走到这里确认“现在已经发生了变化”。',
      memoryTransform: '完成结果被转成黑板上的红色印章：过去动作一盖章，效果就留到现在。',
      recallPrompt: '看到结果印章时，先说出现在完成时的核心公式，并说明它强调“过去连接现在”。',
      selfCheck: '自测：I ___ my homework. 用 have finished 还是 finished yesterday？说明理由。'
    },
    'have-has': {
      title: 'have/has闸门：主语先过关',
      location: '左侧墙 · 时间走廊的主语闸门',
      explanation: '现在完成时中的 have/has 要看主语选择。I、you、we、they 和复数名词走 have 闸门；he、she、it 和单数名词走 has 闸门。注意 has 只负责和主语搭配，后面的动词仍然用过去分词，不能再加 s。',
      quote: '搭配表：\nI / you / we / they → have\nhe / she / it / 单数名词 → has\n例1：I have seen the film.\n例2：He has seen the film.\n例3：My sister has lost her key.',
      relation: 'have/has闸门位于时间走廊左侧，是从过去走向现在的第一道检查。主语先过对闸门，后面的 done 加工才有意义。',
      memoryTransform: '主语被转成两道闸门：I/you/we/they 走 have 门，he/she/it 走 has 门。',
      recallPrompt: '看到闸门时，先说出 I 和 he 分别用 have 还是 has。',
      selfCheck: '自测：My sister ___ lost her key. 填 have 还是 has？'
    },
    'past-participle': {
      title: 'done加工台：动词变成过去分词',
      location: '右侧墙 · 过去分词加工台',
      explanation: '现在完成时中的动词要变成过去分词。规则动词通常加 -ed；不规则动词需要单独记忆，如 go→gone、see→seen、eat→eaten、write→written、buy→bought。加工台提醒玩家：现在完成时用的是 done 形态，不一定等于一般过去时的过去式。',
      quote: '规则变化：\n例1：finish→finished, visit→visited, play→played\n不规则变化：\n例2：go→gone, see→seen, do→done\n例3：write→written, eat→eaten, buy→bought\n例4：She has written a letter.',
      relation: 'done加工台位于时间走廊右侧，和 have/has闸门相对。左边选对 have/has，右边把动词加工成 done，二者合起来才能把过去动作带到现在。',
      memoryTransform: '动词被送进加工台，出来时穿上 done 外套：规则加 -ed，不规则单独记忆。',
      recallPrompt: '看到加工台时，先说出 finish 和 write 的过去分词分别是什么。',
      selfCheck: '自测：She has ___ a letter. 填 write 的正确形式。'
    },
    'already-yet-just': {
      title: '完成信号卡：already / yet / just',
      location: '前方黑板左 · 三张完成信号卡',
      explanation: 'already 表示“已经”，常用于肯定句；yet 表示“还、已经”，常用于否定句和疑问句，通常放句末；just 表示“刚刚”，强调动作刚完成。这三张卡像黑板旁的提示灯，告诉玩家动作和现在结果有关。',
      quote: '例1 already：I have already finished it. 我已经完成了。\n例2 yet疑问：Have you finished it yet? 你已经完成了吗？\n例3 yet否定：I have not finished it yet. 我还没有完成。\n例4 just：He has just left. 他刚刚离开。',
      relation: '信号卡贴在结果印章旁边，表示动作已经、刚刚或还没有完成，都会影响时间走廊终点的现在状态。',
      memoryTransform: 'already/yet/just 被转成三张信号卡：已经亮灯、尚未亮灯、刚刚闪一下。',
      recallPrompt: '看到信号卡时，先区分 already、yet、just 各常用于什么句型。',
      selfCheck: '自测：He has ___ left. 填 just、yet 还是 already？'
    },
    'ever-never': {
      title: '经历打卡墙：ever / never',
      location: '前排左侧 · 到现在为止的经历打卡墙',
      explanation: '现在完成时常用来谈“到现在为止的经历”。ever 常用于疑问句，表示“曾经”；never 表示“从未”。经历打卡墙不记录具体哪一天，而是记录从过去到现在这条时间走廊上有没有发生过某件事。',
      quote: '例1：Have you ever been to Beijing? 你曾经去过北京吗？\n例2：I have never been to Beijing. 我从未去过北京。\n例3：Has she ever eaten hot pot? 她曾经吃过火锅吗？',
      relation: '经历打卡墙放在时间走廊中段，表示玩家一路走来积累的经历。它强调“到现在为止有没有”，而不是“过去某一天做了什么”。',
      memoryTransform: 'ever/never 被转成打卡墙：ever 问“有没有打过卡”，never 表示“从未打卡”。',
      recallPrompt: '看到打卡墙时，先说出 ever 和 never 分别常用于什么句型。',
      selfCheck: '自测：Have you ever ___ to Beijing? 用 been 还是 went？'
    },
    'for-since': {
      title: 'for/since时间尺：从过去量到现在',
      location: '后墙公告栏 · 横跨过去和现在的时间尺',
      explanation: '现在完成时还可以表示动作或状态从过去持续到现在。for 后接一段时间，如 for three years；since 后接过去的时间点，如 since 2020。时间尺一端钉在过去，一端拉到现在：for 量长度，since 标起点。',
      quote: 'for + 时间段：\n例1：I have lived here for three years.\n例2：She has studied English for two months.\nsince + 时间点：\n例3：I have lived here since 2023.\n例4：She has studied English since last term.',
      relation: 'for/since时间尺挂在后墙，明确展示时间走廊的长度。它把过去的起点和现在的终点连成一条可见的线。',
      memoryTransform: 'for 量时间尺长度，since 钉住时间尺起点：一个量多久，一个标从何时开始。',
      recallPrompt: '看到时间尺时，先说出 for 和 since 后面分别接什么。',
      selfCheck: '自测：I have lived here ___ 2020. 填 for 还是 since？'
    },
    'past-simple-compare': {
      title: '对比板：现在有影响 vs 过去具体时间',
      location: '黑板右侧 · 绿色现在完成时和灰色过去时对比板',
      explanation: '现在完成时强调过去动作和现在的联系，一般过去时强调过去某个具体时间发生的事。如果句子出现 yesterday、last week、in 2020、two days ago 等明确过去时间，通常用一般过去时；如果强调结果、经历或持续到现在，常用现在完成时。',
      quote: '例1 现在完成时：I have lost my pen. 我把笔弄丢了。（现在没有笔用）\n例2 一般过去时：I lost my pen yesterday. 我昨天弄丢了笔。（强调昨天）\n例3 现在完成时：She has gone to Shanghai. 她去上海了。（现在不在这里）\n例4 一般过去时：She went to Shanghai last week. 她上周去了上海。',
      relation: '对比板放在黑板右侧，像时间走廊的岔路牌：如果只说过去具体时间，走一般过去时；如果过去连接现在，走现在完成时。',
      memoryTransform: '两种时态被转成绿/灰两岔路：绿色=过去连现在，灰色=过去具体时间。',
      recallPrompt: '看到对比板时，先说出 yesterday 出现时通常用哪种时态。',
      selfCheck: '自测：I lost my pen yesterday. 和 I have lost my pen. 哪句强调现在没笔用？'
    },
    'sentence-types': {
      title: '句式翻牌桌：肯定、否定、疑问',
      location: '中央课桌 · have/has句式翻牌桌',
      explanation: '现在完成时的肯定句是主语 + have/has + 过去分词；否定句在 have/has 后加 not；一般疑问句把 have/has 提到主语前；特殊疑问句用疑问词 + have/has + 主语 + 过去分词。翻牌桌提醒玩家：变句时移动的是 have/has，不是再加 do/does。',
      quote: '例1 肯定：They have finished the work.\n例2 否定：They have not finished the work.\n例3 一般疑问：Have they finished the work?\n例4 回答：Yes, they have. / No, they haven\'t.\n例5 特殊疑问：What have they finished?',
      relation: '句式翻牌桌位于时间走廊中央，方便玩家把同一个“过去连接现在”的动作翻成肯定、否定和疑问。',
      memoryTransform: '肯定/否定/疑问被转成三张可翻牌：移动的是 have/has，不是 do/does。',
      recallPrompt: '看到翻牌桌时，先说出否定句和一般疑问句怎么变。',
      selfCheck: '自测：They have finished. 改成一般疑问句。'
    },
    'practice-examples': {
      title: '过去作业篮：把规则用起来',
      location: '入口旁 · 时间走廊起点的例句作业篮',
      explanation: '练习时按时间走廊四步走：先看主语选 have/has；再把动词变过去分词；接着判断是否有 already、yet、just、ever、never、for、since；最后检查有没有明确过去时间，避免和一般过去时混淆。',
      quote: '翻译练习：\n例1：我已经完成作业了。→ I have finished my homework.\n例2：她还没有吃早饭。→ She has not had breakfast yet.\n例3：你曾经去过上海吗？→ Have you ever been to Shanghai?\n例4：他已经学英语三年了。→ He has studied English for three years.\n例5：我刚刚看过这部电影。→ I have just watched this movie.',
      relation: '作业篮放在入口旁，代表时间走廊的过去端。玩家带着过去发生的动作出发，经过 have/has、done、信号词和时间尺，最后看它如何影响现在。',
      memoryTransform: '练习被转成入口作业篮：带着例句从过去端出发，沿走廊一路套用规则。',
      recallPrompt: '看到作业篮时，先说出做现在完成时翻译题的四步顺序。',
      selfCheck: '自测：我已经完成作业了。→ 写出英文句子。'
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
    { key: 'pp_result_stamp', x: 14, y: 5, id: 'core-structure', name: '结果印章公式', scale: 0.9, markerOffsetY: 38 },
    { key: 'pp_have_has_gate', x: 4, y: 8, id: 'have-has', name: 'have/has闸门', scale: 0.9, markerOffsetY: 38 },
    { key: 'pp_done_machine', x: 23, y: 8, id: 'past-participle', name: 'done加工台', scale: 0.9, markerOffsetY: 38 },
    { key: 'pp_signal_cards', x: 10, y: 4, id: 'already-yet-just', name: '完成信号卡', scale: 0.84, markerOffsetY: 34 },
    { key: 'pp_experience_wall', x: 9, y: 14, id: 'ever-never', name: '经历打卡墙', scale: 0.86, markerOffsetY: 34 },
    { key: 'pp_for_since_ruler', x: 14, y: 17, id: 'for-since', name: 'for/since时间尺', scale: 0.88, markerOffsetY: 36 },
    { key: 'pp_tense_compare', x: 18, y: 4, id: 'past-simple-compare', name: '时态岔路对比板', scale: 0.86, markerOffsetY: 36 },
    { key: 'pp_sentence_flips', x: 14, y: 11, id: 'sentence-types', name: '句式翻牌桌', scale: 0.9, markerOffsetY: 36 },
    { key: 'cn_sentence_basket', x: 5, y: 17, id: 'practice-examples', name: '过去作业篮', scale: 0.86, markerOffsetY: 36 },
  ],

  decorations: [
    { key: 'cn_front_blackboard', x: 14, y: 3, depth: 20 },
    { key: 'cn_podium', x: 14, y: 6, depth: 58 },
    { key: 'cn_student_rows', x: 14, y: 13, depth: 42 },
    { key: 'cn_left_grammar_posters', x: 3, y: 9, depth: 35 },
    { key: 'cn_right_grammar_posters', x: 24, y: 9, depth: 35 },
    { key: 'cn_back_notice_board', x: 14, y: 17, depth: 32 },
    { key: 'cn_homework_corner', x: 5, y: 17, depth: 50 },
    { key: 'home_plant_a', x: 24, y: 17 },
    { key: 'home_bookshelf_a', x: 3, y: 16, depth: 34 },
  ],

  npcs: [
    { spriteKey: 'npc_maria', x: 14, y: 7, frame: 1, flipX: false, name: '英语老师' },
    { spriteKey: 'npc_klaus', x: 16, y: 12, frame: 1, flipX: true, name: '练习同桌' },
  ]
};

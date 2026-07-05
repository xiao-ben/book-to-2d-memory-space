/**
 * Memory Palace Engine — 记忆宫殿通用引擎
 * 基于 Phaser 3 + CuteRPG 像素风格
 *
 * 用法：
 *   <script src="memory-palace-engine.js"></script>
 *   <script src="data/your-book.js"></script>
 *   <script>
 *     MemoryPalaceEngine.launch(palaceConfig);
 *   </script>
 *
 * palaceConfig 结构见下方 launch() 注释。
 */
const MemoryPalaceEngine = (() => {
  'use strict';

  // ==================== TEXTURE FACTORY ====================
  // 程序生成所有场景素材（地板、墙壁、家具、概念物品）
  const TextureFactory = {
    TILE: 32,
    OBJ_SIZE: 48,

    /** 在 Phaser Scene 的 preload 中调用，生成所有内置纹理 */
    generateAll(scene) {
      const TW = this.TILE;
      const OW = this.OBJ_SIZE;

      // --- 地板 ---
      this._floor_wood(scene, TW);
      this._floor_carpet_blue(scene, TW);
      this._floor_carpet_red(scene, TW);
      this._floor_tile(scene, TW);
      this._floor_stairs(scene, TW);

      // --- 墙壁 ---
      this._wall_beige(scene, TW);
      this._wall_bookshelf(scene, TW);

      // --- 家具 ---
      this._desk(scene, TW);
      this._chair(scene, TW);
      this._plant(scene, TW);
      this._lamp(scene, TW);
      this._computer(scene, TW);
      this._sofa(scene, TW);
      this._tv(scene, TW);
      this._coffee_table(scene, TW);
      this._rug(scene, TW);
      this._window(scene, TW);
      this._shoe_cabinet(scene, TW);
      this._memo_board(scene, TW);
      this._mirror(scene, TW);
      this._side_table(scene, TW);
      this._books(scene, TW);
      this._cushion(scene, TW);
      this._speaker(scene, TW);
      this._game_console(scene, TW);
      this._living_rug(scene);
      this._living_sofa_set(scene);
      this._living_tv_wall(scene);
      this._living_bookshelf_wall(scene);
      this._living_entry_set(scene);
      this._living_work_corner(scene);
      this._living_window_nook(scene);
      this._career_u_table(scene);
      this._career_whiteboard_wall(scene);
      this._career_file_wall(scene);
      this._career_entry_rug(scene);
      this._cn_classroom_floor(scene, TW);
      this._cn_classroom_wall(scene, TW);
      this._cn_front_blackboard(scene);
      this._cn_podium(scene);
      this._cn_student_rows(scene);
      this._cn_left_grammar_posters(scene);
      this._cn_right_grammar_posters(scene);
      this._cn_back_notice_board(scene);
      this._cn_homework_corner(scene);
      this._cn_sentence_basket(scene, OW);
      this._cn_antecedent_desk(scene, OW);
      this._cn_clause_label(scene, OW);
      this._cn_comma_card(scene, OW);
      this._cn_prep_track(scene, OW);
      this._rc_main_clause_podium(scene, OW);
      this._rc_pronoun_rack(scene, OW);
      this._rc_adverb_signs(scene, OW);
      this._rc_that_which_quiz(scene, OW);
      this._rc_eraser_tray(scene, OW);
      this._pc_core_structure(scene, OW);
      this._pc_be_verbs(scene, OW);
      this._pc_ing_rules(scene, OW);
      this._pc_signal_words(scene, OW);
      this._pc_sentence_types(scene, OW);
      this._pc_tense_compare(scene, OW);
      this._pc_non_action(scene, OW);
      this._pc_practice_basket(scene, OW);
      this._pc_progress_clock(scene);
      this._pp_result_stamp(scene, OW);
      this._pp_have_has_gate(scene, OW);
      this._pp_done_machine(scene, OW);
      this._pp_signal_cards(scene, OW);
      this._pp_experience_wall(scene, OW);
      this._pp_for_since_ruler(scene, OW);
      this._pp_tense_compare(scene, OW);
      this._pp_sentence_flips(scene, OW);
      this._interaction_marker(scene);

      // --- 概念物品 (48x48) ---
      this._obj_bookstack(scene, OW);
      this._obj_military(scene, OW);
      this._obj_vortex(scene, OW);
      this._obj_particle(scene, OW);
      this._obj_countdown(scene, OW);
      this._obj_shooter(scene, OW);
      this._obj_farm(scene, OW);
      this._obj_stairs(scene, OW);

      // --- Agent 概念物品 (48x48) ---
      this._obj_llm_brain(scene, OW);
      this._obj_toolbox(scene, OW);
      this._obj_memory(scene, OW);
      this._obj_planning(scene, OW);
      this._obj_reflection(scene, OW);
      this._obj_multiagent(scene, OW);
      this._obj_perception(scene, OW);

      // --- 职业探索工作室概念物品 (48x48) ---
      this._obj_confusion_map(scene, OW);
      this._obj_three_keys(scene, OW);
      this._obj_heart_compass(scene, OW);
      this._obj_glowing_tools(scene, OW);
      this._obj_curiosity_cabinet(scene, OW);
      this._obj_three_circle_mixer(scene, OW);
      this._obj_work_purpose_stamp(scene, OW);
      this._obj_career_filter(scene, OW);
      this._obj_warning_traps(scene, OW);
      this._obj_action_board(scene, OW);

      // --- Agent Loop 循环工坊概念物品 (48x48) ---
      this._obj_loop_steering(scene, OW);
      this._obj_loop_react_belt(scene, OW);
      this._obj_loop_plan_desk(scene, OW);
      this._obj_loop_cycle_wheel(scene, OW);
      this._obj_loop_dashboard(scene, OW);
      this._obj_loop_warning_wall(scene, OW);

      // --- 底层逻辑咨询厅概念物品 (48x48) ---
      this._ul_fish_formula(scene, OW);
      this._ul_three_scales(scene, OW);
      this._ul_wisdom_stairs(scene, OW);
      this._ul_info_funnel(scene, OW);
      this._ul_compound_snowball(scene, OW);
      this._ul_probability_dice(scene, OW);
      this._ul_ability_lever(scene, OW);
      this._ul_value_scale(scene, OW);
      this._ul_whatwhyhow(scene, OW);
      this._ul_three_laws(scene, OW);
      this._ul_profit_fountain(scene, OW);
      this._ul_credit_vault(scene, OW);
      this._ul_three_scales_wide(scene);
      this._ul_wisdom_stairs_tall(scene);
      this._ul_three_laws_wide(scene);
      this._ul_fish_big(scene);
      this._ul_funnel_big(scene);
      this._ul_snowball_big(scene);
      this._ul_dice_big(scene);
      this._ul_gears_big(scene);
      this._ul_value_big(scene);
      this._ul_rings_big(scene);
      this._ul_fountain_big(scene);
      this._ul_vault_big(scene);

      // 全部设为 NEAREST 滤镜
      Object.keys(scene.textures.list).forEach(key => {
        if (key !== '__DEFAULT' && key !== '__MISSING' && key !== '__WHITE') {
          scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
        }
      });
    },

    _make(scene, key, size, drawFn) {
      const g = scene.make.graphics({ x: 0, y: 0, add: false });
      drawFn(g);
      g.generateTexture(key, size, size);
      g.destroy();
    },

    _makeRect(scene, key, width, height, drawFn) {
      const g = scene.make.graphics({ x: 0, y: 0, add: false });
      drawFn(g, width, height);
      g.generateTexture(key, width, height);
      g.destroy();
    },

    _floor_wood(s, T) { this._make(s, 'floor_wood', T, g => {
      g.fillStyle(0xC4956A); g.fillRect(0,0,T,T);
      g.fillStyle(0xB08050); g.fillRect(0,0,T,1); g.fillRect(0,15,T,1); g.fillRect(0,30,T,2);
      g.fillStyle(0xB8845C,0.4); g.fillRect(2,4,12,1); g.fillRect(16,8,10,1); g.fillRect(6,12,8,1); g.fillRect(20,18,6,1); g.fillRect(4,22,10,1); g.fillRect(18,26,8,1);
      g.fillStyle(0xA07040,0.3); g.fillCircle(22,10,3);
    });},

    _floor_carpet_blue(s, T) { this._make(s, 'floor_carpet_blue', T, g => {
      g.fillStyle(0x5A7FB5); g.fillRect(0,0,T,T);
      g.fillStyle(0x4A6FA5,0.5); for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2===0)g.fillRect(x*8,y*8,8,8);
      g.fillStyle(0x6A8FC5,0.4); g.fillRect(0,0,T,2); g.fillRect(0,0,2,T); g.fillRect(T-2,0,2,T); g.fillRect(0,T-2,T,2);
    });},

    _floor_carpet_red(s, T) { this._make(s, 'floor_carpet_red', T, g => {
      g.fillStyle(0xAA5555); g.fillRect(0,0,T,T);
      g.fillStyle(0x994444,0.3); g.fillRect(2,2,T-4,T-4);
      g.fillStyle(0xCC6666); g.fillRect(0,0,T,2); g.fillRect(0,T-2,T,2); g.fillRect(0,0,2,T); g.fillRect(T-2,0,2,T);
    });},

    _floor_tile(s, T) { this._make(s, 'floor_tile', T, g => {
      g.fillStyle(0x999999); g.fillRect(0,0,T,T);
      g.fillStyle(0xAAAAAA); g.fillRect(0,0,T-1,T-1);
      g.fillStyle(0x888888); g.fillRect(T-1,0,1,T); g.fillRect(0,T-1,T,1);
      g.fillStyle(0xBBBBBB,0.3); g.fillRect(8,8,16,16);
    });},

    _floor_stairs(s, T) { this._make(s, 'floor_stairs', T, g => {
      g.fillStyle(0x808080); g.fillRect(0,0,T,T);
      for(let i=0;i<4;i++){g.fillStyle(i%2===0?0x707070:0x909090);g.fillRect(0,i*8,T,8);g.fillStyle(0x666666);g.fillRect(0,i*8,T,1);}
    });},

    _wall_beige(s, T) { this._make(s, 'wall_beige', T, g => {
      g.fillStyle(0xF0E6D3); g.fillRect(0,0,T,T);
      g.fillStyle(0xFAF0E0); g.fillRect(0,0,T,8);
      g.fillStyle(0xE0D6C4,0.6); g.fillRect(0,8,T,3);
      g.fillStyle(0xD4CAB8,0.4); g.fillRect(T-5,0,5,T);
      g.fillStyle(0xC4B498); g.fillRect(0,T-4,T,4);
      g.fillStyle(0xE8DEC8,0.5); g.fillRect(2,14,8,2); g.fillRect(14,14,10,2); g.fillRect(26,14,4,2); g.fillRect(6,22,10,2); g.fillRect(22,22,8,2); g.fillRect(4,30,6,2); g.fillRect(18,30,10,2);
    });},

    _wall_bookshelf(s, T) { this._make(s, 'wall_bookshelf', T, g => {
      g.fillStyle(0x8B5E3C); g.fillRect(0,0,T,T);
      g.fillStyle(0x7A4D2C); g.fillRect(0,8,T,3); g.fillRect(0,18,T,3); g.fillRect(0,28,T,3);
      const bc=[0xCC4444,0x4488CC,0x44AA44,0xDDAA22,0xAA44AA,0xFF8844,0x44CCCC];
      for(let r=0;r<3;r++){let bx=2;for(let i=0;i<6;i++){const bw=3+Math.floor(Math.random()*3);if(bx+bw>T-2)break;g.fillStyle(bc[(r*2+i)%bc.length]);g.fillRect(bx,2+r*10+(r>0?1:0),bw,6);g.fillStyle(0xFFFFFF,0.2);g.fillRect(bx,2+r*10+(r>0?1:0),bw,1);bx+=bw+1;}}
      g.fillStyle(0x9B6E4C); g.fillRect(0,0,T,5);
    });},

    _desk(s, T) { this._make(s, 'desk', T, g => {
      g.fillStyle(0xA07040); g.fillRect(2,10,T-4,14);
      g.fillStyle(0xB08050); g.fillRect(2,10,T-4,3);
      g.fillStyle(0x8B5E3C); g.fillRect(2,24,T-4,3);
      g.fillStyle(0x7A4D2C); g.fillRect(4,27,4,5); g.fillRect(T-8,27,4,5);
      g.fillStyle(0xEEE); g.fillRect(6,12,5,4);
      g.fillStyle(0x333); g.fillRect(18,12,10,6);
      g.fillStyle(0x666); g.fillRect(20,13,6,4);
    });},

    _chair(s, T) { this._make(s, 'chair', T, g => {
      g.fillStyle(0xA0522D); g.fillRect(10,18,12,4);
      g.fillStyle(0xB8623D); g.fillRect(10,18,12,2);
      g.fillStyle(0x8B4513); g.fillRect(10,6,12,12);
      g.fillStyle(0xA0522D); g.fillRect(11,7,10,10);
      g.fillStyle(0x6B3A1B); g.fillRect(10,22,3,8); g.fillRect(19,22,3,8);
      g.fillStyle(0x7A4D2C); g.fillRect(11,20,2,2); g.fillRect(19,20,2,2);
    });},

    _plant(s, T) { this._make(s, 'plant', T, g => {
      g.fillStyle(0xCC6633); g.fillRect(10,22,12,8);
      g.fillStyle(0xDD7744); g.fillRect(10,22,12,2);
      g.fillStyle(0xB85522); g.fillRect(9,20,14,3);
      g.fillStyle(0x44AA44); g.fillCircle(16,14,5); g.fillCircle(12,10,4); g.fillCircle(20,10,4); g.fillCircle(16,6,4);
      g.fillStyle(0x55CC55); g.fillCircle(15,12,2); g.fillCircle(11,9,2); g.fillCircle(19,9,2);
      g.fillStyle(0x338833); g.fillRect(15,16,2,6);
    });},

    _lamp(s, T) { this._make(s, 'lamp', T, g => {
      g.fillStyle(0x666666); g.fillRect(12,28,8,3);
      g.fillStyle(0x555555); g.fillRect(11,27,10,2);
      g.fillStyle(0x777777); g.fillRect(15,10,2,17);
      g.fillStyle(0xF5E6CC); g.fillRect(8,4,16,10);
      g.fillStyle(0xFFF8E8); g.fillRect(10,5,12,8);
      g.fillStyle(0xEEDDAA); g.fillRect(7,3,18,3);
      g.fillStyle(0xFFEECC,0.3); g.fillCircle(16,14,6);
    });},

    _computer(s, T) { this._make(s, 'computer', T, g => {
      g.fillStyle(0x444); g.fillRect(12,24,8,4);
      g.fillStyle(0x555); g.fillRect(14,16,4,8);
      g.fillStyle(0x222); g.fillRect(6,4,20,14);
      g.fillStyle(0x4488CC); g.fillRect(8,6,16,10);
      g.fillStyle(0x66AAEE); g.fillRect(8,6,16,3);
      g.fillStyle(0x444); g.fillRect(4,22,24,3);
      g.fillStyle(0x666); g.fillRect(6,22,20,1);
    });},

    _sofa(s, T) { this._make(s, 'sofa', T, g => {
      g.fillStyle(0x885544); g.fillRect(2,12,28,16);
      g.fillStyle(0x996655); g.fillRect(2,12,28,3);
      g.fillStyle(0x774433); g.fillRect(2,26,28,2);
      g.fillStyle(0xAA7755); g.fillRect(2,4,6,26); g.fillRect(24,4,6,26);
      g.fillStyle(0xBB8866); g.fillRect(2,4,6,3); g.fillRect(24,4,6,3);
      g.fillStyle(0x997755); g.fillRect(2,28,6,2); g.fillRect(24,28,6,2);
      g.fillStyle(0xCC9977,0.3); g.fillRect(10,14,12,8);
    });},

    _tv(s, T) { this._make(s, 'tv', T, g => {
      g.fillStyle(0x333333); g.fillRect(4,4,24,22);
      g.fillStyle(0x444444); g.fillRect(4,4,24,2); g.fillRect(4,4,2,22);
      g.fillStyle(0x222222); g.fillRect(6,6,20,16);
      g.fillStyle(0x4488CC,0.6); g.fillRect(8,8,16,12);
      g.fillStyle(0x66AAEE,0.4); g.fillRect(10,10,12,8);
      g.fillStyle(0x555555); g.fillRect(10,26,12,6);
      g.fillStyle(0x666666); g.fillRect(10,26,12,2);
      g.fillStyle(0x444444); g.fillRect(8,28,16,2);
      g.fillStyle(0xEE4444); g.fillRect(30,14,2,2);
    });},

    _coffee_table(s, T) { this._make(s, 'coffee_table', T, g => {
      g.fillStyle(0xA07040); g.fillRect(4,16,24,6);
      g.fillStyle(0xB08050); g.fillRect(4,16,24,2);
      g.fillStyle(0x8B5E3C); g.fillRect(4,20,24,2);
      g.fillStyle(0x7A4D2C); g.fillRect(6,22,4,8); g.fillRect(22,22,4,8);
      g.fillStyle(0xCC9966); g.fillRect(10,18,4,2); g.fillRect(18,18,4,2);
    });},

    _rug(s, T) { this._make(s, 'rug', T, g => {
      g.fillStyle(0xCC8855); g.fillRect(0,0,T,T);
      g.fillStyle(0xDD9966); g.fillRect(2,2,T-4,T-4);
      g.fillStyle(0xBB7744); g.fillRect(0,0,T,2); g.fillRect(0,T-2,T,2); g.fillRect(0,0,2,T); g.fillRect(T-2,0,2,T);
      g.fillStyle(0xEEAA77,0.4); g.fillRect(4,4,T-8,T-8);
      g.fillStyle(0xFFBB88,0.3); g.fillRect(6,6,6,6); g.fillRect(T-12,6,6,6); g.fillRect(6,T-12,6,6); g.fillRect(T-12,T-12,6,6);
    });},

    _window(s, T) { this._make(s, 'window', T, g => {
      g.fillStyle(0x8B6A48); g.fillRect(3,2,26,24);
      g.fillStyle(0xB89468); g.fillRect(4,3,24,3); g.fillRect(4,23,24,3); g.fillRect(4,3,3,23); g.fillRect(25,3,3,23);
      g.fillStyle(0xAEEBFF); g.fillRect(8,7,7,15); g.fillRect(17,7,7,15);
      g.fillStyle(0xD9FAFF,0.65); g.fillRect(9,7,3,15); g.fillRect(18,7,3,15);
      g.fillStyle(0xFFFFFF,0.45); g.fillRect(9,8,5,2); g.fillRect(18,8,5,2);
      g.fillStyle(0x7C5A3B); g.fillRect(15,6,2,17);
      g.fillStyle(0xF6D78A); g.fillRect(1,26,30,3);
      g.fillStyle(0xC99B58); g.fillRect(2,29,28,2);
    });},

    _shoe_cabinet(s, T) { this._make(s, 'shoe_cabinet', T, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(16,29,24,5);
      g.fillStyle(0x9B6A45); g.fillRect(4,10,24,17);
      g.fillStyle(0xB98254); g.fillRect(4,10,24,3);
      g.fillStyle(0x7A4D32); g.fillRect(4,26,24,2);
      g.fillStyle(0xC28A5A); g.fillRect(7,14,8,10); g.fillRect(17,14,8,10);
      g.fillStyle(0x6D432B); g.fillRect(15,14,1,10); g.fillRect(9,18,3,2); g.fillRect(20,18,3,2);
      g.fillStyle(0x553322); g.fillRect(6,27,4,3); g.fillRect(22,27,4,3);
    });},

    _memo_board(s, T) { this._make(s, 'memo_board', T, g => {
      g.fillStyle(0x8B5A3C); g.fillRect(4,4,24,24);
      g.fillStyle(0xB98254); g.fillRect(5,5,22,22);
      g.fillStyle(0xF3DFB6); g.fillRect(8,8,7,6); g.fillRect(17,8,7,6); g.fillRect(8,17,7,6); g.fillRect(17,17,7,6);
      g.fillStyle(0xE85D75); g.fillRect(10,8,2,2); g.fillRect(19,8,2,2);
      g.fillStyle(0x4AA96C); g.fillRect(10,17,2,2);
      g.fillStyle(0x4F86C6); g.fillRect(19,17,2,2);
      g.fillStyle(0x5A3A28); g.fillRect(4,28,24,2);
    });},

    _mirror(s, T) { this._make(s, 'mirror', T, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(16,29,20,5);
      g.fillStyle(0xB89468); g.fillRect(8,3,16,25);
      g.fillStyle(0xE4F8FF); g.fillRect(10,5,12,21);
      g.fillStyle(0xAEEBFF,0.55); g.fillRect(12,7,8,17);
      g.fillStyle(0xFFFFFF,0.65); g.fillRect(12,7,5,2); g.fillRect(12,10,3,2);
      g.fillStyle(0x8B6A48); g.fillRect(8,27,16,2);
    });},

    _side_table(s, T) { this._make(s, 'side_table', T, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(16,29,18,5);
      g.fillStyle(0x9B6A45); g.fillRect(7,16,18,9);
      g.fillStyle(0xC18A58); g.fillRect(6,13,20,5);
      g.fillStyle(0xF8E9B0); g.fillRect(12,5,8,8);
      g.fillStyle(0xFFF7CD); g.fillRect(13,6,6,5);
      g.fillStyle(0x7A4D32); g.fillRect(9,25,3,5); g.fillRect(21,25,3,5);
    });},

    _books(s, T) { this._make(s, 'books', T, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(16,28,22,5);
      const rows = [{x:7,y:10,w:18,h:5,c:0xD55A4A},{x:5,y:15,w:20,h:5,c:0x4F86C6},{x:8,y:20,w:17,h:5,c:0x66A765}];
      rows.forEach(b => { g.fillStyle(b.c); g.fillRect(b.x,b.y,b.w,b.h); g.fillStyle(0xFFFFFF,0.25); g.fillRect(b.x,b.y,b.w,1); g.fillStyle(0x5A3A28,0.35); g.fillRect(b.x+3,b.y+2,b.w-6,1); });
      g.fillStyle(0xF2D16B); g.fillRect(22,7,4,16);
      g.fillStyle(0xFFF0A0); g.fillRect(23,8,2,13);
    });},

    _cushion(s, T) { this._make(s, 'cushion', T, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(16,24,18,5);
      g.fillStyle(0xE97878); g.fillRoundedRect(8,10,16,13,3);
      g.fillStyle(0xF09A9A); g.fillRoundedRect(10,11,12,4,2);
      g.fillStyle(0xB84F4F); g.fillRect(9,21,14,2);
      g.lineStyle(1,0xF4B1B1,0.7); g.strokeRoundedRect(9,11,14,10,2);
    });},

    _speaker(s, T) { this._make(s, 'speaker', T, g => {
      g.fillStyle(0x222222); g.fillRect(9,4,14,24);
      g.fillStyle(0x333333); g.fillRect(10,5,12,22);
      g.fillStyle(0x111111); g.fillCircle(16,12,5); g.fillCircle(16,22,4);
      g.fillStyle(0x555555); g.fillCircle(16,12,2); g.fillCircle(16,22,2);
      g.fillStyle(0x666666); g.fillRect(11,6,10,1);
    });},

    _game_console(s, T) { this._make(s, 'game_console', T, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(16,28,20,5);
      g.fillStyle(0xD99B45); g.fillRect(7,16,18,9);
      g.fillStyle(0xF0B35E); g.fillRect(7,16,18,3);
      g.fillStyle(0x7A5232); g.fillRect(9,22,14,2);
      g.fillStyle(0x4F86C6); g.fillRect(10,12,4,4); g.fillRect(18,12,4,4);
      g.fillStyle(0xFFF08A); g.fillRect(12,8,8,7);
      g.fillStyle(0xB84F4F); g.fillRect(14,10,4,2);
    });},

    _living_rug(s) { this._makeRect(s, 'living_rug', 256, 128, g => {
      g.fillStyle(0x000000,0.10); g.fillRoundedRect(6,8,244,112,8);
      g.fillStyle(0xB45F5F); g.fillRoundedRect(0,0,256,120,7);
      g.fillStyle(0xD5846E); g.fillRoundedRect(8,8,240,104,5);
      g.fillStyle(0xF0B47A); g.fillRoundedRect(23,22,210,76,4);
      g.fillStyle(0xB45F5F); for (let x = 36; x < 220; x += 32) g.fillRect(x,24,3,72);
      g.fillStyle(0xE29A72); for (let y = 34; y < 90; y += 18) g.fillRect(26,y,204,3);
      g.fillStyle(0xF7CC96,0.55); g.fillRect(42,30,34,14); g.fillRect(150,68,46,14);
      g.fillStyle(0x8F4A4A); g.fillRect(12,114,232,4);
    });},

    _living_sofa_set(s) { this._makeRect(s, 'living_sofa_set', 192, 96, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(92,84,172,18);
      g.fillStyle(0x8F5D4A); g.fillRoundedRect(18,38,142,38,6);
      g.fillStyle(0xA8755C); g.fillRoundedRect(22,32,132,30,6);
      g.fillStyle(0x6F4436); g.fillRect(25,70,126,5);
      g.fillStyle(0xB9876B); for (let x = 34; x <= 118; x += 28) g.fillRoundedRect(x,40,22,22,4);
      g.fillStyle(0xD97B76); g.fillRoundedRect(48,47,16,11,3); g.fillStyle(0xEBC06A); g.fillRoundedRect(78,46,16,11,3); g.fillStyle(0x78A6D8); g.fillRoundedRect(108,47,16,11,3);
      g.fillStyle(0x8F5D4A); g.fillRoundedRect(0,16,44,64,6);
      g.fillStyle(0xA8755C); g.fillRoundedRect(6,18,34,52,5);
      g.fillStyle(0x6F4436); g.fillRect(6,71,34,5);
      g.fillStyle(0xB9876B); g.fillRoundedRect(12,30,22,22,4);
      g.fillStyle(0xF3E0B8); g.fillRoundedRect(150,32,32,18,4);
      g.fillStyle(0xC08A54); g.fillRoundedRect(148,48,36,14,4);
      g.fillStyle(0x7A4D32); g.fillRect(153,62,4,12); g.fillRect(176,62,4,12);
    });},

    _living_tv_wall(s) { this._makeRect(s, 'living_tv_wall', 192, 112, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(96,104,166,14);
      g.fillStyle(0xD8C1A0); g.fillRect(18,2,156,58);
      g.fillStyle(0xC69A6A); g.fillRect(18,57,156,5);
      g.fillStyle(0x2C2F38); g.fillRoundedRect(58,8,76,46,3);
      g.fillStyle(0x151923); g.fillRect(63,13,66,34);
      g.fillStyle(0x3D89C9); g.fillRect(68,18,56,22);
      g.fillStyle(0x91D7FF,0.45); g.fillRect(71,20,30,4); g.fillRect(76,27,42,3);
      g.fillStyle(0x5D3F2E); g.fillRoundedRect(30,62,132,28,4);
      g.fillStyle(0xA86F45); g.fillRoundedRect(34,64,124,20,3);
      g.fillStyle(0xF1C36B); g.fillRect(54,68,18,6); g.fillRect(121,68,18,6);
      g.fillStyle(0x2A2A2A); g.fillRoundedRect(8,36,18,48,3); g.fillRoundedRect(166,36,18,48,3);
      g.fillStyle(0x111111); g.fillCircle(17,51,6); g.fillCircle(17,70,5); g.fillCircle(175,51,6); g.fillCircle(175,70,5);
      g.fillStyle(0xE8C15F); g.fillRoundedRect(82,72,28,12,3);
      g.fillStyle(0x5A3426); g.fillRect(88,75,16,3);
    });},

    _living_bookshelf_wall(s) { this._makeRect(s, 'living_bookshelf_wall', 224, 96, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(112,88,200,12);
      g.fillStyle(0x8A5A38); g.fillRoundedRect(4,4,216,78,4);
      g.fillStyle(0x6E422A); g.fillRect(10,29,204,4); g.fillRect(10,55,204,4);
      g.fillStyle(0xA9774C); for (let x = 36; x < 210; x += 36) g.fillRect(x,8,3,70);
      const colors = [0xC84F4F,0x4F86C6,0x69A764,0xE2B85C,0x9A6AC7,0xD7854A];
      for (let row = 0; row < 3; row++) {
        for (let i = 0; i < 24; i++) {
          const x = 14 + i * 8 + (row % 2) * 3;
          const y = 12 + row * 25;
          g.fillStyle(colors[(i + row) % colors.length]);
          g.fillRect(x,y,5,13);
          g.fillStyle(0xFFFFFF,0.22); g.fillRect(x,y,5,2);
        }
      }
      g.fillStyle(0xF3D37B); g.fillRoundedRect(14,70,36,10,2);
      g.fillStyle(0xEAD8B8); g.fillRoundedRect(166,68,42,12,2);
    });},

    _living_entry_set(s) { this._makeRect(s, 'living_entry_set', 160, 96, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(80,87,132,13);
      g.fillStyle(0x9B6A45); g.fillRoundedRect(12,34,58,30,4);
      g.fillStyle(0xC18A58); g.fillRect(16,38,22,20); g.fillRect(44,38,22,20);
      g.fillStyle(0x6D432B); g.fillRect(40,38,2,20); g.fillRect(25,48,6,3); g.fillRect(53,48,6,3);
      g.fillStyle(0xC97645); g.fillRoundedRect(76,56,68,20,5);
      g.fillStyle(0xE4A262); g.fillRoundedRect(82,60,56,10,3);
      g.fillStyle(0x333333); g.fillRect(94,18,10,34);
      g.fillStyle(0x222222); g.fillRoundedRect(84,8,30,18,3);
      g.fillStyle(0x5EA8E5); g.fillRect(89,12,20,8);
      g.fillStyle(0xF05A5A); g.fillCircle(104,12,2);
      g.fillStyle(0x5BA85C); g.fillCircle(130,38,11); g.fillCircle(121,31,8); g.fillCircle(140,31,8);
      g.fillStyle(0xB8643B); g.fillRect(122,62,18,14);
    });},

    _living_work_corner(s) { this._makeRect(s, 'living_work_corner', 160, 112, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(82,104,132,12);
      g.fillStyle(0x8B5A3C); g.fillRoundedRect(72,4,58,44,3);
      g.fillStyle(0xF3DFB6); g.fillRect(80,12,15,11); g.fillRect(101,12,15,11); g.fillRect(80,29,15,11); g.fillRect(101,29,15,11);
      g.fillStyle(0xE85D75); g.fillRect(86,12,3,3); g.fillStyle(0x4F86C6); g.fillRect(107,12,3,3); g.fillStyle(0x4AA96C); g.fillRect(86,29,3,3);
      g.fillStyle(0x8B5E3C); g.fillRoundedRect(18,58,116,22,4);
      g.fillStyle(0xB07A4D); g.fillRoundedRect(22,54,108,10,3);
      g.fillStyle(0x2C2F38); g.fillRect(42,34,36,24);
      g.fillStyle(0x69B7E8); g.fillRect(46,38,28,15);
      g.fillStyle(0xE9D6A8); g.fillRect(90,49,22,10);
      g.fillStyle(0x6C4630); g.fillRect(28,80,5,18); g.fillRect(118,80,5,18);
      g.fillStyle(0xA46B42); g.fillRoundedRect(58,78,34,18,5);
      g.fillStyle(0x784B32); g.fillRect(62,94,4,12); g.fillRect(84,94,4,12);
    });},

    _living_window_nook(s) { this._makeRect(s, 'living_window_nook', 192, 128, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(96,118,158,13);
      for (let i = 0; i < 4; i++) {
        const x = 18 + i * 38;
        g.fillStyle(0x8B6A48); g.fillRect(x,4,30,45);
        g.fillStyle(0xB89468); g.fillRect(x+2,6,26,4); g.fillRect(x+2,43,26,4); g.fillRect(x+2,6,4,41); g.fillRect(x+24,6,4,41);
        g.fillStyle(0xAEEBFF); g.fillRect(x+8,12,7,28); g.fillRect(x+17,12,7,28);
        g.fillStyle(0xFFFFFF,0.5); g.fillRect(x+9,13,12,3);
      }
      g.fillStyle(0xE8D2A8); g.fillRect(12,50,168,6);
      g.fillStyle(0xB89468); g.fillRect(18,56,156,4);
      g.fillStyle(0x9B6A45); g.fillRoundedRect(54,76,36,30,5);
      g.fillStyle(0xC89B77); g.fillRoundedRect(60,70,24,20,5);
      g.fillStyle(0x6C4630); g.fillRect(60,104,5,12); g.fillRect(80,104,5,12);
      g.fillStyle(0xB89468); g.fillRoundedRect(116,62,28,48,4);
      g.fillStyle(0xE4F8FF); g.fillRect(121,67,18,34);
      g.fillStyle(0xFFFFFF,0.6); g.fillRect(124,70,8,3);
      g.fillStyle(0x4F8C55); g.fillCircle(154,84,14); g.fillCircle(140,76,10); g.fillCircle(168,76,10);
      g.fillStyle(0xB8643B); g.fillRect(144,103,22,14);
    });},

    _career_u_table(s) { this._makeRect(s, 'career_u_table', 352, 288, g => {
      g.fillStyle(0x000000,0.14); g.fillEllipse(176,262,292,26);
      g.fillStyle(0x6A472F); g.fillRoundedRect(38,48,276,48,6);
      g.fillRoundedRect(38,48,54,188,6);
      g.fillRoundedRect(260,48,54,188,6);
      g.fillStyle(0x9A6841); g.fillRoundedRect(46,52,260,36,5);
      g.fillRoundedRect(46,56,38,170,5);
      g.fillRoundedRect(268,56,38,170,5);
      g.fillStyle(0xC08A54); g.fillRect(58,59,236,4); g.fillRect(58,77,236,3);
      g.fillRect(54,68,4,142); g.fillRect(72,68,3,142);
      g.fillRect(280,68,4,142); g.fillRect(296,68,3,142);
      g.fillStyle(0xEAD8B8); g.fillRoundedRect(122,108,108,86,8);
      g.fillStyle(0xD4B783); g.fillRoundedRect(130,116,92,70,5);
      g.lineStyle(2,0x8A6840,0.9); g.strokeRoundedRect(130,116,92,70,5);
      g.fillStyle(0xE65E5E,0.35); g.fillCircle(156,144,20);
      g.fillStyle(0x5EB8E6,0.35); g.fillCircle(196,144,20);
      g.fillStyle(0xE6C85E,0.35); g.fillCircle(176,168,20);
      g.lineStyle(3,0xF4D56A,0.55); g.beginPath(); g.moveTo(84,142); g.lineTo(132,148); g.lineTo(176,150); g.lineTo(220,148); g.lineTo(268,142); g.strokePath();
      g.fillStyle(0xF6E6B8); g.fillRect(58,106,44,26); g.fillRect(250,106,44,26); g.fillRect(150,62,52,20);
      g.fillStyle(0xE6C85E); g.fillRect(63,111,34,3); g.fillStyle(0x5EB8E6); g.fillRect(255,111,34,3); g.fillStyle(0xE65E5E); g.fillRect(155,67,42,3);
      g.fillStyle(0x5C3A27); g.fillRect(54,222,8,34); g.fillRect(78,222,8,34); g.fillRect(266,222,8,34); g.fillRect(292,222,8,34);
    });},

    _career_whiteboard_wall(s) { this._makeRect(s, 'career_whiteboard_wall', 384, 112, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(192,104,326,12);
      g.fillStyle(0xD9C6A3); g.fillRect(14,0,356,22);
      g.fillStyle(0xF7F2E6); g.fillRoundedRect(30,16,324,64,5);
      g.fillStyle(0xB7C1C8); g.fillRect(30,16,324,4); g.fillRect(30,76,324,4); g.fillRect(30,16,4,64); g.fillRect(350,16,4,64);
      g.lineStyle(3,0xE65E5E,0.8); g.strokeCircle(112,46,18);
      g.lineStyle(3,0x5EB8E6,0.8); g.strokeCircle(160,46,18);
      g.lineStyle(3,0xE6C85E,0.8); g.strokeCircle(136,66,18);
      g.lineStyle(2,0x6A8A9A,0.8); g.beginPath(); g.moveTo(208,30); g.lineTo(246,30); g.lineTo(246,62); g.lineTo(286,62); g.strokePath();
      g.fillStyle(0x5E9E65); g.fillRect(214,36,28,8); g.fillStyle(0xD96A5E); g.fillRect(252,68,32,8);
      g.fillStyle(0x333333,0.55); g.fillRect(46,88,292,5);
      g.fillStyle(0xF2D66B); g.fillRect(68,84,36,12); g.fillStyle(0x8BD45A); g.fillRect(284,84,36,12);
    });},

    _career_file_wall(s) { this._makeRect(s, 'career_file_wall', 128, 192, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(64,184,102,12);
      g.fillStyle(0x7A5538); g.fillRoundedRect(10,8,108,164,5);
      g.fillStyle(0x9A6B45); g.fillRoundedRect(16,14,96,152,4);
      const colors = [0xE65E5E,0x5EB8E6,0xE6C85E,0x6BCB77];
      for (let row = 0; row < 4; row++) {
        g.fillStyle(0x6A472F); g.fillRect(20,42 + row * 32,88,3);
        for (let i = 0; i < 8; i++) {
          const x = 24 + i * 10;
          const y = 20 + row * 32;
          g.fillStyle(colors[(i + row) % colors.length]);
          g.fillRect(x,y,7,18);
          g.fillStyle(0xFFFFFF,0.25); g.fillRect(x,y,7,2);
        }
      }
      g.fillStyle(0xF2E3B5); g.fillRoundedRect(24,150,80,12,2);
      g.fillStyle(0x6A472F); g.fillRect(58,166,12,12);
    });},

    _career_entry_rug(s) { this._makeRect(s, 'career_entry_rug', 192, 96, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(96,82,160,12);
      g.fillStyle(0xB65A4A); g.fillRoundedRect(10,16,172,58,8);
      g.fillStyle(0xE08A68); g.fillRoundedRect(18,24,156,42,6);
      g.fillStyle(0xF1C36B); g.fillRoundedRect(34,34,124,22,4);
      g.fillStyle(0xB65A4A); for (let x = 48; x <= 144; x += 24) g.fillRect(x,36,3,18);
      g.lineStyle(3,0x6A472F,0.65); g.beginPath(); g.moveTo(58,46); g.lineTo(82,40); g.lineTo(75,52); g.lineTo(102,44); g.lineTo(96,56); g.lineTo(132,42); g.strokePath();
    });},

    _cn_classroom_floor(s, T) { this._make(s, 'cn_classroom_floor', T, g => {
      g.fillStyle(0xC99A64); g.fillRect(0,0,T,T);
      g.fillStyle(0xB9824F); g.fillRect(0,0,T,1); g.fillRect(0,15,T,1); g.fillRect(0,30,T,2);
      g.fillStyle(0xD4AA74,0.45); g.fillRect(2,5,12,1); g.fillRect(16,8,11,1); g.fillRect(6,21,9,1); g.fillRect(20,26,7,1);
      g.fillStyle(0xAA7444,0.24); g.fillCircle(23,11,2); g.fillCircle(8,25,2);
    });},

    _cn_classroom_wall(s, T) { this._make(s, 'cn_classroom_wall', T, g => {
      g.fillStyle(0xF2E7D0); g.fillRect(0,0,T,T);
      g.fillStyle(0xFFF4DC); g.fillRect(0,0,T,10);
      g.fillStyle(0xDCC8A8); g.fillRect(0,24,T,4);
      g.fillStyle(0xC6A77A); g.fillRect(0,28,T,4);
      g.fillStyle(0xE3D5BD,0.55); g.fillRect(3,13,10,2); g.fillRect(18,16,9,2);
    });},

    _cn_front_blackboard(s) { this._makeRect(s, 'cn_front_blackboard', 448, 112, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(224,105,390,14);
      g.fillStyle(0xD8C3A0); g.fillRoundedRect(0,0,448,104,5);
      g.fillStyle(0xC9A56D); g.fillRect(0,96,448,8);
      g.fillStyle(0xB82424); g.fillRect(204,8,40,18);
      g.fillStyle(0xF5D45E); g.fillCircle(213,14,4); g.fillRect(213,14,9,2);
      g.fillStyle(0x385B3E); g.fillRoundedRect(58,28,332,58,4);
      g.fillStyle(0x2D4B35); g.fillRect(64,34,320,46);
      g.lineStyle(2,0xA7D6A3,0.65); g.strokeRoundedRect(64,34,320,46,2);
      g.fillStyle(0xDDF0D2); g.fillRect(88,44,62,3); g.fillRect(92,55,34,3); g.fillRect(170,44,52,3); g.fillRect(249,44,74,3); g.fillRect(256,58,44,3);
      g.fillStyle(0xF6EBD0); g.fillRect(74,85,300,5);
      g.fillStyle(0xF3F3E8); g.fillRect(110,88,22,3); g.fillRect(318,88,18,3);
      g.fillStyle(0xE8D8B5); g.fillRoundedRect(22,34,28,42,3); g.fillRoundedRect(398,34,28,42,3);
      g.fillStyle(0xC94D42); g.fillRect(28,42,16,6); g.fillStyle(0x4D86C8); g.fillRect(404,42,16,6);
      g.fillStyle(0x6C4A32); g.fillRect(28,54,16,3); g.fillRect(404,54,16,3);
    });},

    _cn_podium(s) { this._makeRect(s, 'cn_podium', 160, 96, g => {
      g.fillStyle(0x000000,0.14); g.fillEllipse(80,86,132,16);
      g.fillStyle(0x8C5B38); g.fillRoundedRect(28,32,104,40,4);
      g.fillStyle(0xB47A4C); g.fillRoundedRect(22,22,116,20,4);
      g.fillStyle(0xD29A5F); g.fillRect(28,25,104,5);
      g.fillStyle(0x6E4128); g.fillRect(34,42,92,4); g.fillRect(44,72,8,14); g.fillRect(108,72,8,14);
      g.fillStyle(0xF6E7B5); g.fillRect(56,16,28,10);
      g.fillStyle(0xE8D6A4); g.fillRect(88,18,20,7);
      g.fillStyle(0x3A3A3A); g.fillRect(104,10,5,16); g.fillCircle(106,8,5);
      g.fillStyle(0xD64B41); g.fillRect(68,48,24,10);
      g.fillStyle(0xF6D45B); g.fillRect(72,51,16,2);
    });},

    _cn_student_rows(s) { this._makeRect(s, 'cn_student_rows', 416, 288, g => {
      g.fillStyle(0x000000,0.08); g.fillEllipse(208,272,360,20);
      const xs = [52, 176, 300];
      const ys = [28, 92, 156, 220];
      ys.forEach((y, row) => {
        xs.forEach((x, col) => {
          const tint = (row + col) % 2 === 0 ? 0xA66A3D : 0xB47A45;
          g.fillStyle(0x000000,0.10); g.fillEllipse(x+32,y+49,72,9);
          g.fillStyle(tint); g.fillRoundedRect(x,y+8,64,24,4);
          g.fillStyle(0xD1A06A); g.fillRect(x+5,y+11,54,5);
          g.fillStyle(0x704529); g.fillRect(x+8,y+32,5,18); g.fillRect(x+51,y+32,5,18);
          g.fillStyle(0xF4E8C8); g.fillRect(x+12,y+15,18,8);
          if (row === 1 && col === 1) {
            g.fillStyle(0xFFE37B); g.fillRoundedRect(x+34,y+13,18,12,3);
            g.fillStyle(0x8A5A2C); g.fillRect(x+37,y+17,12,2);
          }
          g.fillStyle(0x5F6F82); g.fillRoundedRect(x+14,y+44,36,18,4);
          g.fillStyle(0xDCE8F3); g.fillRect(x+18,y+44,28,5);
          g.fillStyle(0x3B4A58); g.fillRect(x+18,y+62,5,11); g.fillRect(x+41,y+62,5,11);
        });
      });
      g.fillStyle(0xEFE0BB,0.55); g.fillRect(124,0,5,260); g.fillRect(248,0,5,260);
    });},

    _cn_left_grammar_posters(s) { this._makeRect(s, 'cn_left_grammar_posters', 96, 192, g => {
      g.fillStyle(0x000000,0.08); g.fillRoundedRect(8,8,78,172,4);
      g.fillStyle(0xEBD6AA); g.fillRoundedRect(4,4,80,172,4);
      g.fillStyle(0xB54A3A); g.fillRect(14,16,60,14);
      g.fillStyle(0xF8F0D5); g.fillRect(14,42,60,24); g.fillRect(14,78,60,24); g.fillRect(14,114,60,24);
      g.fillStyle(0x2E5D88); g.fillRect(20,49,24,3); g.fillRect(20,85,30,3); g.fillRect(20,121,27,3);
      g.fillStyle(0x8A5A32); g.fillRect(20,56,44,2); g.fillRect(20,92,42,2); g.fillRect(20,128,40,2);
      g.fillStyle(0xD94D4D); g.fillCircle(64,52,4); g.fillStyle(0x4C8ED9); g.fillCircle(64,88,4); g.fillStyle(0x58A65B); g.fillCircle(64,124,4);
    });},

    _cn_right_grammar_posters(s) { this._makeRect(s, 'cn_right_grammar_posters', 96, 192, g => {
      g.fillStyle(0x000000,0.08); g.fillRoundedRect(10,8,78,172,4);
      g.fillStyle(0xEBD6AA); g.fillRoundedRect(12,4,80,172,4);
      g.fillStyle(0x3D7B61); g.fillRect(22,16,60,14);
      g.fillStyle(0xF8F0D5); g.fillRoundedRect(23,45,58,22,3); g.fillRoundedRect(23,83,58,22,3); g.fillRoundedRect(23,121,58,22,3);
      g.fillStyle(0x2E5D88); g.fillRect(32,52,30,3); g.fillRect(32,90,24,3); g.fillRect(32,128,21,3);
      g.fillStyle(0xD9A13F); g.fillRect(63,48,8,12); g.fillStyle(0xC95353); g.fillCircle(68,94,6); g.fillStyle(0x6C5CA8); g.fillRect(63,124,10,10);
    });},

    _cn_back_notice_board(s) { this._makeRect(s, 'cn_back_notice_board', 320, 96, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(160,88,260,13);
      g.fillStyle(0x9C6A3F); g.fillRoundedRect(8,8,304,70,5);
      g.fillStyle(0xD7B06F); g.fillRoundedRect(16,16,288,54,3);
      g.fillStyle(0xC74D42); g.fillRect(32,24,64,12);
      g.fillStyle(0xF6E8C9); g.fillRect(112,24,42,30); g.fillRect(166,24,42,30); g.fillRect(220,24,42,30);
      g.fillStyle(0x4E84C4); g.fillRect(118,31,28,3); g.fillStyle(0x6B4B2F); g.fillRect(118,40,24,2); g.fillRect(172,34,24,2); g.fillRect(226,34,26,2);
      g.fillStyle(0xE9C15B); g.fillCircle(286,22,4); g.fillCircle(28,62,4);
    });},

    _cn_homework_corner(s) { this._makeRect(s, 'cn_homework_corner', 128, 96, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(66,86,98,12);
      g.fillStyle(0x8C5B38); g.fillRoundedRect(24,40,78,30,4);
      g.fillStyle(0xB97D4C); g.fillRoundedRect(20,32,86,14,3);
      g.fillStyle(0xF4E8C8); g.fillRect(34,22,28,14); g.fillRect(64,18,26,18);
      g.fillStyle(0x4D88C7); g.fillRect(37,27,16,2); g.fillStyle(0xB94A41); g.fillRect(68,24,14,2);
      g.fillStyle(0x6E4128); g.fillRect(30,70,5,14); g.fillRect(91,70,5,14);
      g.fillStyle(0xD5A14F); g.fillRect(82,48,12,8);
    });},

    _cn_sentence_basket(s, O) { this._make(s, 'cn_sentence_basket', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xA96D3B); g.fillRoundedRect(8,22,32,17,4);
      g.fillStyle(0xC88B4C); g.fillRect(10,24,28,4);
      g.fillStyle(0xF5E9C8); g.fillRect(12,10,22,12); g.fillRect(17,7,20,13);
      g.fillStyle(0x4C83C2); g.fillRect(15,14,12,2); g.fillStyle(0x9A6A3C); g.fillRect(15,18,16,1);
    });},

    _cn_antecedent_desk(s, O) { this._make(s, 'cn_antecedent_desk', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,34,7);
      g.fillStyle(0xA66A3D); g.fillRoundedRect(7,19,34,14,3);
      g.fillStyle(0xD1A06A); g.fillRect(10,22,28,4);
      g.fillStyle(0x704529); g.fillRect(12,33,4,10); g.fillRect(32,33,4,10);
      g.fillStyle(0xFFE37B); g.fillRoundedRect(16,10,17,13,3);
      g.fillStyle(0x8A5A2C); g.fillRect(18,15,13,2);
      g.fillStyle(0xFFF4A8,0.55); g.fillCircle(24,17,17);
    });},

    _cn_clause_label(s, O) { this._make(s, 'cn_clause_label', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,42,28,6);
      g.fillStyle(0xC8483E); g.fillRoundedRect(10,13,28,22,3);
      g.fillStyle(0xF9E0BA); g.fillRect(14,18,20,5); g.fillRect(14,27,14,3);
      g.fillStyle(0x8F2E28); g.fillRect(10,33,28,3);
    });},

    _cn_comma_card(s, O) { this._make(s, 'cn_comma_card', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,42,28,6);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(9,10,30,27,3);
      g.lineStyle(2,0xD0A35F); g.strokeRoundedRect(9,10,30,27,3);
      g.fillStyle(0x2E5D88); g.fillRect(16,18,16,3);
      g.fillStyle(0xC84B42); g.fillRect(23,25,4,7); g.fillRect(21,31,4,4);
    });},

    _cn_prep_track(s, O) { this._make(s, 'cn_prep_track', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,42,34,6);
      for (let i = 0; i < 4; i++) {
        g.fillStyle(i % 2 === 0 ? 0x7E8796 : 0x9AA3AF);
        g.fillRect(8 + i * 7, 31 - i * 5, 28, 6);
        g.fillStyle(0xE8EEF4,0.45); g.fillRect(10 + i * 7, 32 - i * 5, 18, 1);
      }
      g.fillStyle(0xD94A42); g.fillRect(11,29,8,5);
      g.fillStyle(0x3E74B8); g.fillRect(29,17,8,5);
    });},

    _rc_main_clause_podium(s, O) { this._make(s, 'rc_main_clause_podium', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0x8B5A32); g.fillRoundedRect(10,28,28,12,3);
      g.fillStyle(0xA66A3D); g.fillRoundedRect(8,18,32,14,3);
      g.fillStyle(0x2E4A62); g.fillRect(12,8,24,12);
      g.fillStyle(0xF8F0D5); g.fillRect(14,12,20,2); g.fillRect(14,16,16,2);
      g.fillStyle(0xE85D75); g.fillRect(14,10,8,2);
    });},

    _rc_pronoun_rack(s, O) { this._make(s, 'rc_pronoun_rack', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,28,7);
      g.fillStyle(0x704529); g.fillRect(18,8,4,32);
      g.fillStyle(0x4F86C6); g.fillRoundedRect(8,10,18,8,2);
      g.fillStyle(0xF8F0D5); g.fillRect(10,13,12,2);
      g.fillStyle(0xE85D75); g.fillRoundedRect(8,20,18,8,2);
      g.fillStyle(0xF8F0D5); g.fillRect(10,23,10,2);
      g.fillStyle(0x4AA96C); g.fillRoundedRect(8,30,18,8,2);
      g.fillStyle(0xF8F0D5); g.fillRect(10,33,8,2);
    });},

    _rc_adverb_signs(s, O) { this._make(s, 'rc_adverb_signs', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,28,7);
      g.fillStyle(0xD94A42); g.fillRoundedRect(8,8,32,9,2);
      g.fillStyle(0xF8F0D5); g.fillRect(12,11,18,2);
      g.fillStyle(0x3E74B8); g.fillRoundedRect(8,19,32,9,2);
      g.fillStyle(0xF8F0D5); g.fillRect(12,22,16,2);
      g.fillStyle(0x4AA96C); g.fillRoundedRect(8,30,32,9,2);
      g.fillStyle(0xF8F0D5); g.fillRect(12,33,14,2);
    });},

    _rc_that_which_quiz(s, O) { this._make(s, 'rc_that_which_quiz', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,30,7);
      g.fillStyle(0x2E4A62); g.fillRoundedRect(6,8,36,28,4);
      g.fillStyle(0x4AA96C); g.fillRect(8,12,15,10);
      g.fillStyle(0x7E8796); g.fillRect(25,12,15,10);
      g.fillStyle(0xF8F0D5); g.fillRect(10,16,8,2); g.fillRect(27,16,8,2);
      g.fillStyle(0xF2C14E); g.fillCircle(24,30,5);
      g.fillStyle(0x2E4A62); g.fillRect(23,28,2,5); g.fillRect(21,30,6,2);
    });},

    _rc_eraser_tray(s, O) { this._make(s, 'rc_eraser_tray', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,28,7);
      g.fillStyle(0x8B7355); g.fillRoundedRect(8,28,32,10,3);
      g.fillStyle(0xE85D75); g.fillRoundedRect(14,14,20,14,3);
      g.fillStyle(0xF8F0D5); g.fillRect(16,18,16,4);
      g.fillStyle(0xCCCCCC,0.7); g.fillCircle(12,32,3); g.fillCircle(18,34,2); g.fillCircle(28,33,3);
    });},

    _pc_core_structure(s, O) { this._make(s, 'pc_core_structure', O, g => {
      g.fillStyle(0x000000,0.14); g.fillEllipse(24,43,34,7);
      g.fillStyle(0xA66A3D); g.fillRoundedRect(6,16,36,18,4);
      g.fillStyle(0xD1A06A); g.fillRect(8,18,32,3);
      g.fillStyle(0x704529); g.fillRect(10,34,4,8); g.fillRect(34,34,4,8);
      g.fillStyle(0xE85D75); g.fillRect(10,8,10,10);
      g.fillStyle(0xF8F0D5); g.fillRect(12,10,6,2); g.fillRect(12,14,4,2);
      g.fillStyle(0x4F86C6); g.fillRect(20,8,8,10);
      g.fillStyle(0xF8F0D5); g.fillRect(22,10,4,2);
      g.fillStyle(0x4AA96C); g.fillRect(28,6,14,14);
      g.fillStyle(0xF8F0D5); g.fillRect(30,10,6,2); g.fillRect(30,14,8,2);
      g.fillStyle(0xF2C14E,0.5); g.fillCircle(24,14,20);
    });},

    _pc_be_verbs(s, O) { this._make(s, 'pc_be_verbs', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,30,7);
      g.fillStyle(0xEBD6AA); g.fillRoundedRect(6,8,36,30,4);
      g.lineStyle(2,0xB54A3A); g.strokeRoundedRect(6,8,36,30,4);
      g.fillStyle(0xB54A3A); g.fillRect(12,12,24,8);
      g.fillStyle(0xF8F0D5); g.fillRect(10,24,10,4); g.fillRect(24,24,14,4); g.fillRect(10,30,28,4);
      g.fillStyle(0x4F86C6); g.fillRect(14,25,4,2); g.fillRect(28,25,6,2); g.fillRect(14,31,10,2);
      g.fillStyle(0xF2C14E,0.5); g.fillCircle(24,22,18);
    });},

    _pc_ing_rules(s, O) { this._make(s, 'pc_ing_rules', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,30,7);
      g.fillStyle(0xEBD6AA); g.fillRoundedRect(6,8,36,30,4);
      g.lineStyle(2,0x3D7B61); g.strokeRoundedRect(6,8,36,30,4);
      g.fillStyle(0x3D7B61); g.fillRect(10,12,28,8);
      g.fillStyle(0xF8F0D5); g.fillRect(10,24,28,3); g.fillRect(10,28,28,3); g.fillRect(10,32,28,3);
      g.fillStyle(0xE85D75); g.fillCircle(36,10,4);
      g.fillStyle(0x4AA96C); g.fillCircle(12,40,3);
    });},

    _pc_signal_words(s, O) { this._make(s, 'pc_signal_words', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,30,7);
      g.fillStyle(0xDCE8F3); g.fillRoundedRect(8,6,32,32,6);
      g.fillStyle(0x3B4A58); g.fillRoundedRect(10,8,28,28,5);
      g.fillStyle(0xFFFFFF); g.fillCircle(24,22,10);
      g.fillStyle(0x4488EE); g.fillCircle(24,22,8);
      g.fillStyle(0xFFFFFF,0.6); g.fillCircle(21,19,3);
      g.fillStyle(0x333); g.fillRect(23,10,2,6); g.fillRect(23,28,2,6); g.fillRect(12,21,6,2); g.fillRect(30,21,6,2);
      g.fillRect(23,21,6,2); g.fillRect(23,21,2,6);
      g.fillStyle(0xF2C14E); g.fillCircle(24,22,3);
    });},

    _pc_sentence_types(s, O) { this._make(s, 'pc_sentence_types', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xA66A3D); g.fillRoundedRect(6,16,36,18,3);
      g.fillStyle(0xD1A06A); g.fillRect(9,19,30,3);
      g.fillStyle(0x704529); g.fillRect(10,34,4,8); g.fillRect(34,34,4,8);
      g.fillStyle(0xF4E8C8); g.fillRect(10,22,10,6); g.fillRect(22,22,10,6);
      g.fillStyle(0xC8483E); g.fillRect(12,24,6,2);
      g.fillStyle(0x4F86C6); g.fillRect(24,24,6,2);
      g.fillStyle(0x58A65B); g.fillRoundedRect(14,6,20,12,3);
      g.fillStyle(0xF8F0D5); g.fillRect(17,9,14,2); g.fillRect(17,13,10,2);
    });},

    _pc_tense_compare(s, O) { this._make(s, 'pc_tense_compare', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(6,8,36,28,4);
      g.lineStyle(2,0x8B5A3C); g.strokeRoundedRect(6,8,36,28,4);
      g.fillStyle(0xC8483E); g.fillRect(10,12,12,10);
      g.fillStyle(0x4F86C6); g.fillRect(26,12,12,10);
      g.fillStyle(0xF8F0D5); g.fillRect(12,15,8,2); g.fillRect(28,15,8,2);
      g.fillStyle(0x333); g.fillRect(10,26,28,2); g.fillRect(10,30,28,2);
      g.fillStyle(0x8B5A3C); g.fillRect(23,8,2,28);
    });},

    _pc_non_action(s, O) { this._make(s, 'pc_non_action', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,28,7);
      g.fillStyle(0xEEEEEE); g.fillRoundedRect(8,10,32,26,4);
      g.lineStyle(2,0x999999); g.strokeRoundedRect(8,10,32,26,4);
      g.fillStyle(0xCC3333); g.fillCircle(24,20,8);
      g.fillStyle(0xFFFFFF); g.fillRect(18,19,12,2);
      g.fillStyle(0x999999); g.fillRect(12,30,24,3);
    });},

    _pc_practice_basket(s, O) { this._make(s, 'pc_practice_basket', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xA96D3B); g.fillRoundedRect(6,20,36,18,4);
      g.fillStyle(0xC88B4C); g.fillRect(8,22,32,4);
      g.fillStyle(0xF5E9C8); g.fillRect(10,8,12,12); g.fillRect(22,6,16,14);
      g.fillStyle(0xE85D75); g.fillRect(12,12,6,2);
      g.fillStyle(0x4F86C6); g.fillRect(26,10,8,2); g.fillRect(26,14,10,2);
      g.fillStyle(0x4AA96C); g.fillRect(10,16,6,2);
      g.fillStyle(0xF2C14E); g.fillCircle(36,8,4);
    });},

    _pc_progress_clock(s) { this._makeRect(s, 'pc_progress_clock', 96, 96, g => {
      g.fillStyle(0x000000,0.10); g.fillEllipse(48,88,72,10);
      g.fillStyle(0x8B5A3C); g.fillRoundedRect(10,8,76,72,6);
      g.fillStyle(0xB98254); g.fillRect(10,8,76,6);
      g.fillStyle(0xF6EBD0); g.fillCircle(48,44,30);
      g.fillStyle(0xE4D5B8); g.fillCircle(48,44,26);
      g.lineStyle(2,0x333); g.strokeCircle(48,44,28);
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI / 6) - Math.PI/2;
        const x1 = 48 + Math.cos(angle) * 24;
        const y1 = 44 + Math.sin(angle) * 24;
        const x2 = 48 + Math.cos(angle) * 26;
        const y2 = 44 + Math.sin(angle) * 26;
        g.lineStyle(i%3===0?3:1,0x333); g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.strokePath();
      }
      g.fillStyle(0x333); g.fillCircle(48,44,3);
      g.lineStyle(3,0xC8483E); g.beginPath(); g.moveTo(48,44); g.lineTo(48,24); g.strokePath();
      g.lineStyle(3,0x333); g.beginPath(); g.moveTo(48,44); g.lineTo(62,44); g.strokePath();
      g.fillStyle(0xE85D75,0.2); g.beginPath(); g.arc(48,44,20,-Math.PI/2,0); g.lineTo(48,44); g.closePath(); g.fillPath();
    });},

    _pp_result_stamp(s, O) { this._make(s, 'pp_result_stamp', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,34,7);
      g.fillStyle(0xA66A3D); g.fillRoundedRect(7,24,34,12,3);
      g.fillStyle(0x704529); g.fillRect(12,36,4,7); g.fillRect(32,36,4,7);
      g.fillStyle(0xF7E8C6); g.fillRoundedRect(10,8,28,18,3);
      g.lineStyle(2,0xC8483E); g.strokeRoundedRect(10,8,28,18,3);
      g.fillStyle(0xC8483E); g.fillRect(14,13,20,3); g.fillRect(17,19,14,2);
      g.fillStyle(0xF2C14E,0.45); g.fillCircle(24,18,18);
    });},

    _pp_have_has_gate(s, O) { this._make(s, 'pp_have_has_gate', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0x7E8796); g.fillRect(8,10,6,28); g.fillRect(34,10,6,28);
      g.fillStyle(0x9AA3AF); g.fillRect(10,10,4,28); g.fillRect(34,10,4,28);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(14,8,20,12,3);
      g.lineStyle(2,0x4F86C6); g.strokeRoundedRect(14,8,20,12,3);
      g.fillStyle(0x4F86C6); g.fillRect(17,12,6,2); g.fillRect(25,12,6,2); g.fillRect(17,16,14,2);
      g.fillStyle(0x4AA96C); g.fillRect(15,28,8,8);
      g.fillStyle(0xE85D75); g.fillRect(25,28,8,8);
    });},

    _pp_done_machine(s, O) { this._make(s, 'pp_done_machine', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,34,7);
      g.fillStyle(0x5D6B7A); g.fillRoundedRect(8,14,32,22,4);
      g.fillStyle(0x7E8796); g.fillRect(10,16,28,5);
      g.fillStyle(0xF6E8C9); g.fillRect(12,24,10,7); g.fillRect(26,24,10,7);
      g.fillStyle(0x3D7B61); g.fillRect(14,26,6,2); g.fillRect(28,26,6,2);
      g.fillStyle(0xF2C14E); g.fillCircle(36,12,4);
      g.fillStyle(0xC8483E); g.fillCircle(12,12,4);
      g.fillStyle(0x4F86C6); g.fillRoundedRect(18,5,12,9,3);
    });},

    _pp_signal_cards(s, O) { this._make(s, 'pp_signal_cards', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      const cards = [
        [8,11,0xF2C14E],
        [18,7,0x4F86C6],
        [28,13,0xE85D75]
      ];
      cards.forEach(([x,y,c]) => {
        g.fillStyle(0xF6E8C9); g.fillRoundedRect(x,y,12,18,2);
        g.lineStyle(2,c); g.strokeRoundedRect(x,y,12,18,2);
        g.fillStyle(c); g.fillRect(x+3,y+5,6,2); g.fillRect(x+3,y+10,6,2);
      });
      g.fillStyle(0x4AA96C,0.35); g.fillCircle(24,22,18);
    });},

    _pp_experience_wall(s, O) { this._make(s, 'pp_experience_wall', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xEBD6AA); g.fillRoundedRect(7,8,34,28,4);
      g.lineStyle(2,0x8B5A3C); g.strokeRoundedRect(7,8,34,28,4);
      g.fillStyle(0x4F86C6); g.fillRect(12,14,8,8); g.fillRect(28,14,8,8);
      g.fillStyle(0xF2C14E); g.fillCircle(16,18,3); g.fillCircle(32,18,3);
      g.fillStyle(0x3D7B61); g.fillRect(12,27,24,3);
      g.fillStyle(0xC8483E); g.fillRect(14,31,20,2);
    });},

    _pp_for_since_ruler(s, O) { this._make(s, 'pp_for_since_ruler', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,34,7);
      g.fillStyle(0xB98254); g.fillRoundedRect(6,21,36,10,3);
      g.fillStyle(0xF6E8C9); g.fillRect(8,23,32,4);
      for (let i = 0; i < 7; i++) {
        g.fillStyle(0x5A3A24); g.fillRect(10 + i * 5,23,1,i % 2 === 0 ? 7 : 4);
      }
      g.fillStyle(0x4F86C6); g.fillCircle(10,19,4);
      g.fillStyle(0xE85D75); g.fillCircle(38,19,4);
      g.lineStyle(2,0x4AA96C); g.beginPath(); g.moveTo(10,19); g.lineTo(38,19); g.strokePath();
    });},

    _pp_tense_compare(s, O) { this._make(s, 'pp_tense_compare', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(6,8,36,28,4);
      g.lineStyle(2,0x8B5A3C); g.strokeRoundedRect(6,8,36,28,4);
      g.fillStyle(0x4AA96C); g.fillRect(10,12,12,18);
      g.fillStyle(0x7E8796); g.fillRect(26,12,12,18);
      g.fillStyle(0xF8F0D5); g.fillRect(12,16,8,2); g.fillRect(28,16,8,2);
      g.fillStyle(0xF8F0D5); g.fillRect(12,24,8,2); g.fillRect(28,24,8,2);
      g.fillStyle(0x8B5A3C); g.fillRect(23,8,2,28);
    });},

    _pp_sentence_flips(s, O) { this._make(s, 'pp_sentence_flips', O, g => {
      g.fillStyle(0x000000,0.12); g.fillEllipse(24,43,32,7);
      g.fillStyle(0xA66A3D); g.fillRoundedRect(6,17,36,17,3);
      g.fillStyle(0xD1A06A); g.fillRect(9,20,30,3);
      g.fillStyle(0x704529); g.fillRect(10,34,4,8); g.fillRect(34,34,4,8);
      g.fillStyle(0x4AA96C); g.fillRoundedRect(9,9,9,10,2);
      g.fillStyle(0xE85D75); g.fillRoundedRect(19,7,10,12,2);
      g.fillStyle(0x4F86C6); g.fillRoundedRect(30,9,9,10,2);
      g.fillStyle(0xF8F0D5); g.fillRect(11,13,5,2); g.fillRect(21,12,6,2); g.fillRect(32,13,5,2);
    });},

    _interaction_marker(s) { this._make(s, 'interaction_marker', 32, g => {
      g.fillStyle(0x000000,0.18); g.fillEllipse(16,28,14,4);
      g.fillStyle(0xFFF4B8); g.fillCircle(16,13,9);
      g.fillStyle(0xF2C14E); g.fillCircle(16,13,7);
      g.fillStyle(0xFFFFFF,0.5); g.fillCircle(13,10,3);
      g.fillStyle(0x7A4D12); g.fillRect(15,7,2,9);
      g.fillRect(15,18,2,2);
      g.fillStyle(0xFFF4B8); g.fillRect(12,23,8,2);
    });},

    // --- 概念物品 (48x48) ---
    _obj_bookstack(s, O) { this._make(s, 'obj_bookstack', O, g => {
      g.fillStyle(0x000000,0.15); g.fillEllipse(24,O-3,30,7);
      [{c:0x8B4513,x:4,y:34,w:38,h:7},{c:0xA0522D,x:8,y:26,w:32,h:7},{c:0x654321,x:2,y:18,w:36,h:6},{c:0x8B6914,x:6,y:10,w:28,h:6},{c:0x9B7B24,x:10,y:4,w:22,h:5}].forEach(b=>{g.fillStyle(b.c);g.fillRect(b.x,b.y,b.w,b.h);g.fillStyle(0xFFFFFF,0.2);g.fillRect(b.x,b.y,b.w,2);g.fillStyle(0x000000,0.1);g.fillRect(b.x+2,b.y+2,b.w-4,1);});
      g.fillStyle(0x00D4FF); g.fillRect(21,-4,3,3); g.fillRect(24,-7,3,3); g.fillRect(24,-10,3,3); g.fillRect(21,-13,3,3); g.fillRect(21,-16,3,3); g.fillRect(22,-2,2,2);
    });},

    _obj_military(s, O) { this._make(s, 'obj_military', O, g => {
      g.fillStyle(0x000000,0.15); g.fillEllipse(24,O-3,26,7);
      g.fillStyle(0x333344); g.fillRect(18,34,6,10); g.fillRect(28,34,6,10);
      g.fillStyle(0x222233); g.fillRect(17,42,8,3); g.fillRect(27,42,8,3);
      g.fillStyle(0x228B22); g.fillRect(16,18,20,18);
      g.fillStyle(0x1A1A1A); g.fillRect(16,32,20,3);
      g.fillStyle(0xDDAA22); g.fillRect(23,32,4,3);
      g.fillStyle(0x228B22); g.fillRect(10,20,6,14); g.fillRect(36,20,6,14);
      g.fillStyle(0xF5C6A5); g.fillRect(10,33,6,3); g.fillRect(36,33,6,3);
      g.fillStyle(0xF5C6A5); g.fillRect(20,6,16,14); g.fillRect(19,8,18,10);
      g.fillStyle(0x332211); g.fillRect(18,4,20,5); g.fillRect(18,6,4,6); g.fillRect(34,6,4,6);
      g.fillStyle(0x1A6B12); g.fillRect(18,2,20,6); g.fillRect(16,4,4,4); g.fillRect(36,4,4,4);
      g.fillStyle(0x114411); g.fillRect(18,7,20,2);
      g.fillStyle(0x222); g.fillRect(23,12,3,3); g.fillRect(32,12,3,3);
      g.fillStyle(0xFFFFFF); g.fillRect(24,12,1,1); g.fillRect(33,12,1,1);
      g.fillStyle(0xCC8888); g.fillRect(27,17,4,1);
    });},

    _obj_vortex(s, O) { this._make(s, 'obj_vortex', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,34,8);
      g.fillStyle(0x2244AA); g.fillCircle(24,24,18);
      g.fillStyle(0x3366CC); g.fillCircle(24,24,14);
      g.fillStyle(0x4488EE); g.fillCircle(24,24,10);
      g.fillStyle(0x66AAFF); g.fillCircle(24,24,6);
      g.fillStyle(0x00D4FF); g.fillCircle(24,24,3);
      g.lineStyle(2,0x88CCFF,0.6); g.beginPath(); g.arc(24,24,8,0,Math.PI*1.5); g.strokePath();
      g.lineStyle(2,0x66AAEE,0.4); g.beginPath(); g.arc(24,24,12,0.5,Math.PI*2); g.strokePath();
    });},

    _obj_particle(s, O) { this._make(s, 'obj_particle', O, g => {
      g.fillStyle(0x000000,0.15); g.fillEllipse(24,O-3,30,7);
      g.fillStyle(0x777777); g.fillRect(4,40,40,3);
      g.fillStyle(0x999999); g.fillRect(4,38,40,2);
      g.fillStyle(0x555555); g.fillRect(4,40,40,1);
      g.lineStyle(2,0x888888); g.strokeCircle(24,24,14);
      g.lineStyle(1,0xAAAAAA); g.strokeCircle(24,24,10);
      g.fillStyle(0xFF5555); g.fillCircle(10,24,7); g.fillStyle(0xFF8888); g.fillCircle(10,24,4);
      g.fillStyle(0x4488FF); g.fillCircle(38,24,7); g.fillStyle(0x88AAFF); g.fillCircle(38,24,4);
      g.fillStyle(0xFFFFFF); g.fillCircle(24,24,6); g.fillStyle(0xFFEEAA); g.fillCircle(24,24,3);
      g.lineStyle(1,0xFFAA00,0.5); g.beginPath(); g.moveTo(17,24); g.lineTo(31,24); g.strokePath();
    });},

    _obj_countdown(s, O) { this._make(s, 'obj_countdown', O, g => {
      g.fillStyle(0x000000,0.15); g.fillEllipse(24,O-3,28,7);
      g.fillStyle(0x444444); g.fillRect(20,38,8,6);
      g.fillStyle(0x555555); g.fillRect(16,42,16,3);
      g.fillStyle(0x222222); g.fillRect(6,4,36,32);
      g.fillStyle(0x333333); g.fillRect(8,6,32,28);
      g.fillStyle(0x111111); g.fillRect(10,8,28,24);
      g.fillStyle(0xCC2222,0.3); g.fillRect(10,8,28,24);
      g.fillStyle(0x555555); g.fillRect(8,6,32,2); g.fillRect(8,6,2,28);
    });},

    _obj_shooter(s, O) { this._make(s, 'obj_shooter', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,26,7);
      g.fillStyle(0xDDDDDD); g.fillRect(10,8,28,28);
      g.fillStyle(0xBBBBBB); g.fillRect(10,8,28,2); g.fillRect(10,8,2,28);
      g.fillStyle(0xCC3333); g.fillRect(14,12,20,20);
      g.fillStyle(0xFFFFFF); g.fillRect(18,16,12,12);
      g.fillStyle(0xCC3333); g.fillRect(20,18,8,8);
      g.fillStyle(0xFFFFFF); g.fillRect(22,20,4,4);
      g.fillStyle(0x8B4513); g.fillRect(22,-6,4,16);
      g.fillStyle(0xEEEEEE); g.fillRect(20,-8,8,4);
      g.fillStyle(0x888888); g.fillRect(21,-10,6,4);
    });},

    _obj_farm(s, O) { this._make(s, 'obj_farm', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,34,8);
      g.fillStyle(0xCC4444); g.fillRect(8,16,28,24);
      g.fillStyle(0xDD5555); g.fillRect(8,16,28,3);
      g.fillStyle(0xAA3333); g.fillRect(8,38,28,2);
      g.fillStyle(0x8B4513); g.fillRect(6,10,32,8); g.fillRect(10,6,24,6);
      g.fillStyle(0x9B5523); g.fillRect(10,6,24,3);
      g.fillStyle(0xFFFFFF); g.fillRect(18,30,8,10);
      g.fillStyle(0xAAAAAA); g.fillRect(18,30,8,1); g.fillRect(18,30,1,10);
      g.fillStyle(0xFFFFFF); g.fillRect(38,32,8,6); g.fillRect(36,36,6,5);
      g.fillStyle(0xFFCCAA); g.fillRect(40,30,4,3);
      g.fillStyle(0xFFAA00); g.fillRect(44,31,2,2);
      g.fillStyle(0xBB0000,0.6); g.fillCircle(42,40,5);
      g.fillStyle(0xDD2222,0.4); g.fillCircle(40,38,3);
    });},

    _obj_stairs(s, O) { this._make(s, 'obj_stairs', O, g => {
      for(let i=0;i<4;i++){g.fillStyle(i%2===0?0x707080:0x9090A0);g.fillRect(4,36-i*10,40,10);g.fillStyle(0x606070);g.fillRect(4,36-i*10,40,2);g.fillStyle(0xA0A0B0,0.3);g.fillRect(4,36-i*10+2,40,1);}
      g.fillStyle(0x555566); g.fillRect(2,4,3,40); g.fillRect(43,4,3,40);
      g.fillStyle(0x777788); g.fillRect(2,4,3,2); g.fillRect(43,4,3,2);
    });},

    // --- Agent 概念物品绘制 ---
    _obj_llm_brain(s, O) { this._make(s, 'obj_llm_brain', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,28,7);
      g.fillStyle(0x8866CC); g.fillCircle(24,22,16);
      g.fillStyle(0x9977DD); g.fillCircle(24,22,13);
      g.fillStyle(0xAA88EE); g.fillCircle(24,22,10);
      g.fillStyle(0xBB99FF); g.fillCircle(24,22,7);
      g.fillStyle(0xCCAADD); g.fillCircle(20,16,5); g.fillCircle(28,16,5);
      g.fillStyle(0xDDBBEE); g.fillCircle(20,16,3); g.fillCircle(28,16,3);
      g.fillStyle(0xFFFFFF,0.6); g.fillCircle(18,14,2); g.fillCircle(26,14,2);
      g.lineStyle(1,0xDDCCFF,0.5); g.beginPath(); g.moveTo(22,22); g.lineTo(22,10); g.strokePath();
      g.lineStyle(1,0xDDCCFF,0.5); g.beginPath(); g.moveTo(26,22); g.lineTo(26,10); g.strokePath();
      g.fillStyle(0xFFEE88); g.fillCircle(24,10,3);
    });},

    _obj_toolbox(s, O) { this._make(s, 'obj_toolbox', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,26,7);
      g.fillStyle(0xCC6644); g.fillRect(6,28,36,16);
      g.fillStyle(0xDD7755); g.fillRect(6,28,36,3);
      g.fillStyle(0xBB5533); g.fillRect(6,42,36,2);
      g.fillStyle(0x888888); g.fillRect(18,30,4,4); g.fillRect(26,30,4,4);
      g.fillStyle(0x999999); g.fillRect(18,30,4,1); g.fillRect(26,30,4,1);
      g.fillStyle(0xAA6633); g.fillRect(4,24,40,6);
      g.fillStyle(0xBB7744); g.fillRect(4,24,40,2);
      g.fillStyle(0x886633); g.fillRect(4,28,40,2);
      g.fillStyle(0xFFCC44); g.fillRect(10,14,6,12); g.fillRect(20,12,8,14); g.fillRect(32,14,6,12);
      g.fillStyle(0xEEDD88); g.fillRect(11,15,4,2); g.fillRect(21,13,6,2); g.fillRect(33,15,4,2);
      g.fillStyle(0x666666); g.fillRect(20,18,8,2);
    });},

    _obj_memory(s, O) { this._make(s, 'obj_memory', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,28,7);
      g.fillStyle(0x4488AA); g.fillRect(8,8,32,34);
      g.fillStyle(0x5599BB); g.fillRect(8,8,32,4);
      g.fillStyle(0x337799); g.fillRect(8,40,32,2);
      g.fillStyle(0x66AACC); g.fillRect(8,8,2,34); g.fillRect(38,8,2,34);
      g.fillStyle(0x88CCEE); g.fillRect(12,16,24,4); g.fillRect(12,24,24,4); g.fillRect(12,32,24,4);
      g.fillStyle(0xAAEEFF); g.fillRect(12,16,24,1); g.fillRect(12,24,24,1); g.fillRect(12,32,24,1);
      g.fillStyle(0x226688); g.fillRect(12,16,6,4); g.fillRect(12,24,6,4); g.fillRect(12,32,6,4);
      g.fillStyle(0xFFFFFF,0.3); g.fillRect(20,18,12,1); g.fillRect(20,26,12,1); g.fillRect(20,34,12,1);
    });},

    _obj_planning(s, O) { this._make(s, 'obj_planning', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,28,7);
      g.fillStyle(0xEEEEEE); g.fillRect(6,6,36,36);
      g.fillStyle(0xDDDDDD); g.fillRect(6,6,36,2); g.fillRect(6,6,2,36);
      g.fillStyle(0xCCCCCC); g.fillRect(38,6,4,36);
      g.fillStyle(0x44AA66); g.fillCircle(14,14,5);
      g.fillStyle(0x55BB77); g.fillCircle(14,14,3);
      g.fillStyle(0x338855); g.fillRect(13,14,2,20);
      g.fillStyle(0x44AA66); g.fillCircle(14,34,5);
      g.fillStyle(0x55BB77); g.fillCircle(14,34,3);
      g.fillStyle(0x338855); g.fillRect(13,24,2,10);
      g.fillStyle(0x44AA66); g.fillCircle(24,24,5);
      g.fillStyle(0x55BB77); g.fillCircle(24,24,3);
      g.fillStyle(0x338855); g.fillRect(23,24,2,10);
      g.fillStyle(0x44AA66); g.fillCircle(34,14,5);
      g.fillStyle(0x55BB77); g.fillCircle(34,14,3);
      g.fillStyle(0x338855); g.fillRect(33,14,2,20);
      g.fillStyle(0x44AA66); g.fillCircle(34,34,5);
      g.fillStyle(0x55BB77); g.fillCircle(34,34,3);
      g.fillStyle(0x338855); g.fillRect(33,24,2,10);
      g.lineStyle(2,0xFF6644,0.8); g.beginPath(); g.moveTo(14,14); g.lineTo(24,24); g.lineTo(34,14); g.strokePath();
      g.lineStyle(2,0xFF6644,0.8); g.beginPath(); g.moveTo(14,34); g.lineTo(24,24); g.lineTo(34,34); g.strokePath();
    });},

    _obj_reflection(s, O) { this._make(s, 'obj_reflection', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,28,7);
      g.fillStyle(0x555555); g.fillRect(6,6,36,36);
      g.fillStyle(0x666666); g.fillRect(6,6,36,2); g.fillRect(6,6,2,36);
      g.fillStyle(0x444444); g.fillRect(38,6,4,36); g.fillRect(6,38,36,4);
      g.fillStyle(0x222233); g.fillRect(10,10,28,24);
      g.fillStyle(0x333344); g.fillRect(12,12,24,20);
      g.fillStyle(0x1A1A2E); g.fillRect(14,14,20,16);
      g.fillStyle(0x00D4FF,0.4); g.fillRect(16,16,16,12);
      g.fillStyle(0x00D4FF,0.6); g.fillRect(18,18,12,8);
      g.fillStyle(0x00D4FF,0.8); g.fillRect(20,20,8,4);
      g.fillStyle(0xFFFFFF,0.9); g.fillRect(22,22,4,2);
      g.fillStyle(0x00D4FF); g.fillRect(24,22,1,1);
      g.lineStyle(1,0x00D4FF,0.5); g.beginPath(); g.moveTo(14,14); g.lineTo(34,34); g.strokePath();
      g.lineStyle(1,0x00D4FF,0.5); g.beginPath(); g.moveTo(34,14); g.lineTo(14,34); g.strokePath();
    });},

    _obj_multiagent(s, O) { this._make(s, 'obj_multiagent', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,30,7);
      g.fillStyle(0xFF8844); g.fillCircle(12,16,7);
      g.fillStyle(0xFFAA66); g.fillCircle(12,16,5);
      g.fillStyle(0xFFFFFF,0.6); g.fillCircle(10,14,2); g.fillCircle(14,14,2);
      g.fillStyle(0x333); g.fillCircle(10,14,1); g.fillCircle(14,14,1);
      g.fillStyle(0x44AAFF); g.fillCircle(36,16,7);
      g.fillStyle(0x66CCFF); g.fillCircle(36,16,5);
      g.fillStyle(0xFFFFFF,0.6); g.fillCircle(34,14,2); g.fillCircle(38,14,2);
      g.fillStyle(0x333); g.fillCircle(34,14,1); g.fillCircle(38,14,1);
      g.fillStyle(0x44CC88); g.fillCircle(24,30,7);
      g.fillStyle(0x66EEAA); g.fillCircle(24,30,5);
      g.fillStyle(0xFFFFFF,0.6); g.fillCircle(22,28,2); g.fillCircle(26,28,2);
      g.fillStyle(0x333); g.fillCircle(22,28,1); g.fillCircle(26,28,1);
      g.lineStyle(2,0xFFDD88,0.6); g.beginPath(); g.moveTo(18,16); g.lineTo(18,28); g.strokePath();
      g.lineStyle(2,0xFFDD88,0.6); g.beginPath(); g.moveTo(30,16); g.lineTo(30,28); g.strokePath();
      g.lineStyle(2,0xFFDD88,0.6); g.beginPath(); g.moveTo(18,16); g.lineTo(30,16); g.strokePath();
    });},

    _obj_perception(s, O) { this._make(s, 'obj_perception', O, g => {
      g.fillStyle(0x000000,0.1); g.fillEllipse(24,O-3,28,7);
      g.fillStyle(0x555555); g.fillRect(18,34,12,6);
      g.fillStyle(0x666666); g.fillRect(20,32,8,2);
      g.fillStyle(0x444444); g.fillRect(16,38,16,3);
      g.fillStyle(0x333333); g.fillRect(22,6,4,26);
      g.fillStyle(0x444444); g.fillRect(22,8,4,2);
      g.fillStyle(0x222222); g.fillRect(14,8,20,14);
      g.fillStyle(0x333333); g.fillRect(16,10,16,10);
      g.fillStyle(0x4488EE); g.fillRect(18,12,12,6);
      g.fillStyle(0x66AAFF); g.fillRect(18,12,12,2);
      g.fillStyle(0x88CCFF,0.4); g.fillRect(20,14,8,2);
      g.fillStyle(0xEE4444); g.fillCircle(24,12,2);
      g.fillStyle(0xFF6666); g.fillCircle(24,12,1);
      g.fillStyle(0xFFFFFF,0.5); g.fillRect(18,20,12,1);
      g.fillStyle(0xFFFFFF,0.3); g.fillRect(20,22,8,1);
    });},

    // --- 职业探索工作室概念物品绘制 ---
    _obj_confusion_map(s, O) { this._make(s, 'obj_confusion_map', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 8);
      g.fillStyle(0x7A879A, 0.55); g.fillCircle(13, 20, 9); g.fillCircle(24, 16, 11); g.fillCircle(34, 22, 8);
      g.fillStyle(0xE8D8A8); g.fillRect(9, 24, 30, 16);
      g.fillStyle(0xC9A96A); g.fillRect(9, 24, 30, 2); g.fillRect(9, 38, 30, 2);
      g.lineStyle(2, 0xB84A4A, 1); g.beginPath(); g.moveTo(13, 32); g.lineTo(19, 29); g.lineTo(17, 35); g.lineTo(25, 31); g.lineTo(23, 36); g.lineTo(34, 30); g.strokePath();
      g.fillStyle(0xB84A4A); g.fillCircle(13, 32, 2); g.fillCircle(34, 30, 2);
      g.fillStyle(0xFFFFFF, 0.55); g.fillRect(18, 10, 12, 2);
    });},

    _obj_three_keys(s, O) { this._make(s, 'obj_three_keys', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      [[13, 17, 0xE65E5E], [24, 13, 0x5EB8E6], [35, 17, 0xE6C85E]].forEach(([x, y, c]) => {
        g.fillStyle(c); g.fillCircle(x, y, 5); g.fillRect(x - 2, y + 4, 4, 20);
        g.fillRect(x - 2, y + 20, 7, 3); g.fillRect(x - 2, y + 15, 5, 3);
        g.fillStyle(0xFFFFFF, 0.45); g.fillCircle(x - 1, y - 1, 2);
      });
      g.fillStyle(0x6B4B2B); g.fillRect(7, 36, 34, 5);
      g.fillStyle(0x8B6740); g.fillRect(7, 36, 34, 2);
    });},

    _obj_heart_compass(s, O) { this._make(s, 'obj_heart_compass', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0xEAD9A6); g.fillCircle(24, 25, 17);
      g.fillStyle(0xC4A35E); g.fillCircle(24, 25, 14);
      g.fillStyle(0xFFF4C8); g.fillCircle(24, 25, 11);
      g.fillStyle(0xD94B5A); g.fillCircle(20, 22, 5); g.fillCircle(28, 22, 5);
      g.fillTriangle(16, 24, 32, 24, 24, 34);
      g.fillStyle(0x2F6FA3); g.fillTriangle(24, 12, 20, 25, 24, 22);
      g.fillStyle(0xB33A3A); g.fillTriangle(24, 38, 28, 25, 24, 28);
      g.fillStyle(0x333333); g.fillCircle(24, 25, 2);
    });},

    _obj_glowing_tools(s, O) { this._make(s, 'obj_glowing_tools', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 8);
      g.fillStyle(0x6B4B2B); g.fillRect(7, 31, 34, 11);
      g.fillStyle(0x8B6740); g.fillRect(7, 31, 34, 3);
      g.fillStyle(0xFFD95A, 0.35); g.fillCircle(24, 20, 18);
      g.lineStyle(4, 0xD0D0D0, 1); g.beginPath(); g.moveTo(12, 27); g.lineTo(24, 15); g.strokePath();
      g.fillStyle(0x8B5A2B); g.fillRect(10, 27, 6, 13);
      g.fillStyle(0x8BD45A); g.fillRect(28, 12, 5, 24);
      g.fillStyle(0x6B6B6B); g.fillRect(25, 12, 11, 5);
      g.fillStyle(0xFFF4A0); g.fillCircle(24, 15, 3); g.fillCircle(32, 14, 2);
    });},

    _obj_curiosity_cabinet(s, O) { this._make(s, 'obj_curiosity_cabinet', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0x6A4A2F); g.fillRect(8, 7, 32, 36);
      g.fillStyle(0x8B6740); g.fillRect(10, 9, 28, 32);
      g.fillStyle(0xCFE9F5, 0.65); g.fillRect(12, 12, 24, 22);
      g.lineStyle(1, 0x5A3C26, 1); g.strokeRect(12, 12, 24, 22);
      g.fillStyle(0xD9B36A); g.fillCircle(18, 21, 4); g.fillStyle(0x73B36A); g.fillRect(27, 17, 6, 9);
      g.lineStyle(3, 0xF2E38A, 1); g.strokeCircle(19, 18, 6);
      g.lineStyle(3, 0x8B5A2B, 1); g.beginPath(); g.moveTo(23, 22); g.lineTo(31, 30); g.strokePath();
      g.fillStyle(0x3F2A1A); g.fillRect(12, 36, 24, 4);
    });},

    _obj_three_circle_mixer(s, O) { this._make(s, 'obj_three_circle_mixer', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 8);
      g.fillStyle(0xE65E5E, 0.72); g.fillCircle(18, 21, 10);
      g.fillStyle(0x5EB8E6, 0.72); g.fillCircle(30, 21, 10);
      g.fillStyle(0xE6C85E, 0.72); g.fillCircle(24, 31, 10);
      g.fillStyle(0xFFFFFF, 0.82); g.fillRect(18, 22, 12, 10);
      g.fillStyle(0x4D6B88); g.fillRect(14, 36, 20, 5);
      g.fillStyle(0x83A8C7); g.fillRect(16, 37, 16, 2);
      g.fillStyle(0xFFFFFF); g.fillCircle(24, 26, 2);
    });},

    _obj_work_purpose_stamp(s, O) { this._make(s, 'obj_work_purpose_stamp', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0x8B5A2B); g.fillRect(19, 9, 10, 19);
      g.fillStyle(0xA56A35); g.fillRect(17, 7, 14, 5);
      g.fillStyle(0xCC4444); g.fillRect(13, 28, 22, 8);
      g.fillStyle(0xE8D8A8); g.fillRect(9, 36, 30, 6);
      g.fillStyle(0x2F8A57); g.fillRect(31, 10, 3, 19);
      g.fillStyle(0x55BB77); g.fillTriangle(34, 10, 43, 14, 34, 18);
      g.fillStyle(0xFFFFFF, 0.6); g.fillRect(16, 30, 16, 2);
    });},

    _obj_career_filter(s, O) { this._make(s, 'obj_career_filter', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0x7A8A99); g.fillTriangle(8, 8, 40, 8, 29, 29); g.fillTriangle(8, 8, 19, 29, 29, 29);
      g.fillStyle(0xA8B8C8); g.fillTriangle(12, 11, 36, 11, 27, 27); g.fillTriangle(12, 11, 21, 27, 27, 27);
      g.fillStyle(0xF2D66B); g.fillRect(17, 32, 14, 7);
      g.fillStyle(0xE65E5E); g.fillRect(10, 5, 6, 4);
      g.fillStyle(0x5EB8E6); g.fillRect(21, 3, 6, 4);
      g.fillStyle(0x5ED68A); g.fillRect(32, 5, 6, 4);
    });},

    _obj_warning_traps(s, O) { this._make(s, 'obj_warning_traps', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 34, 8);
      [[13, 27], [24, 20], [35, 27]].forEach(([x, y]) => {
        g.fillStyle(0x7A1F24); g.fillTriangle(x, y - 10, x - 8, y + 7, x + 8, y + 7);
        g.fillStyle(0xFFCC55); g.fillRect(x - 1, y - 4, 2, 6); g.fillRect(x - 1, y + 4, 2, 2);
        g.fillStyle(0x2A1518); g.fillEllipse(x, y + 10, 12, 5);
      });
      g.fillStyle(0xFFFFFF, 0.5); g.fillRect(7, 38, 34, 2);
    });},

    _obj_action_board(s, O) { this._make(s, 'obj_action_board', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0xEFE8D4); g.fillRect(7, 7, 34, 34);
      g.fillStyle(0xB58A52); g.fillRect(7, 7, 34, 3); g.fillRect(7, 38, 34, 3); g.fillRect(7, 7, 3, 34); g.fillRect(38, 7, 3, 34);
      [[14, 15], [14, 24], [14, 33]].forEach(([x, y]) => {
        g.fillStyle(0xFFFFFF); g.fillRect(x, y, 18, 5);
        g.fillStyle(0x58AA6B); g.fillRect(x - 5, y, 4, 4);
        g.lineStyle(2, 0x2F8A57, 1); g.beginPath(); g.moveTo(x - 5, y + 2); g.lineTo(x - 3, y + 4); g.lineTo(x, y - 1); g.strokePath();
      });
      g.fillStyle(0x5EB8E6); g.fillCircle(35, 12, 3);
    });},

    // --- Agent Loop 循环工坊概念物品 ---
    _obj_loop_steering(s, O) { this._make(s, 'obj_loop_steering', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      // 控制台底座
      g.fillStyle(0x5A5A6A); g.fillRoundedRect(6, 24, 36, 18, 3);
      g.fillStyle(0x6A6A7A); g.fillRoundedRect(6, 24, 36, 6, 3);
      g.fillStyle(0x4A4A5A); g.fillRect(8, 30, 32, 2);
      // 屏幕
      g.fillStyle(0x222233); g.fillRect(10, 26, 28, 8);
      g.fillStyle(0x44AA66); g.fillRect(12, 28, 24, 4);
      g.fillStyle(0x66CC88); g.fillRect(12, 28, 8, 2); g.fillRect(22, 30, 10, 2);
      // 方向盘立柱
      g.fillStyle(0x888899); g.fillRect(21, 14, 6, 12);
      // 方向盘
      g.fillStyle(0xCC8833); g.fillCircle(24, 14, 10);
      g.fillStyle(0xDD9944); g.fillCircle(24, 14, 8);
      g.fillStyle(0xAA6622); g.fillRect(20, 6, 8, 16); g.fillRect(16, 10, 16, 8);
      g.fillStyle(0xCC8833); g.fillCircle(24, 14, 3);
      // 按钮
      g.fillStyle(0xCC4444); g.fillCircle(10, 34, 3);
      g.fillStyle(0x44AA44); g.fillCircle(38, 34, 3);
    });},

    _obj_loop_react_belt(s, O) { this._make(s, 'obj_loop_react_belt', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 34, 7);
      // 传送带轨道
      g.fillStyle(0x555566); g.fillRect(4, 30, 40, 8);
      g.fillStyle(0x666677); g.fillRect(4, 30, 40, 3);
      // 三个工位
      const stations = [
        { x: 6, c: 0xFFCC33, icon: 'think' },
        { x: 20, c: 0x44AAFF, icon: 'act' },
        { x: 34, c: 0x66CC88, icon: 'observe' }
      ];
      stations.forEach(st => {
        g.fillStyle(0x444455); g.fillRect(st.x, 24, 10, 10);
        g.fillStyle(st.c); g.fillRect(st.x + 1, 25, 8, 8);
        if (st.icon === 'think') {
          g.fillStyle(0xFFFFFF); g.fillCircle(st.x + 5, 29, 3);
          g.fillStyle(st.c); g.fillCircle(st.x + 5, 29, 2);
        } else if (st.icon === 'act') {
          g.fillStyle(0xFFFFFF); g.fillRect(st.x + 3, 27, 4, 5); g.fillRect(st.x + 2, 30, 6, 2);
        } else {
          g.fillStyle(0xFFFFFF); g.fillCircle(st.x + 5, 29, 3);
          g.fillStyle(0x2266AA); g.fillCircle(st.x + 5, 29, 1);
        }
      });
      // 箭头连接
      g.fillStyle(0xFFAA44); g.fillRect(16, 32, 4, 2); g.fillRect(30, 32, 4, 2);
      g.fillStyle(0xFFAA44); g.fillTriangle(18, 30, 18, 36, 20, 33);
      g.fillTriangle(32, 30, 32, 36, 34, 33);
    });},

    _obj_loop_plan_desk(s, O) { this._make(s, 'obj_loop_plan_desk', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      // 桌子
      g.fillStyle(0x8B5E3C); g.fillRect(6, 22, 36, 14);
      g.fillStyle(0xA07040); g.fillRect(6, 22, 36, 4);
      g.fillStyle(0x7A4D2C); g.fillRect(10, 36, 4, 8); g.fillRect(34, 36, 4, 8);
      // 计划板（左侧竖起来的板子）
      g.fillStyle(0x4A4A5A); g.fillRect(8, 6, 14, 18);
      g.fillStyle(0xF0E6D3); g.fillRect(10, 8, 10, 14);
      g.fillStyle(0xCC4444); g.fillRect(11, 10, 8, 2);
      g.fillStyle(0x44AA66); g.fillRect(11, 14, 6, 2);
      g.fillStyle(0x4488CC); g.fillRect(11, 18, 7, 2);
      // 执行工具（右侧锤子/扳手）
      g.fillStyle(0x888899); g.fillRect(28, 14, 4, 10);
      g.fillStyle(0xAAAAAA); g.fillRect(26, 12, 8, 4);
      // 验证印章
      g.fillStyle(0xCC4444); g.fillCircle(36, 28, 4);
      g.fillStyle(0xFFFFFF); g.fillRect(34, 27, 4, 2);
    });},

    _obj_loop_cycle_wheel(s, O) { this._make(s, 'obj_loop_cycle_wheel', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      // 外圈
      g.fillStyle(0x666677); g.fillCircle(24, 24, 20);
      g.fillStyle(0x777788); g.fillCircle(24, 24, 18);
      // 六格扇形（用不同颜色表示六步）
      const colors = [0xCC4444, 0xDD8844, 0x44AA66, 0x4488CC, 0x8866CC, 0xCC4488];
      for (let i = 0; i < 6; i++) {
        const angle1 = (i * Math.PI / 3) - Math.PI / 2;
        const angle2 = ((i + 1) * Math.PI / 3) - Math.PI / 2;
        g.fillStyle(colors[i]);
        g.beginPath();
        g.moveTo(24, 24);
        g.lineTo(24 + Math.cos(angle1) * 16, 24 + Math.sin(angle1) * 16);
        g.lineTo(24 + Math.cos(angle2) * 16, 24 + Math.sin(angle2) * 16);
        g.closePath();
        g.fillPath();
      }
      // 中心圆
      g.fillStyle(0x444455); g.fillCircle(24, 24, 6);
      g.fillStyle(0x666677); g.fillCircle(24, 24, 4);
      // 旋转箭头
      g.lineStyle(2, 0xFFFFFF, 0.6);
      g.beginPath(); g.arc(24, 24, 12, -Math.PI / 2, Math.PI / 3); g.strokePath();
      g.fillStyle(0xFFFFFF); g.fillTriangle(32, 18, 30, 22, 36, 20);
    });},

    _obj_loop_dashboard(s, O) { this._make(s, 'obj_loop_dashboard', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      // 仪表板底座
      g.fillStyle(0x444455); g.fillRoundedRect(4, 18, 40, 22, 3);
      g.fillStyle(0x555566); g.fillRoundedRect(4, 18, 40, 6, 3);
      // 四个仪表
      const dialColors = [0xCC4444, 0xFFAA33, 0x44AA66, 0x4488CC];
      const dialX = [10, 19, 28, 37];
      dialX.forEach((x, i) => {
        g.fillStyle(0x222233); g.fillCircle(x, 28, 5);
        g.fillStyle(dialColors[i]); g.fillCircle(x, 28, 4);
        g.fillStyle(0x222233); g.fillCircle(x, 28, 2);
        // 指针
        const angle = -Math.PI / 2 + (i * Math.PI / 6);
        g.fillStyle(0xFFFFFF); g.fillRect(x - 1, 28 - 3, 2, 3);
      });
      // 标签
      g.fillStyle(0xAAAAAA); g.fillRect(6, 36, 8, 2); g.fillRect(16, 36, 6, 2);
      g.fillRect(26, 36, 6, 2); g.fillRect(35, 36, 6, 2);
    });},

    _obj_loop_warning_wall(s, O) { this._make(s, 'obj_loop_warning_wall', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      // 警示墙底座
      g.fillStyle(0x4A4A4A); g.fillRect(4, 14, 40, 26);
      g.fillStyle(0x5A5A5A); g.fillRect(4, 14, 40, 4);
      // 五个警示灯
      const lightX = [8, 16, 24, 32, 40];
      const lightColors = [0xFF3333, 0xFF5533, 0xFFAA33, 0xFF3333, 0xFF5533];
      lightX.forEach((x, i) => {
        g.fillStyle(0x333333); g.fillRect(x - 3, 20, 6, 10);
        g.fillStyle(lightColors[i]); g.fillCircle(x, 22, 3);
        g.fillStyle(0xFFFFFF, 0.5); g.fillCircle(x - 1, 21, 1);
      });
      // 警示条纹
      g.fillStyle(0xFFCC33); g.fillRect(4, 34, 40, 3);
      g.fillStyle(0x333333); g.fillRect(4, 34, 6, 3); g.fillRect(16, 34, 6, 3);
      g.fillRect(28, 34, 6, 3); g.fillRect(40, 34, 4, 3);
      // 警示标志
      g.fillStyle(0xFF3333); g.fillTriangle(24, 8, 20, 16, 28, 16);
      g.fillStyle(0xFFFF33); g.fillRect(23, 11, 2, 3);
    });},

    // --- 底层逻辑咨询厅概念物品 ---
    _ul_fish_formula(s, O) { this._make(s, 'ul_fish_formula', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      g.fillStyle(0x8B5E3C); g.fillRect(6, 24, 36, 14);
      g.fillStyle(0xA07040); g.fillRect(6, 24, 36, 4);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(10, 8, 28, 18, 3);
      g.lineStyle(2, 0x4F86C6); g.strokeRoundedRect(10, 8, 28, 18, 3);
      g.fillStyle(0x4F86C6); g.fillRect(12, 12, 24, 2); g.fillRect(12, 16, 18, 2); g.fillRect(12, 20, 20, 2);
      g.fillStyle(0xFF8844); g.fillEllipse(38, 14, 8, 5);
      g.fillStyle(0xFFAA66); g.fillEllipse(38, 13, 6, 3);
      g.lineStyle(2, 0x6B4B2B); g.beginPath(); g.moveTo(4, 10); g.lineTo(10, 18); g.lineTo(6, 22); g.strokePath();
      g.fillStyle(0x4AA96C); g.fillCircle(8, 16, 3);
    });},

    _ul_three_scales(s, O) { this._make(s, 'ul_three_scales', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      [[10, 0x4F86C6, '法'], [24, 0xE85D75, '商'], [38, 0xF2C14E, '经']].forEach(([x, c]) => {
        g.fillStyle(0x888899); g.fillRect(x - 1, 28, 2, 10);
        g.fillStyle(c); g.fillTriangle(x, 18, x - 8, 32, x + 8, 32);
        g.fillStyle(0xFFFFFF, 0.4); g.fillRect(x - 4, 24, 8, 2);
      });
      g.fillStyle(0x6B4B2B); g.fillRect(4, 36, 40, 4);
    });},

    _ul_wisdom_stairs(s, O) { this._make(s, 'ul_wisdom_stairs', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      const steps = [
        { y: 34, c: 0xE85D75, label: '博' },
        { y: 26, c: 0x4F86C6, label: '定' },
        { y: 18, c: 0x4AA96C, label: '选' }
      ];
      steps.forEach((st, i) => {
        g.fillStyle(st.c); g.fillRect(8 + i * 2, st.y, 32 - i * 4, 8);
        g.fillStyle(0xFFFFFF, 0.35); g.fillRect(10 + i * 2, st.y, 28 - i * 4, 2);
      });
      g.fillStyle(0x555566); g.fillRect(6, 8, 4, 36); g.fillRect(38, 8, 4, 36);
    });},

    _ul_info_funnel(s, O) { this._make(s, 'ul_info_funnel', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      const layers = [
        { y: 6, w: 36, c: 0x4AA96C },
        { y: 14, w: 28, c: 0x4F86C6 },
        { y: 22, w: 20, c: 0xF2C14E },
        { y: 30, w: 12, c: 0xE85D75 }
      ];
      layers.forEach(l => {
        const x = 24 - l.w / 2;
        g.fillStyle(l.c); g.fillRect(x, l.y, l.w, 6);
        g.fillStyle(0xFFFFFF, 0.25); g.fillRect(x, l.y, l.w, 2);
      });
      g.fillStyle(0x333344); g.fillRect(22, 36, 4, 6);
    });},

    _ul_compound_snowball(s, O) { this._make(s, 'ul_compound_snowball', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      g.fillStyle(0x8B7355); g.beginPath(); g.moveTo(4, 38); g.lineTo(44, 38); g.lineTo(40, 28); g.lineTo(8, 28); g.closePath(); g.fillPath();
      g.fillStyle(0xEEEEFF); g.fillCircle(18, 24, 8);
      g.fillStyle(0xDDDDFF); g.fillCircle(28, 18, 10);
      g.fillStyle(0xCCCCFF); g.fillCircle(34, 10, 7);
      g.fillStyle(0xFFFFFF, 0.6); g.fillCircle(16, 22, 3); g.fillCircle(26, 16, 3);
      g.lineStyle(2, 0x4F86C6, 0.5); g.beginPath(); g.moveTo(8, 28); g.lineTo(36, 10); g.strokePath();
    });},

    _ul_probability_dice(s, O) { this._make(s, 'ul_probability_dice', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(8, 10, 16, 16, 3);
      g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(8, 10, 16, 16, 3);
      g.fillStyle(0x333); g.fillCircle(12, 14, 2); g.fillCircle(20, 22, 2); g.fillCircle(16, 18, 2);
      g.fillStyle(0xF6E8C9); g.fillRoundedRect(26, 14, 14, 14, 3);
      g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(26, 14, 14, 14, 3);
      g.fillStyle(0x333); g.fillCircle(30, 18, 2); g.fillCircle(36, 24, 2);
      g.fillStyle(0x4F86C6, 0.35); g.fillCircle(24, 22, 14);
      g.fillStyle(0x4F86C6); g.fillRect(10, 30, 28, 2); g.fillRect(10, 34, 20, 2);
    });},

    _ul_ability_lever(s, O) { this._make(s, 'ul_ability_lever', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      g.fillStyle(0x6B4B2B); g.fillRect(8, 32, 32, 8);
      [[14, 0xE85D75], [24, 0x4F86C6], [34, 0xF2C14E]].forEach(([x, c]) => {
        g.fillStyle(0x888899); g.fillCircle(x, 22, 9);
        g.fillStyle(c); g.fillCircle(x, 22, 7);
        g.fillStyle(0xFFFFFF, 0.4); g.fillCircle(x - 2, 20, 2);
        g.lineStyle(2, 0xFFAA44); g.beginPath(); g.moveTo(x, 22); g.lineTo(x, 32); g.strokePath();
      });
      g.fillStyle(0x4AA96C); g.fillRect(18, 8, 12, 6);
      g.fillStyle(0xFFFFFF); g.fillRect(20, 10, 8, 2);
    });},

    _ul_value_scale(s, O) { this._make(s, 'ul_value_scale', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0x888899); g.fillRect(22, 10, 4, 26);
      g.fillStyle(0xF2C14E); g.fillRect(8, 16, 32, 3);
      g.fillStyle(0x4F86C6); g.fillRect(6, 14, 12, 8);
      g.fillStyle(0xE85D75); g.fillRect(30, 18, 12, 8);
      g.fillStyle(0xFFFFFF, 0.5); g.fillRect(8, 16, 8, 2); g.fillRect(32, 20, 8, 2);
      g.fillStyle(0x4AA96C); g.fillCircle(12, 12, 4);
      g.fillStyle(0xFF8844); g.fillCircle(36, 14, 4);
    });},

    _ul_whatwhyhow(s, O) { this._make(s, 'ul_whatwhyhow', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      g.fillStyle(0x6B4B2B); g.fillRect(6, 30, 36, 8);
      [[12, 0x4F86C6, 'W'], [24, 0xE85D75, 'Y'], [36, 0xF2C14E, 'H']].forEach(([x, c]) => {
        g.lineStyle(3, c); g.strokeCircle(x, 18, 8);
        g.fillStyle(c, 0.25); g.fillCircle(x, 18, 7);
        g.fillStyle(c); g.fillRect(x - 2, 16, 4, 4);
      });
      g.lineStyle(2, 0xFFAA44); g.beginPath(); g.moveTo(20, 18); g.lineTo(16, 18); g.strokePath();
      g.lineStyle(2, 0xFFAA44); g.beginPath(); g.moveTo(28, 18); g.lineTo(32, 18); g.strokePath();
    });},

    _ul_three_laws(s, O) { this._make(s, 'ul_three_laws', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 34, 7);
      [[10, 0x4AA96C, 36], [24, 0x4F86C6, 32], [38, 0xF2C14E, 28]].forEach(([x, c, h]) => {
        g.fillStyle(c); g.fillRect(x - 4, O - h, 8, h);
        g.fillStyle(0xFFFFFF, 0.3); g.fillRect(x - 3, O - h, 3, h - 4);
        g.fillStyle(c); g.fillTriangle(x - 6, O - h, x + 6, O - h, x, O - h - 8);
      });
      g.fillStyle(0x6B4B2B); g.fillRect(4, 38, 40, 4);
    });},

    _ul_profit_fountain(s, O) { this._make(s, 'ul_profit_fountain', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 32, 7);
      g.fillStyle(0x888899); g.fillCircle(24, 30, 14);
      g.fillStyle(0x9999AA); g.fillCircle(24, 30, 11);
      g.fillStyle(0x4F86C6); g.fillRect(22, 8, 4, 18);
      g.fillStyle(0xF2C14E, 0.6); g.fillCircle(20, 12, 3); g.fillCircle(28, 10, 2); g.fillCircle(24, 6, 3);
      g.fillStyle(0xE85D75); g.fillRect(4, 34, 6, 4); g.fillRect(38, 34, 6, 4);
      g.lineStyle(2, 0xCC4444); g.strokeRect(4, 34, 6, 4); g.strokeRect(38, 34, 6, 4);
    });},

    _ul_credit_vault(s, O) { this._make(s, 'ul_credit_vault', O, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(24, O - 3, 30, 7);
      g.fillStyle(0x555566); g.fillRoundedRect(8, 10, 32, 30, 4);
      g.fillStyle(0x666677); g.fillRoundedRect(8, 10, 32, 6, 4);
      g.fillStyle(0xF2C14E); g.fillCircle(24, 26, 10);
      g.fillStyle(0xE6B422); g.fillCircle(24, 26, 8);
      g.fillStyle(0x333); g.fillRect(22, 22, 4, 8); g.fillRect(20, 28, 8, 2);
      g.fillStyle(0x4AA96C); g.fillRect(14, 14, 20, 3);
      g.fillStyle(0xFFFFFF, 0.4); g.fillRect(16, 15, 16, 1);
    });},

    _ul_three_scales_wide(s) { this._makeRect(s, 'ul_three_scales_wide', 132, 104, g => {
      g.fillStyle(0x000000, 0.14); g.fillEllipse(66, 96, 116, 12);
      // 底座平台
      g.fillStyle(0x6E4A2C); g.fillRoundedRect(8, 78, 116, 16, 4);
      g.fillStyle(0x8B5E3C); g.fillRoundedRect(8, 76, 116, 8, 4);
      g.fillStyle(0xA9784B); g.fillRect(12, 78, 108, 2);
      g.lineStyle(2, 0x4A2E18); g.strokeRoundedRect(8, 76, 116, 18, 4);
      const scale = (x, c, cd) => {
        // 立柱
        g.fillStyle(0x8A8A96); g.fillRect(x - 3, 40, 6, 38);
        g.fillStyle(0xB4B4C0); g.fillRect(x - 3, 40, 2, 38);
        g.fillStyle(0x5E5E6A); g.fillRect(x + 1, 40, 2, 38);
        // 横梁
        g.fillStyle(0x9A9AA6); g.fillRoundedRect(x - 22, 36, 44, 5, 2);
        g.fillStyle(0xC4C4D0); g.fillRect(x - 20, 37, 40, 1);
        // 顶珠
        g.fillStyle(cd); g.fillCircle(x, 34, 5); g.fillStyle(0xFFFFFF, 0.5); g.fillCircle(x - 1.5, 32.5, 2);
        // 吊链
        g.lineStyle(1, 0x6E6E7A); g.beginPath(); g.moveTo(x - 20, 38); g.lineTo(x - 20, 50); g.strokePath();
        g.beginPath(); g.moveTo(x + 20, 38); g.lineTo(x + 20, 50); g.strokePath();
        // 两侧秤盘
        [-20, 20].forEach(dx => {
          g.fillStyle(c); g.beginPath(); g.moveTo(x + dx - 9, 50); g.lineTo(x + dx + 9, 50); g.lineTo(x + dx + 6, 58); g.lineTo(x + dx - 6, 58); g.closePath(); g.fillPath();
          g.fillStyle(0xFFFFFF, 0.4); g.fillRect(x + dx - 7, 51, 14, 2);
          g.lineStyle(1, 0x2A2A33); g.beginPath(); g.moveTo(x + dx - 9, 50); g.lineTo(x + dx + 9, 50); g.strokePath();
        });
      };
      scale(28, 0x4F86C6, 0x3A6FB0);
      scale(66, 0xE85D75, 0xC8455C);
      scale(104, 0xF2C14E, 0xD9A227);
      // 标题铭牌
      g.fillStyle(0xF7EBCE); g.fillRoundedRect(22, 6, 88, 14, 3);
      g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(22, 6, 88, 14, 3);
      g.fillStyle(0x4F86C6); g.fillCircle(38, 13, 4); g.fillStyle(0xE85D75); g.fillCircle(66, 13, 4); g.fillStyle(0xF2C14E); g.fillCircle(94, 13, 4);
    });},

    _ul_wisdom_stairs_tall(s) { this._makeRect(s, 'ul_wisdom_stairs_tall', 88, 136, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(44, 128, 66, 10);
      // 侧栏杆
      g.fillStyle(0x6E4A2C); g.fillRect(6, 24, 7, 100); g.fillRect(75, 24, 7, 100);
      g.fillStyle(0x8B5E3C); g.fillRect(6, 24, 3, 100); g.fillRect(75, 24, 3, 100);
      const steps = [
        { y: 96, w: 70, c: 0x4AA96C, top: 0x63C784, label: '选' },
        { y: 72, w: 60, c: 0x4F86C6, top: 0x74A6E0, label: '定' },
        { y: 48, w: 50, c: 0xE85D75, top: 0xF2879A, label: '博' }
      ];
      steps.forEach(st => {
        const x = 44 - st.w / 2;
        // 台阶侧面（暗）
        g.fillStyle(Phaser.Display.Color.IntegerToColor(st.c).darken(28).color); g.fillRect(x, st.y + 12, st.w, 10);
        // 台阶面
        g.fillStyle(st.c); g.fillRoundedRect(x, st.y, st.w, 14, 3);
        g.fillStyle(st.top || 0xFFFFFF); g.fillRect(x + 4, st.y + 2, st.w - 8, 3);
        g.lineStyle(2, 0x2C2C36, 0.5); g.strokeRoundedRect(x, st.y, st.w, 14, 3);
        // 台阶号点
        g.fillStyle(0xFFFFFF, 0.85); g.fillCircle(x + 12, st.y + 7, 4);
        g.fillStyle(st.c); g.fillCircle(x + 12, st.y + 7, 2);
      });
      // 顶部小旗
      g.fillStyle(0x8A8A96); g.fillRect(43, 24, 3, 20);
      g.fillStyle(0xF2C14E); g.fillTriangle(46, 24, 46, 34, 62, 29);
      // 铭牌
      g.fillStyle(0xF7EBCE); g.fillRoundedRect(16, 6, 56, 13, 3);
      g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(16, 6, 56, 13, 3);
      g.fillStyle(0x9A6A3C); g.fillRect(21, 11, 46, 2);
    });},

    _ul_three_laws_wide(s) { this._makeRect(s, 'ul_three_laws_wide', 184, 140, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(92, 132, 156, 12);
      // 顶部三角楣
      g.fillStyle(0xCEC19C); g.fillTriangle(24, 30, 160, 30, 92, 6);
      g.fillStyle(0xE3D8B6); g.fillTriangle(28, 29, 156, 29, 92, 9);
      g.fillStyle(0x9A8C6E); g.fillRect(20, 28, 144, 6);
      g.lineStyle(2, 0x7E7358); g.strokeTriangle(24, 30, 160, 30, 92, 6);
      const col = (cx, accent, aname) => {
        // 柱基
        g.fillStyle(0x8B7E60); g.fillRect(cx - 22, 112, 44, 12);
        g.fillStyle(0xB0A280); g.fillRect(cx - 22, 110, 44, 4);
        g.fillStyle(0x6E6348); g.fillRect(cx - 22, 121, 44, 3);
        // 柱身
        g.fillStyle(0xEFE8D6); g.fillRect(cx - 16, 44, 32, 68);
        // 凹槽
        g.fillStyle(0x000000, 0.08); for (let i = -2; i <= 2; i++) g.fillRect(cx + i * 7 - 1, 44, 2, 68);
        g.fillStyle(0xFFFFFF, 0.4); g.fillRect(cx - 16, 44, 4, 68);
        g.fillStyle(0x000000, 0.1); g.fillRect(cx + 12, 44, 4, 68);
        // 柱头
        g.fillStyle(0xB0A280); g.fillRect(cx - 20, 34, 40, 12);
        g.fillStyle(0xCEC19C); g.fillRect(cx - 20, 34, 40, 4);
        g.fillStyle(0x6E6348); g.fillRect(cx - 20, 44, 40, 2);
        // 法则色环
        g.fillStyle(accent); g.fillRect(cx - 16, 38, 32, 5);
        g.lineStyle(2, 0x6E6348); g.strokeRect(cx - 16, 44, 32, 68);
      };
      col(40, 0x4AA96C);
      col(92, 0x4F86C6);
      col(144, 0xF2C14E);
      // 铭牌
      g.fillStyle(0xF7EBCE); g.fillRoundedRect(48, 2, 88, 12, 3);
      g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(48, 2, 88, 12, 3);
    });},

    // --- 底层逻辑：精细大模型 ---
    _ul_fish_big(s) { this._makeRect(s, 'ul_fish_big', 100, 104, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(50, 98, 80, 11);
      // 桌
      g.fillStyle(0x7A4E2E); g.fillRoundedRect(10, 62, 80, 24, 4);
      g.fillStyle(0x8B5E3C); g.fillRoundedRect(10, 62, 80, 10, 4);
      g.fillStyle(0xA9784B); g.fillRect(14, 64, 72, 3);
      g.fillStyle(0x5E3A20); g.fillRect(16, 86, 8, 16); g.fillRect(76, 86, 8, 16);
      g.lineStyle(2, 0x4A2E18); g.strokeRoundedRect(10, 62, 80, 24, 4);
      // 公式牌
      g.fillStyle(0xF7EBCE); g.fillRoundedRect(16, 65, 68, 16, 3);
      g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(16, 65, 68, 16, 3);
      g.fillStyle(0x4F86C6); g.fillRect(21, 69, 20, 3);
      g.fillStyle(0xE85D75); g.fillRect(44, 69, 10, 3);
      g.fillStyle(0xF2C14E); g.fillRect(57, 69, 22, 3);
      g.fillStyle(0x9A6A3C); g.fillRect(21, 75, 56, 2);
      // 网内水
      g.fillStyle(0xBFE3F5, 0.6); g.fillCircle(47, 36, 22);
      // 橙鱼
      g.fillStyle(0xF08A3C); g.fillEllipse(41, 36, 16, 9); g.fillStyle(0xFFB066); g.fillEllipse(40, 34, 9, 4);
      g.fillStyle(0xE0762C); g.fillTriangle(28, 36, 20, 30, 20, 42);
      g.fillStyle(0x2A2A2A); g.fillCircle(46, 34, 1.8);
      // 蓝鱼
      g.fillStyle(0x4F86C6); g.fillEllipse(59, 42, 12, 7); g.fillStyle(0x86B8E6); g.fillEllipse(58, 40, 6, 3);
      g.fillStyle(0x3A6FB0); g.fillTriangle(69, 42, 75, 37, 75, 47);
      g.fillStyle(0x2A2A2A); g.fillCircle(62, 41, 1.6);
      // 网格
      g.lineStyle(1, 0x4A6B7A, 0.5);
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(47 + i * 8, 15); g.lineTo(47 + i * 8, 57); g.strokePath(); }
      for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(26, 36 + j * 8); g.lineTo(68, 36 + j * 8); g.strokePath(); }
      // 网圈+柄
      g.lineStyle(3, 0x5E3A20); g.strokeCircle(47, 36, 22);
      g.lineStyle(4, 0x7A4E2E); g.beginPath(); g.moveTo(65, 52); g.lineTo(84, 68); g.strokePath();
    });},

    _ul_funnel_big(s) { this._makeRect(s, 'ul_funnel_big', 104, 128, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(52, 120, 66, 11);
      const bands = [
        { top: 0xA6DBF7, base: 0x8ED0F5, sh: 0x6FB8E4 },
        { top: 0x74A6E0, base: 0x5C9BDC, sh: 0x4682C4 },
        { top: 0x5A8FD0, base: 0x3F79C4, sh: 0x2F63A8 },
        { top: 0x3D6FB0, base: 0x2A5AA0, sh: 0x1F4680 }
      ];
      for (let i = 0; i < 4; i++) {
        const wt = 84 - i * 15;
        const wb = 84 - (i + 1) * 15;
        const cy = 14 + i * 22;
        const b = bands[i];
        g.fillStyle(b.base);
        g.beginPath();
        g.moveTo(52 - wt / 2, cy); g.lineTo(52 + wt / 2, cy);
        g.lineTo(52 + wb / 2, cy + 22); g.lineTo(52 - wb / 2, cy + 22); g.closePath(); g.fillPath();
        // 顶亮边
        g.fillStyle(b.top); g.fillRect(52 - wt / 2, cy, wt, 3);
        // 左高光
        g.fillStyle(0xFFFFFF, 0.28); g.beginPath(); g.moveTo(52 - wt / 2, cy); g.lineTo(52 - wt / 2 + 6, cy); g.lineTo(52 - wb / 2 + 6, cy + 22); g.lineTo(52 - wb / 2, cy + 22); g.closePath(); g.fillPath();
        // 底暗边
        g.fillStyle(b.sh); g.fillRect(52 - wb / 2, cy + 19, wb, 3);
      }
      // 出料口
      g.fillStyle(0x1F4680); g.fillRect(47, 102, 10, 12);
      g.fillStyle(0x14345E); g.fillRect(47, 112, 10, 3);
      // 滴落
      g.fillStyle(0x8ED0F5); g.fillCircle(52, 122, 2.5);
    });},

    _ul_snowball_big(s) { this._makeRect(s, 'ul_snowball_big', 124, 96, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(62, 88, 100, 11);
      // 斜坡
      g.fillStyle(0x8794A2); g.beginPath(); g.moveTo(8, 84); g.lineTo(116, 84); g.lineTo(116, 60); g.lineTo(8, 78); g.closePath(); g.fillPath();
      g.fillStyle(0xAEBCC8); g.beginPath(); g.moveTo(8, 78); g.lineTo(116, 60); g.lineTo(116, 65); g.lineTo(8, 82); g.closePath(); g.fillPath();
      g.fillStyle(0xFFFFFF, 0.5); g.beginPath(); g.moveTo(8, 78); g.lineTo(116, 60); g.lineTo(116, 62); g.lineTo(8, 79.5); g.closePath(); g.fillPath();
      // 雪球（渐大）
      const balls = [[104, 50, 8], [82, 54, 13], [54, 58, 18], [24, 66, 25]];
      balls.forEach(([x, y, r]) => {
        g.fillStyle(0xCBD8EA); g.fillCircle(x, y + 1, r);
        g.fillStyle(0xF4F8FF); g.fillCircle(x, y, r);
        g.fillStyle(0xD8E4F2); g.fillCircle(x + r * 0.32, y + r * 0.34, r * 0.5);
        g.fillStyle(0xFFFFFF); g.fillCircle(x - r * 0.34, y - r * 0.36, r * 0.34);
        g.lineStyle(1.5, 0xAEC0D6, 0.7); g.strokeCircle(x, y, r);
      });
      // 闪光
      g.fillStyle(0xFFFFFF); g.fillRect(16, 52, 2, 6); g.fillRect(13, 55, 6, 2);
      // 运动箭头
      g.lineStyle(4, 0xE85D75, 0.9); g.beginPath(); g.moveTo(98, 38); g.lineTo(26, 52); g.strokePath();
      g.fillStyle(0xE85D75); g.fillTriangle(26, 45, 26, 59, 12, 52);
    });},

    _ul_dice_big(s) { this._makeRect(s, 'ul_dice_big', 128, 96, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(64, 88, 104, 11);
      const die = (x, y, pips) => {
        // 侧面（立体）
        g.fillStyle(0xD8C39A); g.beginPath(); g.moveTo(x, y + 32); g.lineTo(x + 6, y + 38); g.lineTo(x + 36, y + 38); g.lineTo(x + 30, y + 32); g.closePath(); g.fillPath();
        g.fillStyle(0xC9B488); g.beginPath(); g.moveTo(x + 30, y); g.lineTo(x + 36, y + 6); g.lineTo(x + 36, y + 38); g.lineTo(x + 30, y + 32); g.closePath(); g.fillPath();
        // 正面
        g.fillStyle(0xF9EED2); g.fillRoundedRect(x, y, 30, 32, 5);
        g.fillStyle(0xFFFFFF, 0.5); g.fillRect(x + 3, y + 3, 24, 3);
        g.lineStyle(2, 0x8B5A3C); g.strokeRoundedRect(x, y, 30, 32, 5);
        g.fillStyle(0x2C2C36); pips.forEach(([px, py]) => { g.fillCircle(x + px, y + py, 3.2); });
        g.fillStyle(0xE85D75); pips.forEach(([px, py]) => { g.fillCircle(x + px - 0.8, y + py - 0.8, 1.2); });
      };
      die(8, 28, [[8, 9], [22, 23], [15, 16]]);
      die(40, 42, [[8, 8], [22, 8], [8, 24], [22, 24]]);
      // 饼图
      const cx = 96, cy = 46, r = 27;
      const segs = [[0, 0.5, 0x4F86C6], [0.5, 0.8, 0x4AA96C], [0.8, 0.95, 0xF2C14E], [0.95, 1, 0xE85D75]];
      g.fillStyle(0x2C2C36, 0.25); g.fillCircle(cx, cy + 2, r);
      segs.forEach(([a, b, c]) => {
        g.fillStyle(c); g.beginPath(); g.moveTo(cx, cy);
        g.arc(cx, cy, r, a * Math.PI * 2 - Math.PI / 2, b * Math.PI * 2 - Math.PI / 2); g.closePath(); g.fillPath();
      });
      g.lineStyle(2, 0xFFFFFF, 0.6); g.strokeCircle(cx, cy, r);
      g.fillStyle(0xFFFFFF); g.fillCircle(cx, cy, 7); g.fillStyle(0x4F86C6); g.fillCircle(cx, cy, 3);
    });},

    _ul_gears_big(s) { this._makeRect(s, 'ul_gears_big', 136, 108, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(68, 100, 112, 11);
      const gear = (cx, cy, r, c, cd, ch) => {
        // 齿（梯形）
        g.fillStyle(cd);
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5;
          const ox = Math.cos(a), oy = Math.sin(a);
          const bx = cx + ox * (r - 2), by = cy + oy * (r - 2);
          const tx = cx + ox * (r + 6), ty = cy + oy * (r + 6);
          const px = -oy, py = ox;
          g.beginPath();
          g.moveTo(bx + px * 5, by + py * 5); g.lineTo(bx - px * 5, by - py * 5);
          g.lineTo(tx - px * 3, ty - py * 3); g.lineTo(tx + px * 3, ty + py * 3); g.closePath(); g.fillPath();
        }
        // 主体
        g.fillStyle(c); g.fillCircle(cx, cy, r);
        g.fillStyle(ch); g.fillCircle(cx - r * 0.28, cy - r * 0.28, r * 0.5);
        g.fillStyle(cd); g.fillCircle(cx, cy, r * 0.5);
        g.fillStyle(0x2A2A33); g.fillCircle(cx, cy, r * 0.34);
        g.fillStyle(0x14141A); g.fillCircle(cx, cy, r * 0.16);
        g.lineStyle(2, 0x2A2A33, 0.6); g.strokeCircle(cx, cy, r);
      };
      gear(38, 62, 24, 0xF2C14E, 0xD9A227, 0xF9D66A);
      gear(80, 46, 20, 0x4AA96C, 0x36854F, 0x6FC98A);
      gear(112, 68, 17, 0x4F86C6, 0x3A6FB0, 0x82AEE2);
      // × 符号
      g.fillStyle(0xFFFFFF); g.fillCircle(60, 56, 6); g.lineStyle(2, 0xE85D75); g.beginPath(); g.moveTo(57, 53); g.lineTo(63, 59); g.moveTo(63, 53); g.lineTo(57, 59); g.strokePath();
      g.fillStyle(0xFFFFFF); g.fillCircle(97, 58, 6); g.lineStyle(2, 0xE85D75); g.beginPath(); g.moveTo(94, 55); g.lineTo(100, 61); g.moveTo(100, 55); g.lineTo(94, 61); g.strokePath();
    });},

    _ul_value_big(s) { this._makeRect(s, 'ul_value_big', 116, 112, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(58, 106, 88, 11);
      // 底座
      g.fillStyle(0x6E4A2C); g.fillRoundedRect(34, 92, 48, 12, 3);
      g.fillStyle(0x8B5E3C); g.fillRoundedRect(34, 90, 48, 6, 3);
      g.lineStyle(2, 0x4A2E18); g.strokeRoundedRect(34, 90, 48, 14, 3);
      // 立柱
      g.fillStyle(0x8B5E3C); g.fillRect(52, 28, 12, 64);
      g.fillStyle(0xA9784B); g.fillRect(52, 28, 4, 64);
      g.fillStyle(0x6E4A2C); g.fillRect(60, 28, 4, 64);
      // 横梁
      g.fillStyle(0xE6B422); g.fillRoundedRect(14, 28, 88, 7, 3);
      g.fillStyle(0xF6D46A); g.fillRect(16, 29, 84, 2);
      g.fillStyle(0xF2C14E); g.fillCircle(58, 31, 8); g.fillStyle(0xFFF0B8); g.fillCircle(56, 29, 3);
      // 链
      g.lineStyle(2, 0x8A8A96); g.beginPath(); g.moveTo(20, 32); g.lineTo(20, 54); g.moveTo(96, 32); g.lineTo(96, 54); g.strokePath();
      // 左盘（给予=礼物）
      g.fillStyle(0x3A6FB0); g.beginPath(); g.moveTo(6, 54); g.lineTo(34, 54); g.lineTo(28, 66); g.lineTo(12, 66); g.closePath(); g.fillPath();
      g.fillStyle(0x4F86C6); g.fillRect(14, 46, 12, 9); g.fillStyle(0xE85D75); g.fillRect(19, 44, 2, 11); g.fillStyle(0xF2C14E); g.fillRect(14, 49, 12, 2);
      // 右盘（需要=心）
      g.fillStyle(0xC8455C); g.beginPath(); g.moveTo(76, 54); g.lineTo(104, 54); g.lineTo(98, 66); g.lineTo(82, 66); g.closePath(); g.fillPath();
      g.fillStyle(0xE85D75); g.fillCircle(87, 49, 4); g.fillCircle(93, 49, 4); g.fillTriangle(83, 50, 97, 50, 90, 57);
      g.lineStyle(2, 0x2A2A33, 0.4); g.beginPath(); g.moveTo(6, 54); g.lineTo(34, 54); g.moveTo(76, 54); g.lineTo(104, 54); g.strokePath();
    });},

    _ul_rings_big(s) { this._makeRect(s, 'ul_rings_big', 140, 92, g => {
      g.fillStyle(0x000000, 0.12); g.fillEllipse(70, 84, 118, 10);
      const ring = (cx, cy, c, cd, ch) => {
        g.fillStyle(c, 0.12); g.fillCircle(cx, cy, 24);
        g.lineStyle(9, cd, 1); g.strokeCircle(cx, cy, 25);
        g.lineStyle(6, c, 1); g.strokeCircle(cx, cy, 25);
        g.lineStyle(2, ch, 0.8); g.strokeCircle(cx, cy - 1, 27);
      };
      ring(38, 40, 0xE85D75, 0xB83A50, 0xF2879A);
      ring(70, 46, 0x4F86C6, 0x3A6FB0, 0x86B8E6);
      ring(102, 40, 0xF2C14E, 0xD1A02A, 0xF9D877);
    });},

    _ul_fountain_big(s) { this._makeRect(s, 'ul_fountain_big', 108, 124, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(54, 116, 88, 11);
      const basin = (cy, rw, rh) => {
        g.fillStyle(0x7E8E9C); g.fillEllipse(54, cy + 3, rw, rh);
        g.fillStyle(0x9FAFBD); g.fillEllipse(54, cy, rw, rh);
        g.fillStyle(0x5FC6E0); g.fillEllipse(54, cy - 1, rw - 8, rh - 4);
        g.fillStyle(0x8EDCF0); g.fillEllipse(54, cy - 2, rw - 14, rh - 6);
        g.fillStyle(0xFFFFFF, 0.35); g.fillEllipse(48, cy - 3, (rw - 22) / 2, 2);
      };
      basin(102, 42, 12);
      g.fillStyle(0x9FAFBD); g.fillRect(50, 74, 8, 26);
      basin(74, 28, 9);
      g.fillStyle(0x9FAFBD); g.fillRect(51, 54, 6, 18);
      basin(50, 18, 6);
      // 水柱
      g.fillStyle(0x8EDCF0); g.fillRect(52, 22, 4, 26);
      g.fillStyle(0xBEEBFA); g.fillRect(52, 20, 4, 6);
      // 水花
      g.fillStyle(0xCDEFFA); g.fillCircle(54, 18, 4); g.fillCircle(44, 30, 3); g.fillCircle(64, 30, 3); g.fillCircle(40, 44, 2.5); g.fillCircle(68, 44, 2.5);
      g.fillStyle(0xFFFFFF, 0.7); g.fillCircle(53, 16, 1.5);
    });},

    _ul_vault_big(s) { this._makeRect(s, 'ul_vault_big', 104, 104, g => {
      g.fillStyle(0x000000, 0.13); g.fillEllipse(52, 98, 82, 11);
      // 柜体
      g.fillStyle(0x3E3E4A); g.fillRoundedRect(10, 10, 84, 82, 7);
      g.fillStyle(0x565663); g.fillRoundedRect(10, 10, 84, 12, 7);
      g.fillStyle(0x2C2C36); g.fillRect(14, 86, 76, 4);
      g.lineStyle(2, 0x1E1E26); g.strokeRoundedRect(10, 10, 84, 82, 7);
      // 铆钉
      g.fillStyle(0xCFCF3A); [[18, 18], [86, 18], [18, 84], [86, 84]].forEach(([x, y]) => { g.fillCircle(x, y, 3); g.fillStyle(0xF2F27A); g.fillCircle(x - 0.8, y - 0.8, 1.2); g.fillStyle(0xCFCF3A); });
      // 门盘
      g.fillStyle(0x5A5A68); g.fillCircle(52, 51, 33);
      g.fillStyle(0x71717F); g.fillCircle(52, 51, 30);
      g.fillStyle(0x8A8A98); g.fillCircle(52 - 8, 51 - 8, 16);
      g.fillStyle(0x5A5A68); g.fillCircle(52, 51, 22);
      g.lineStyle(2, 0x3E3E4A); g.strokeCircle(52, 51, 30); g.strokeCircle(52, 51, 22);
      // 金心
      g.fillStyle(0xE6B422); g.fillCircle(52, 51, 15);
      g.fillStyle(0xF2C14E); g.fillCircle(52, 51, 12);
      g.fillStyle(0xFFF0B8); g.fillCircle(48, 47, 4);
      // 手轮辐条
      g.lineStyle(4, 0x3E3E4A);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(52 - Math.cos(a) * 21, 51 - Math.sin(a) * 21); g.lineTo(52 + Math.cos(a) * 21, 51 + Math.sin(a) * 21); g.strokePath(); }
      g.fillStyle(0x2C2C36); g.fillCircle(52, 51, 5);
      g.fillStyle(0xCFCF3A); g.fillCircle(52, 51, 2.5);
    });}
  };

  // ==================== MAP BUILDER ====================
  // 根据 palaceConfig.map 数据构建地图
  function buildBackgroundMap(scene, mapCfg, bgCfg) {
    const TILE = mapCfg.tileSize || 32;
    const W = mapCfg.width;
    const H = mapCfg.height;
    scene.mapWidth = W;
    scene.mapHeight = H;
    scene.walls = scene.physics.add.staticGroup();

    const worldW = bgCfg.width || W * TILE;
    const worldH = bgCfg.height || H * TILE;
    scene.add.image(worldW / 2, worldH / 2, bgCfg.key)
      .setDepth(-10)
      .setOrigin(0.5);

    (mapCfg.blockers || []).forEach(block => {
      for (let x = block.x[0]; x <= block.x[1]; x++) {
        for (let y = block.y[0]; y <= block.y[1]; y++) {
          const collider = scene.add.rectangle(x * TILE + TILE / 2, y * TILE + TILE / 2, TILE, TILE);
          scene.physics.add.existing(collider, true);
          scene.walls.add(collider);
        }
      }
    });

    const doorSet = new Set();
    (mapCfg.doorways || []).forEach(d => { doorSet.add(`${d.x},${d.y}`); });
    const wallSet = new Set();
    (mapCfg.walls || []).forEach(w => {
      if (w.type === 'border') {
        for (let x = 0; x < W; x++) { wallSet.add(`${x},0`); wallSet.add(`${x},${H - 1}`); }
        for (let y = 0; y < H; y++) { wallSet.add(`0,${y}`); wallSet.add(`${W - 1},${y}`); }
      }
    });
    wallSet.forEach(key => {
      if (doorSet.has(key)) return;
      const [x, y] = key.split(',').map(Number);
      const collider = scene.add.rectangle(x * TILE + TILE / 2, y * TILE + TILE / 2, TILE, TILE);
      scene.physics.add.existing(collider, true);
      scene.walls.add(collider);
    });
  }

  function buildMap(scene, mapCfg) {
    const W = mapCfg.width, H = mapCfg.height;
    const TILE = 32;
    scene.mapWidth = W;
    scene.mapHeight = H;
    scene.walls = scene.physics.add.staticGroup();
    scene.add.rectangle(W * TILE / 2, H * TILE / 2, W * TILE, H * TILE, 0xc8955f)
      .setDepth(-10);

    // 构建快速查找：每个 tile 属于哪个 zone
    const zoneMap = {};
    (mapCfg.zones || []).forEach(zone => {
      for (let x = zone.x[0]; x <= zone.x[1]; x++) {
        for (let y = zone.y[0]; y <= zone.y[1]; y++) {
          zoneMap[`${x},${y}`] = zone;
        }
      }
    });

    // 构建墙壁查找
    const wallSet = new Set();
    (mapCfg.walls || []).forEach(w => {
      if (w.type === 'border') {
        for (let x = 0; x < W; x++) { wallSet.add(`${x},0`); wallSet.add(`${x},${H-1}`); }
        for (let y = 0; y < H; y++) { wallSet.add(`0,${y}`); wallSet.add(`${W-1},${y}`); }
      } else if (w.x !== undefined && w.y !== undefined) {
        // 单点墙
        if (Array.isArray(w.y)) {
          for (let y = w.y[0]; y <= w.y[1]; y++) wallSet.add(`${w.x},${y}`);
        } else {
          wallSet.add(`${w.x},${w.y}`);
        }
      } else if (w.rect) {
        // 矩形区域
        for (let x = w.rect.x[0]; x <= w.rect.x[1]; x++) {
          for (let y = w.rect.y[0]; y <= w.rect.y[1]; y++) {
            if (!w.filter || w.filter(x, y)) wallSet.add(`${x},${y}`);
          }
        }
      }
    });

    // 构建门洞查找
    const doorSet = new Set();
    (mapCfg.doorways || []).forEach(d => { doorSet.add(`${d.x},${d.y}`); });

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        // 地板
        let floorKey = 'floor_wood';
        const zone = zoneMap[`${x},${y}`];
        if (zone) floorKey = zone.floor;

        scene.add.image(x * TILE + TILE/2, y * TILE + TILE/2, floorKey).setDepth(0);

        // 墙壁
        if (wallSet.has(`${x},${y}`) && !doorSet.has(`${x},${y}`)) {
          let wallKey = 'wall_beige';
          if (zone && zone.wall) wallKey = zone.wall;
          // 也检查墙壁定义中的 key
          const wallDef = (mapCfg.walls || []).find(w => {
            if (w.x !== undefined && w.y !== undefined) {
              if (Array.isArray(w.y)) return w.x === x && y >= w.y[0] && y <= w.y[1];
              return w.x === x && w.y === y;
            }
            if (w.rect) {
              const inRect = x >= w.rect.x[0] && x <= w.rect.x[1] && y >= w.rect.y[0] && y <= w.rect.y[1];
              return inRect && (!w.filter || w.filter(x, y));
            }
            return false;
          });
          if (wallDef && wallDef.key) wallKey = wallDef.key;

          scene.add.image(x * TILE + TILE/2, y * TILE + TILE/2, wallKey).setDepth(0.5);
          const collider = scene.add.rectangle(x * TILE + TILE/2, y * TILE + TILE/2, TILE, TILE);
          scene.physics.add.existing(collider, true);
          scene.walls.add(collider);
        }
      }
    }
  }

  // ==================== MAIN SCENE CLASS ====================
  class PalaceScene extends Phaser.Scene {
    constructor(cfg) {
      super({ key: 'PalaceScene' });
      this._cfg = cfg; // palaceConfig
    }

    preload() {
      (this._cfg.tileAssets || []).forEach(asset => {
        this.load.image(asset.key, asset.path);
      });

      if (this._cfg.backgroundImage) {
        this.load.image(this._cfg.backgroundImage.key, this._cfg.backgroundImage.path);
      }

      // 加载角色精灵图
      (this._cfg.characters || []).forEach(ch => {
        this.load.spritesheet(ch.key, ch.path, { frameWidth: 32, frameHeight: 32 });
      });

      // 生成内置纹理
      TextureFactory.generateAll(this);
    }

    create() {
      const cfg = this._cfg;
      this.TILE = 32;

      // 外部精灵图 NEAREST 滤镜
      (cfg.characters || []).forEach(ch => {
        if (this.textures.exists(ch.key)) {
          this.textures.get(ch.key).setFilter(Phaser.Textures.FilterMode.NEAREST);
        }
      });
      Object.keys(this.textures.list).forEach(key => {
        if (key !== '__DEFAULT' && key !== '__MISSING' && key !== '__WHITE') {
          const filter = (cfg.backgroundImage?.key === key)
            ? Phaser.Textures.FilterMode.LINEAR
            : Phaser.Textures.FilterMode.NEAREST;
          this.textures.get(key).setFilter(filter);
        }
      });

      // 构建地图
      if (cfg.map?.mode === 'background' && cfg.backgroundImage) {
        buildBackgroundMap(this, cfg.map, cfg.backgroundImage);
      } else {
        buildMap(this, cfg.map);
      }

      // 玩家
      this._createPlayer(cfg);

      // 概念物品
      this._createObjects(cfg);

      // 装饰（背景图模式默认跳过，避免遮挡预览图）
      if (cfg.map?.mode !== 'background') {
        this._createDecorations(cfg);
      } else {
        this.decorations = [];
      }

      // NPC
      this._createNPCs(cfg);

      // 相机
      this._applyResponsiveCamera();
      this.cameraFollowStarted = false;
      if (this._shouldCenterMapOnStart()) {
        this._centerCameraOnMap();
      } else {
        this._startCameraFollow();
      }
      this.scale.on('resize', () => {
        this._applyResponsiveCamera();
        if (!this.cameraFollowStarted && this._shouldCenterMapOnStart()) {
          this._centerCameraOnMap();
        }
        this._layoutDialogBox();
      });

      // 输入
      this._setupInput();

      // 粒子
      this._createParticles(cfg);

      // 对话框
      this._createDialogBox();

      // 游戏化层（进度 / 光标 / 奖励 / 通关）
      this._initGameplay(cfg);
    }

    update(time, delta) {
      this._handleMovement();
      this._updateObjectAnims(time);
      this._updateDepthSorting();
      this._checkProximity();
    }

    _applyResponsiveCamera() {
      const cfg = this._cfg;
      const worldW = this.mapWidth * this.TILE;
      const worldH = this.mapHeight * this.TILE;
      const viewportW = this.scale.gameSize?.width || this.game.config.width;
      const viewportH = this.scale.gameSize?.height || this.game.config.height;
      const minScrollablePixels = (cfg.minScrollableTiles ?? 3) * this.TILE;
      const baseZoom = cfg.cameraZoom ?? 1.0;
      const maxZoom = cfg.maxCameraZoom ?? 1.7;
      const zoomForHorizontalScroll = viewportW / Math.max(1, worldW - minScrollablePixels);
      const zoomForVerticalScroll = viewportH / Math.max(1, worldH - minScrollablePixels);
      const fillViewportZoom = Math.max(viewportW / worldW, viewportH / worldH);
      const scrollFriendlyZoom = Math.min(maxZoom, Math.max(baseZoom, zoomForHorizontalScroll, zoomForVerticalScroll));
      const zoom = Math.max(fillViewportZoom, scrollFriendlyZoom);

      this.cameras.main.setBounds(0, 0, worldW, worldH);
      this.cameras.main.setSize(viewportW, viewportH);
      this.cameras.main.setZoom(zoom);
      this.cameras.main.roundPixels = true;
      this.physics.world.setBounds(0, 0, worldW, worldH);
    }

    _shouldCenterMapOnStart() {
      const cfg = this._cfg;
      if (cfg.centerMapOnLargeViewport === false) return false;
      const viewportW = this.scale.gameSize?.width || this.game.config.width;
      const viewportH = this.scale.gameSize?.height || this.game.config.height;
      const minW = cfg.largeViewportWidth ?? 900;
      const minH = cfg.largeViewportHeight ?? 640;
      return viewportW >= minW && viewportH >= minH;
    }

    _centerCameraOnMap() {
      const worldW = this.mapWidth * this.TILE;
      const worldH = this.mapHeight * this.TILE;
      const camera = this.cameras.main;
      const visibleH = camera.height / camera.zoom;
      const initialPlayerBottomPadding = this._cfg.initialPlayerBottomPadding ?? 48;
      const idealCenterY = Math.max(worldH / 2, this.player.y + initialPlayerBottomPadding - visibleH / 2);
      const minCenterY = visibleH / 2;
      const maxCenterY = Math.max(minCenterY, worldH - visibleH / 2);
      const centerY = Phaser.Math.Clamp(idealCenterY, minCenterY, maxCenterY);
      this.cameras.main.stopFollow();
      this.cameras.main.centerOn(worldW / 2, centerY);
    }

    _startCameraFollow() {
      if (this.cameraFollowStarted) return;
      this.cameraFollowStarted = true;
      this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    }

    _updateDepthSorting() {
      if (this.player) this.player.setDepth(this.player.y + 16);
      (this.objects || []).forEach(obj => obj.setDepth(obj.y));
      (this.decorations || []).forEach(obj => {
        if (obj.fixedDepth !== undefined) {
          obj.setDepth(obj.fixedDepth);
        } else {
          obj.setDepth(obj.y + (obj.depthOffset || 0));
        }
      });
      (this.objectMarkers || []).forEach(marker => marker.setDepth(9000));
      (this.npcs || []).forEach(n => n.sprite.setDepth(n.sprite.y + 16));
    }

    // ==================== PLAYER ====================
    _createPlayer(cfg) {
      const pc = cfg.player;
      const TILE = this.TILE || 32;
      const startX = pc.startPx !== undefined ? pc.startPx : (pc.startX || 15) * TILE + TILE / 2;
      const startY = pc.startPy !== undefined ? pc.startPy : (pc.startY || 20) * TILE + TILE / 2;
      const sheetKey = pc.spriteKey || 'player_sheet';

      this.player = this.physics.add.sprite(startX, startY, sheetKey, 1);
      this.player.setDepth(startY + 16);
      this.player.setCollideWorldBounds(true);
      this.player.setSize(16, 16);
      this.player.setOffset(8, 16);
      this.physics.add.collider(this.player, this.walls);

      // 行走动画
      this.anims.create({ key: 'walk_down',  frames: this.anims.generateFrameNumbers(sheetKey, { frames: [0,1,2,1] }), frameRate: 8, repeat: -1 });
      this.anims.create({ key: 'walk_left',  frames: this.anims.generateFrameNumbers(sheetKey, { frames: [3,4,5,4] }), frameRate: 8, repeat: -1 });
      this.anims.create({ key: 'walk_right', frames: this.anims.generateFrameNumbers(sheetKey, { frames: [6,7,8,7] }), frameRate: 8, repeat: -1 });
      this.anims.create({ key: 'walk_up',    frames: this.anims.generateFrameNumbers(sheetKey, { frames: [9,10,11,10] }), frameRate: 8, repeat: -1 });

      this.playerDir = 'down';
      this.isMoving = false;
    }

    // ==================== OBJECTS ====================
    _createObjects(cfg) {
      this.objects = [];
      this.objectMarkers = [];
      const TILE = this.TILE || 32;
      const hideSprites = cfg.hideObjectSprites || cfg.map?.mode === 'background';
      (cfg.objects || []).forEach(def => {
        const x = def.px !== undefined ? def.px : def.x * TILE + TILE / 2;
        const y = def.py !== undefined ? def.py : def.y * TILE + TILE / 2;
        let sprite;
        if (hideSprites || def.hidden) {
          sprite = this.add.sprite(x, y, 'interaction_marker');
          sprite.setVisible(false);
          sprite.setActive(true);
        } else {
          sprite = this.add.sprite(x, y, def.key);
          sprite.setScale(def.scale ?? 0.8);
        }
        sprite.setDepth(sprite.y);
        if (def.alpha !== undefined) sprite.setAlpha(def.alpha);
        sprite.objData = def;
        this.objects.push(sprite);

        if (!hideSprites && !def.hidden) {
          const marker = this.add.sprite(sprite.x + (def.markerOffsetX || 0), sprite.y - (def.markerOffsetY ?? 30), 'interaction_marker');
          marker.setScale(def.markerScale ?? 0.65);
          marker.setDepth(9000);
          marker.setData('baseY', marker.y);
          marker.setData('target', sprite);
          this.objectMarkers.push(marker);
        }
      });
    }

    // ==================== DECORATIONS ====================
    _createDecorations(cfg) {
      this.decorations = [];
      (cfg.decorations || []).forEach(d => {
        const sprite = this.add.sprite(d.x * 32 + 16, d.y * 32 + 16, d.key);
        sprite.setScale(d.scale ?? 1);
        sprite.depthOffset = d.depthOffset || 0;
        if (d.depth !== undefined) sprite.fixedDepth = d.depth;
        sprite.setDepth(d.depth !== undefined ? d.depth : sprite.y + sprite.depthOffset);
        if (d.alpha !== undefined) sprite.setAlpha(d.alpha);
        if (d.flipX) sprite.setFlipX(true);
        if (d.angle) sprite.setAngle(d.angle);
        this.decorations.push(sprite);
      });
    }

    // ==================== NPCs ====================
    _createNPCs(cfg) {
      this.npcs = [];
      (cfg.npcs || []).forEach(n => {
        const sprite = this.add.sprite(n.x * 32 + 16, n.y * 32 + 16, n.spriteKey, n.frame || 1);
        sprite.setDepth(sprite.y + 16);
        if (n.flipX) sprite.setFlipX(true);
        this.npcs.push({ sprite, name: n.name });
      });
    }

    // ==================== INPUT ====================
    _setupInput() {
      this.mobileInput = { up: false, down: false, left: false, right: false };
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = this.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
      });

      this.input.keyboard.on('keydown-SPACE', () => {
        if (this.isDialogOpen) {
          this._advanceDialog();
        } else {
          this._interact();
        }
      });

      this.input.on('pointerdown', (pointer) => {
        if (this.isDialogOpen) return;

        const worldPoint = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const radius = this._cfg.interactionRadius ?? (this._cfg.map?.mode === 'background' ? 72 : 50);
        this.objects.forEach(obj => {
          const dist = Phaser.Math.Distance.Between(worldPoint.x, worldPoint.y, obj.x, obj.y);
          if (dist < radius + 16) {
            this._showInfo(obj.objData);
          }
        });
      });
      this._ensureMobileControls();
    }

    _ensureMobileControls() {
      if (this.mobileControls) return;
      const styleId = 'memory-palace-mobile-controls-style';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          #mobile-controls {
            position: fixed; inset: auto 0 0 0; z-index: 12000; display: none;
            pointer-events: none; padding: 0 18px calc(16px + env(safe-area-inset-bottom));
            touch-action: none;
          }
          #mobile-controls .mobile-joystick {
            position: absolute; left: 18px; bottom: calc(18px + env(safe-area-inset-bottom));
            width: 136px; height: 136px; border: 2px solid rgba(255,255,255,0.55);
            border-radius: 50%; pointer-events: auto; touch-action: none;
            background:
              radial-gradient(circle at center, rgba(255,255,255,0.16) 0 18%, transparent 19%),
              linear-gradient(90deg, transparent 48%, rgba(255,255,255,0.18) 49% 51%, transparent 52%),
              linear-gradient(0deg, transparent 48%, rgba(255,255,255,0.18) 49% 51%, transparent 52%),
              rgba(35, 27, 22, 0.52);
            box-shadow: 0 6px 18px rgba(0,0,0,0.32);
          }
          #mobile-controls .mobile-joystick-knob {
            position: absolute; left: 50%; top: 50%; width: 48px; height: 48px;
            border: 2px solid rgba(255,255,255,0.78); border-radius: 50%;
            background: rgba(233, 181, 74, 0.78); transform: translate(-50%, -50%);
            box-shadow: 0 4px 12px rgba(0,0,0,0.35); pointer-events: none;
          }
          #mobile-controls .mobile-joystick.active .mobile-joystick-knob {
            background: rgba(233, 181, 74, 0.96);
          }
          #mobile-controls .mobile-btn {
            position: absolute; width: 44px; height: 44px; border: 2px solid rgba(255,255,255,0.75);
            border-radius: 12px; background: rgba(35, 27, 22, 0.58); color: #fff;
            font: 700 20px/1 Microsoft YaHei, PingFang SC, sans-serif;
            box-shadow: 0 4px 12px rgba(0,0,0,0.28); touch-action: none;
            -webkit-user-select: none; user-select: none;
          }
          #mobile-controls .mobile-btn:active, #mobile-controls .mobile-btn.active {
            background: rgba(233, 181, 74, 0.86); transform: translateY(1px);
          }
          #mobile-controls .mobile-action {
            right: 22px; bottom: calc(26px + env(safe-area-inset-bottom)); width: 76px; height: 76px;
            border-radius: 50%; font-size: 16px; pointer-events: auto; touch-action: none;
            background: rgba(185, 71, 46, 0.86);
          }
          @media (pointer: coarse), (max-width: 820px) {
            #mobile-controls { display: block; }
          }
          @media (max-width: 560px) {
            #mobile-controls .mobile-joystick { transform: scale(0.92); transform-origin: left bottom; }
            #mobile-controls .mobile-action { width: 68px; height: 68px; font-size: 15px; }
          }
        `;
        document.head.appendChild(style);
      }

      const controls = document.createElement('div');
      controls.id = 'mobile-controls';
      controls.innerHTML = `
        <div class="mobile-joystick" aria-label="移动触摸盘">
          <div class="mobile-joystick-knob" aria-hidden="true"></div>
        </div>
        <button class="mobile-btn mobile-action" type="button" aria-label="查看">查看</button>
      `;
      document.body.appendChild(controls);
      this.mobileControls = controls;
      this.mobileJoystick = controls.querySelector('.mobile-joystick');
      this.mobileJoystickKnob = controls.querySelector('.mobile-joystick-knob');

      const resetJoystick = () => this._resetMobileJoystick();
      const updateJoystick = (event) => {
        event.preventDefault();
        const rect = this.mobileJoystick.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        this._setMobileJoystickVector(dx, dy);
      };
      this.mobileJoystick.addEventListener('pointerdown', (event) => {
        try { this.mobileJoystick.setPointerCapture?.(event.pointerId); } catch (err) {}
        this.mobileJoystick.classList.add('active');
        updateJoystick(event);
      });
      this.mobileJoystick.addEventListener('pointermove', (event) => {
        if (this.mobileJoystick.classList.contains('active')) updateJoystick(event);
      });
      this.mobileJoystick.addEventListener('pointerup', resetJoystick);
      this.mobileJoystick.addEventListener('pointercancel', resetJoystick);
      this.mobileJoystick.addEventListener('lostpointercapture', resetJoystick);
      controls.querySelector('.mobile-action').addEventListener('pointerdown', (event) => {
        event.preventDefault();
        if (this.isDialogOpen) this._advanceDialog();
        else this._interact();
      });
      window.addEventListener('blur', () => {
        this._resetMobileJoystick();
        controls.querySelectorAll('.active').forEach(btn => btn.classList.remove('active'));
      });
    }

    _setMobileJoystickVector(dx, dy) {
      const deadZone = 14;
      const maxRadius = 44;
      Object.keys(this.mobileInput).forEach(dir => { this.mobileInput[dir] = false; });
      if (Math.hypot(dx, dy) < deadZone) {
        this._moveMobileJoystickKnob(0, 0);
        return;
      }

      let knobX = 0;
      let knobY = 0;
      if (Math.abs(dx) > Math.abs(dy)) {
        const dir = dx > 0 ? 'right' : 'left';
        this.mobileInput[dir] = true;
        knobX = dx > 0 ? maxRadius : -maxRadius;
      } else {
        const dir = dy > 0 ? 'down' : 'up';
        this.mobileInput[dir] = true;
        knobY = dy > 0 ? maxRadius : -maxRadius;
      }
      this._moveMobileJoystickKnob(knobX, knobY);
    }

    _moveMobileJoystickKnob(x, y) {
      if (!this.mobileJoystickKnob) return;
      this.mobileJoystickKnob.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    }

    _resetMobileJoystick() {
      Object.keys(this.mobileInput).forEach(dir => { this.mobileInput[dir] = false; });
      if (this.mobileJoystick) this.mobileJoystick.classList.remove('active');
      this._moveMobileJoystickKnob(0, 0);
    }

    // ==================== PARTICLES ====================
    _createParticles(cfg) {
      // 漩涡粒子
      const vortex = this.objects.find(o => o.objData.id === 'frontiers');
      if (vortex) {
        this.time.addEvent({
          delay: 100, loop: true,
          callback: () => {
            const p = this.add.circle(vortex.x, vortex.y, 2, 0x4488EE, 0.6);
            p.setDepth(2);
            const angle = Math.random() * Math.PI * 2;
            this.tweens.add({
              targets: p,
              x: vortex.x + Math.cos(angle) * 30,
              y: vortex.y + Math.sin(angle) * 30,
              alpha: 0, duration: 800,
              onComplete: () => p.destroy()
            });
          }
        });
      }

      // 倒计时闪烁
      const countdown = this.objects.find(o => o.objData.id === 'countdown');
      if (countdown) {
        this.time.addEvent({ delay: 500, loop: true, callback: () => { countdown.setAlpha(0.7 + Math.random() * 0.3); } });
      }

      // 粒子对撞闪烁
      const particle = this.objects.find(o => o.objData.id === 'particle');
      if (particle) {
        this.time.addEvent({ delay: 200, loop: true, callback: () => { particle.setAlpha(0.7 + Math.random() * 0.3); } });
      }
    }

    // ==================== MOVEMENT ====================
    _handleMovement() {
      const speed = 120;
      let vx = 0, vy = 0;

      if (this.cursors.left.isDown || this.wasd.left.isDown || this.mobileInput.left)   { vx = -speed; this.playerDir = 'left'; }
      else if (this.cursors.right.isDown || this.wasd.right.isDown || this.mobileInput.right) { vx = speed; this.playerDir = 'right'; }

      if (this.cursors.up.isDown || this.wasd.up.isDown || this.mobileInput.up)       { vy = -speed; this.playerDir = 'up'; }
      else if (this.cursors.down.isDown || this.wasd.down.isDown || this.mobileInput.down) { vy = speed; this.playerDir = 'down'; }

      this.player.setVelocity(vx, vy);
      this.isMoving = vx !== 0 || vy !== 0;

      if (this.isMoving) {
        this._startCameraFollow();
        const animKey = `walk_${this.playerDir}`;
        if (this.player.anims.currentAnim?.key !== animKey) {
          this.player.anims.play(animKey, true);
        }
      } else {
        this.player.anims.stop();
        const idleFrames = { down: 1, left: 4, right: 7, up: 10 };
        this.player.setFrame(idleFrames[this.playerDir]);
      }
    }

    // ==================== OBJECT ANIMATIONS ====================
    _updateObjectAnims(time) {
      const TILE = this.TILE || 32;
      this.objects.forEach(obj => {
        if (obj.objData.id === 'frontiers') {
          obj.rotation += 0.02;
        }
        if (obj.objData.id === 'physics-fallen') {
          obj.y = obj.objData.y * 32 + 16 + Math.sin(time / 500) * 2;
        }
        // 《底层逻辑》物件的呼吸/旋转，让房间"活"起来
        const idle = obj.objData._idle;
        if (idle && obj.objData._baseY === undefined) {
          obj.objData._baseY = obj.y;
        }
        if (idle === 'spin') {
          obj.rotation += 0.012;
        } else if (idle === 'bob') {
          obj.y = obj.objData._baseY + Math.sin(time / 620 + (obj.objData._phase || 0)) * 2.4;
        } else if (idle === 'wiggle') {
          obj.rotation = Math.sin(time / 420 + (obj.objData._phase || 0)) * 0.05;
        } else if (idle === 'pulse') {
          const s = (obj.objData.scale ?? 0.8) * (1 + Math.sin(time / 560) * 0.02);
          obj.setScale(s);
        }
      });
      // 引导光环：未点亮呼吸脉冲，已点亮常亮
      (this.objectBeacons || []).forEach(beacon => {
        const target = beacon.getData('target');
        if (target) { beacon.x = target.x; beacon.y = target.y + 6; }
        if (beacon.getData('mastered')) {
          beacon.setAlpha(0.3 + Math.sin(time / 700) * 0.05);
          beacon.setScale(0.9);
        } else {
          const pulse = 0.5 + Math.sin(time / 480 + (target?.objData?._phase || 0)) * 0.5;
          beacon.setAlpha(0.22 + pulse * 0.5);
          beacon.setScale(0.8 + pulse * 0.35);
        }
      });
      (this.objectMarkers || []).forEach(marker => {
        const target = marker.getData('target');
        if (!target) return;
        const def = target.objData || {};
        marker.x = target.x + (def.markerOffsetX || 0);
        marker.y = target.y - (def.markerOffsetY ?? 30) + Math.sin(time / 260) * 3;
        marker.setVisible(!this.isDialogOpen);
      });
    }

    // ==================== PROXIMITY ====================
    _checkProximity() {
      const bubble = document.getElementById('speech-bubble');
      if (!bubble) return;

      if (this.isDialogOpen) {
        bubble.classList.remove('visible');
        return;
      }

      let nearObj = null, minDist = Infinity;
      const radius = this._cfg.interactionRadius ?? (this._cfg.map?.mode === 'background' ? 72 : 50);
      this.objects.forEach(obj => {
        const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, obj.x, obj.y);
        if (dist < radius && dist < minDist) { minDist = dist; nearObj = obj; }
      });

      if (nearObj) {
        bubble.textContent = `按空格/查看键查看「${nearObj.objData.name}」`;
        bubble.classList.add('visible');
        const pos = this._worldToScreen(nearObj.x, nearObj.y - (nearObj.objData.markerOffsetY ?? 30));
        bubble.style.left = `${pos.x}px`;
        bubble.style.top = `${pos.y}px`;
      } else {
        bubble.classList.remove('visible');
      }
    }

    _worldToScreen(worldX, worldY) {
      const camera = this.cameras.main;
      const canvas = this.game.canvas;
      const rect = canvas.getBoundingClientRect();
      const mid = camera.midPoint || { x: camera.scrollX + camera.width / (2 * camera.zoom), y: camera.scrollY + camera.height / (2 * camera.zoom) };
      const screenX = (worldX - mid.x) * camera.zoom + camera.width / 2 + camera.x;
      const screenY = (worldY - mid.y) * camera.zoom + camera.height / 2 + camera.y;
      return {
        x: rect.left + screenX * (rect.width / camera.width),
        y: rect.top + screenY * (rect.height / camera.height)
      };
    }

    _interact() {
      const radius = this._cfg.interactionRadius ?? (this._cfg.map?.mode === 'background' ? 72 : 50);
      this.objects.forEach(obj => {
        const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, obj.x, obj.y);
        if (dist < radius) {
          this._showInfo(obj.objData);
          if (obj.visible) {
            this.tweens.add({ targets: obj, scale: 1, duration: 100, yoyo: true });
          }
        }
      });
    }

    // ==================== GAMEPLAY LAYER ====================
    _initGameplay(cfg) {
      this.gameplayEnabled = cfg.gameplay !== false;
      // 只统计有概念数据的锚点
      this.conceptObjects = (this.objects || []).filter(o => o.objData && cfg.conceptData && cfg.conceptData[o.objData.id]);
      this.totalConcepts = this.conceptObjects.length;
      if (!this.gameplayEnabled || this.totalConcepts === 0) { this.gameplayEnabled = false; return; }

      this.masteryKey = 'mp_mastery::' + (cfg.title || document.title || 'default');
      this.mastered = new Set(this._loadMastery());

      this._ensureGameplayTextures();
      this._createBeacons();
      this._createProgressHud();

      // 恢复已掌握状态的视觉
      this.conceptObjects.forEach(obj => {
        if (this.mastered.has(obj.objData.id)) this._applyMasteredVisual(obj, false);
      });
      this._updateProgressHud();
    }

    _loadMastery() {
      try {
        const raw = window.localStorage.getItem(this.masteryKey);
        const arr = raw ? JSON.parse(raw) : [];
        // 只保留仍存在的概念 id
        const valid = new Set(this.conceptObjects.map(o => o.objData.id));
        return Array.isArray(arr) ? arr.filter(id => valid.has(id)) : [];
      } catch (e) { return []; }
    }

    _saveMastery() {
      try { window.localStorage.setItem(this.masteryKey, JSON.stringify([...this.mastered])); } catch (e) {}
    }

    _ensureGameplayTextures() {
      // 柔光光环（未点亮锚点的引导光）
      if (!this.textures.exists('mp_beacon')) {
        const g = this.make.graphics({ x: 0, y: 0, add: false });
        const R = 48;
        for (let i = 12; i >= 1; i--) {
          const r = (R * i) / 12;
          g.fillStyle(0x00d4ff, 0.05);
          g.fillCircle(R, R, r);
        }
        g.generateTexture('mp_beacon', R * 2, R * 2);
        g.destroy();
      }
      // 金色对勾徽章（已点亮锚点）
      if (!this.textures.exists('mp_check')) {
        const g = this.make.graphics({ x: 0, y: 0, add: false });
        const S = 32;
        g.fillStyle(0x2b3a1f, 0.9); g.fillCircle(S / 2, S / 2, 15);
        g.fillStyle(0xffd75e, 1); g.fillCircle(S / 2, S / 2, 13);
        g.fillStyle(0xfff3c4, 1); g.fillCircle(S / 2 - 3, S / 2 - 3, 4);
        g.lineStyle(4, 0x3a2c00, 1);
        g.beginPath();
        g.moveTo(9, 16); g.lineTo(14, 22); g.lineTo(24, 9);
        g.strokePath();
        g.generateTexture('mp_check', S, S);
        g.destroy();
      }
    }

    _createBeacons() {
      this.objectBeacons = [];
      this.conceptObjects.forEach((obj, i) => {
        obj.objData._phase = i * 0.9;
        if (!obj.visible) return; // 背景图/隐藏精灵模式不放光环
        const beacon = this.add.image(obj.x, obj.y + 6, 'mp_beacon');
        beacon.setDepth(2);
        beacon.setBlendMode(Phaser.BlendModes.ADD);
        beacon.setData('target', obj);
        obj._beacon = beacon;
        this.objectBeacons.push(beacon);
      });
    }

    _createProgressHud() {
      const styleId = 'memory-palace-hud-style';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          #mp-hud {
            position: fixed; top: 12px; left: 50%; transform: translateX(-50%);
            z-index: 11000; pointer-events: none;
            font-family: Microsoft YaHei, PingFang SC, sans-serif;
            background: rgba(16, 18, 44, 0.82); border: 1px solid rgba(0,212,255,0.5);
            border-radius: 999px; padding: 7px 16px; color: #eaf6ff;
            box-shadow: 0 6px 20px rgba(0,0,0,0.35); display: flex; align-items: center; gap: 10px;
            max-width: calc(100vw - 24px);
          }
          #mp-hud .mp-hud-label { font-size: 13px; font-weight: 700; white-space: nowrap; }
          #mp-hud .mp-hud-bar { width: 128px; height: 8px; border-radius: 999px; background: rgba(255,255,255,0.16); overflow: hidden; }
          #mp-hud .mp-hud-fill { height: 100%; width: 0%; border-radius: 999px;
            background: linear-gradient(90deg,#00d4ff,#7cf3a0); transition: width .45s cubic-bezier(.2,.8,.2,1); }
          #mp-hud .mp-hud-count { font-size: 13px; font-weight: 800; color: #ffe58a; white-space: nowrap; }
          @media (max-width: 560px) { #mp-hud .mp-hud-bar { width: 92px; } #mp-hud .mp-hud-label { font-size: 12px; } }
        `;
        document.head.appendChild(style);
      }
      let hud = document.getElementById('mp-hud');
      if (!hud) {
        hud = document.createElement('div');
        hud.id = 'mp-hud';
        hud.innerHTML = `
          <span class="mp-hud-label">💡 已点亮</span>
          <span class="mp-hud-bar"><span class="mp-hud-fill"></span></span>
          <span class="mp-hud-count">0 / 0</span>
        `;
        document.body.appendChild(hud);
      }
      this.hudEl = hud;
      this.hudFill = hud.querySelector('.mp-hud-fill');
      this.hudCount = hud.querySelector('.mp-hud-count');
    }

    _updateProgressHud() {
      if (!this.hudEl) return;
      const done = this.mastered.size;
      const total = this.totalConcepts;
      this.hudFill.style.width = `${total ? (done / total) * 100 : 0}%`;
      this.hudCount.textContent = `${done} / ${total}`;
    }

    _applyMasteredVisual(obj, animate) {
      // 光标换成金色对勾并常亮
      const marker = (this.objectMarkers || []).find(m => m.getData('target') === obj);
      if (marker && this.textures.exists('mp_check')) {
        marker.setTexture('mp_check');
        marker.setScale(obj.objData.markerScale ?? 0.65);
        marker.setData('mastered', true);
      }
      if (obj._beacon) {
        obj._beacon.setTint(0xffd75e);
        obj._beacon.setData('mastered', true);
        obj._beacon.setAlpha(0.35);
      }
      if (animate && obj.visible) {
        this.tweens.add({ targets: obj, scale: (obj.objData.scale ?? 0.8) * 1.14, duration: 140, yoyo: true, ease: 'Quad.out' });
      }
    }

    _rateConcept(remembered) {
      const id = this.dialogConceptId;
      this._closeDialog();
      if (!this.gameplayEnabled || !id) return;
      const obj = this.conceptObjects.find(o => o.objData.id === id);
      if (remembered) {
        const firstTime = !this.mastered.has(id);
        this.mastered.add(id);
        this._saveMastery();
        if (obj) this._applyMasteredVisual(obj, true);
        this._updateProgressHud();
        if (firstTime) this._rewardMastery(obj);
        if (this.mastered.size >= this.totalConcepts) {
          this.time.delayedCall(520, () => this._showCompletion());
        }
      } else {
        // 还模糊：轻微提示，保持未点亮
        if (obj) this.tweens.add({ targets: obj, angle: -4, duration: 70, yoyo: true, repeat: 2 });
      }
    }

    _rewardMastery(obj) {
      this._beep(880, 0.09); this.time.delayedCall(90, () => this._beep(1320, 0.11));
      this.cameras.main.flash(240, 120, 220, 255);
      if (!obj) return;
      // 粒子迸发
      const colors = [0xffd75e, 0x00d4ff, 0x7cf3a0, 0xffffff];
      for (let i = 0; i < 16; i++) {
        const p = this.add.circle(obj.x, obj.y - 8, Phaser.Math.Between(2, 4), colors[i % colors.length], 1);
        p.setDepth(9500);
        const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
        const dist = Phaser.Math.Between(36, 78);
        this.tweens.add({
          targets: p,
          x: obj.x + Math.cos(ang) * dist,
          y: obj.y - 8 + Math.sin(ang) * dist - 20,
          alpha: 0, scale: 0.2,
          duration: Phaser.Math.Between(520, 780), ease: 'Quad.out',
          onComplete: () => p.destroy()
        });
      }
    }

    _beep(freq, dur) {
      try {
        if (!this._audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this._audioCtx = new AC();
        }
        const ctx = this._audioCtx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + dur + 0.02);
      } catch (e) {}
    }

    _showCompletion() {
      if (document.getElementById('mp-complete')) return;
      this._beep(660, 0.12);
      this.time.delayedCall(120, () => this._beep(880, 0.12));
      this.time.delayedCall(260, () => this._beep(1175, 0.2));
      const styleId = 'memory-palace-complete-style';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          #mp-complete { position: fixed; inset: 0; z-index: 21000; display: flex;
            align-items: center; justify-content: center; padding: 20px;
            background: rgba(6,8,26,0.72); font-family: Microsoft YaHei, PingFang SC, sans-serif;
            animation: mpFade .35s ease; }
          @keyframes mpFade { from { opacity: 0 } to { opacity: 1 } }
          #mp-complete .mp-card { text-align: center; color: #eaf6ff;
            background: linear-gradient(160deg, rgba(28,30,74,0.98), rgba(18,20,52,0.98));
            border: 2px solid rgba(255,215,94,0.7); border-radius: 20px; padding: 30px 34px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.55); max-width: min(460px, calc(100vw - 40px)); }
          #mp-complete h2 { margin: 0 0 6px; font-size: 26px; color: #ffd75e; }
          #mp-complete p { margin: 6px 0 0; font-size: 15px; line-height: 1.6; color: #cfe4ff; }
          #mp-complete .mp-badge { font-size: 52px; line-height: 1; margin-bottom: 8px; }
          #mp-complete .mp-actions { margin-top: 20px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
          #mp-complete button { cursor: pointer; border-radius: 999px; padding: 10px 18px;
            font: 700 14px/1 Microsoft YaHei, PingFang SC, sans-serif; }
          #mp-complete .mp-primary { border: 0; background: linear-gradient(90deg,#00d4ff,#7cf3a0); color: #06122a; }
          #mp-complete .mp-ghost { border: 1px solid rgba(255,255,255,0.4); background: transparent; color: #eaf6ff; }
          #mp-complete .mp-confetti { position: absolute; top: -12px; width: 9px; height: 14px; border-radius: 2px;
            animation: mpFall linear forwards; }
          @keyframes mpFall { to { transform: translateY(105vh) rotate(720deg); opacity: .2; } }
        `;
        document.head.appendChild(style);
      }
      const overlay = document.createElement('div');
      overlay.id = 'mp-complete';
      const title = (this._cfg.completionTitle) || '全部点亮！';
      const msg = (this._cfg.completionMessage) || `你已经走完整座记忆宫殿，点亮全部 ${this.totalConcepts} 个记忆锚点。<br>合上材料，闭上眼，试着在脑海里再走一遍这条动线。`;
      overlay.innerHTML = `
        <div class="mp-card">
          <div class="mp-badge">🏆</div>
          <h2>${title}</h2>
          <p>${msg}</p>
          <div class="mp-actions">
            <button class="mp-primary" type="button">继续漫游</button>
            <button class="mp-ghost" type="button">重置进度重练</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
      // 彩带
      const colors = ['#ffd75e', '#00d4ff', '#7cf3a0', '#ff6f9c', '#ffffff'];
      for (let i = 0; i < 60; i++) {
        const c = document.createElement('div');
        c.className = 'mp-confetti';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.background = colors[i % colors.length];
        c.style.animationDuration = (1.8 + Math.random() * 1.8) + 's';
        c.style.animationDelay = (Math.random() * 0.6) + 's';
        overlay.appendChild(c);
      }
      overlay.querySelector('.mp-primary').addEventListener('click', () => overlay.remove());
      overlay.querySelector('.mp-ghost').addEventListener('click', () => { overlay.remove(); this._resetProgress(); });
    }

    _resetProgress() {
      this.mastered = new Set();
      this._saveMastery();
      this.conceptObjects.forEach(obj => {
        const marker = (this.objectMarkers || []).find(m => m.getData('target') === obj);
        if (marker && this.textures.exists('interaction_marker')) {
          marker.setTexture('interaction_marker');
          marker.setScale(obj.objData.markerScale ?? 0.65);
          marker.setData('mastered', false);
        }
        if (obj._beacon) { obj._beacon.clearTint(); obj._beacon.setData('mastered', false); }
      });
      this._updateProgressHud();
    }

    // ==================== DIALOG BOX ====================
    _createDialogBox() {
      this.isDialogOpen = false;
      this.dialogPage = 0;
      this.dialogData = null;
      this._ensureDomDialog();
    }

    _getDialogLayout() {
      const W = window.innerWidth || this.cameras.main.width || this.scale.gameSize?.width || this.game.config.width;
      const H = window.innerHeight || this.cameras.main.height || this.scale.gameSize?.height || this.game.config.height;
      const margin = Math.min(24, Math.max(12, W * 0.04));
      const boxW = Math.min(580, Math.max(280, W - margin * 2));
      const boxH = Math.min(420, Math.max(300, H - margin * 2));
      const x = Math.max(margin, (W - boxW) / 2);
      const y = Math.max(margin, (H - boxH) / 2);
      const cx = W / 2;
      const contentPad = Math.min(40, Math.max(20, boxW * 0.07));
      return {
        W, H, boxW, boxH, x, y, cx,
        titleY: y + 14,
        locationY: y + 52,
        sectionX: x + contentPad,
        sectionY: y + 90,
        contentX: x + contentPad,
        contentY: y + 115,
        contentW: boxW - contentPad * 2,
        hintY: y + boxH - 36,
        closeX: x + boxW - 28,
        closeY: y + 8
      };
    }

    _layoutDialogBox() {
      if (!this.domDialog) return;
      const layout = this._getDialogLayout();
      this.domDialogBox.style.width = `${layout.boxW}px`;
      this.domDialogBox.style.maxHeight = `${layout.boxH}px`;
    }

    _drawDialogBox() {
      this._layoutDialogBox();
    }

    _ensureDomDialog() {
      if (this.domDialog) return;
      const styleId = 'memory-palace-dialog-style';
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
          #memory-dialog {
            position: fixed; inset: 0; z-index: 20000; display: none;
            align-items: center; justify-content: center; padding: 16px;
            background: rgba(0, 0, 0, 0.55); pointer-events: auto;
            font-family: Microsoft YaHei, PingFang SC, sans-serif;
          }
          #memory-dialog.visible { display: flex; }
          #memory-dialog .dialog-box {
            position: relative; width: min(580px, calc(100vw - 32px));
            max-height: calc(100dvh - 32px); overflow: hidden;
            background: rgba(26, 26, 62, 0.96); border: 2px solid rgba(0, 212, 255, 0.65);
            border-radius: 16px; box-shadow: 0 12px 36px rgba(0,0,0,0.45);
            color: #eee; padding: 18px 38px 50px;
          }
          #memory-dialog .dialog-title {
            color: #00d4ff; text-align: center; font-size: 24px; font-weight: 700; line-height: 1.25;
            padding: 0 26px;
          }
          #memory-dialog .dialog-location {
            display: block; width: fit-content; max-width: 100%; margin: 12px auto 14px;
            background: #e94560; color: #fff; border-radius: 4px; padding: 4px 10px;
            font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          }
          #memory-dialog .dialog-rule { height: 2px; background: rgba(0, 212, 255, 0.32); margin-bottom: 16px; }
          #memory-dialog .dialog-section { color: #e94560; font-size: 13px; font-weight: 700; margin-bottom: 10px; }
          #memory-dialog .dialog-content {
            max-height: min(44dvh, 260px); overflow-y: auto; white-space: pre-line;
            font-size: 15px; line-height: 1.65; color: #eeeeee;
            -webkit-overflow-scrolling: touch;
          }
          #memory-dialog .dialog-hint {
            position: absolute; left: 0; right: 0; bottom: 18px; text-align: center;
            color: #aaa; font-size: 13px;
          }
          #memory-dialog .dialog-next {
            position: absolute; right: 34px; bottom: 14px; border: 1px solid rgba(0, 212, 255, 0.55);
            border-radius: 999px; background: rgba(0, 212, 255, 0.16); color: #d9fbff;
            padding: 7px 14px; font: 700 13px/1 Microsoft YaHei, PingFang SC, sans-serif;
            cursor: pointer; touch-action: manipulation;
          }
          #memory-dialog .dialog-next:active { transform: translateY(1px); background: rgba(0, 212, 255, 0.28); }
          #memory-dialog .dialog-box.rating { padding-bottom: 96px; }
          #memory-dialog .dialog-rate {
            position: absolute; left: 34px; right: 34px; bottom: 46px; display: none;
            gap: 10px; justify-content: center; flex-wrap: wrap;
          }
          #memory-dialog .dialog-rate.visible { display: flex; }
          #memory-dialog .dialog-rate button {
            cursor: pointer; border-radius: 999px; padding: 9px 16px;
            font: 700 14px/1 Microsoft YaHei, PingFang SC, sans-serif; touch-action: manipulation;
          }
          #memory-dialog .dialog-rate-yes { border: 0; background: linear-gradient(90deg,#ffd75e,#ffb347); color: #3a2c00; }
          #memory-dialog .dialog-rate-yes:active { transform: translateY(1px); }
          #memory-dialog .dialog-rate-no { border: 1px solid rgba(255,255,255,0.42); background: transparent; color: #cfd7e6; }
          #memory-dialog .dialog-rate-no:active { transform: translateY(1px); }
          #memory-dialog .dialog-close {
            position: absolute; top: 8px; right: 16px; border: 0; background: transparent;
            color: #aaa; font-size: 30px; line-height: 1; cursor: pointer;
          }
          #memory-dialog .dialog-close:hover { color: #ff6666; }
          @media (max-width: 560px) {
            #memory-dialog { padding: 12px; }
            #memory-dialog .dialog-box { padding: 16px 22px 58px; }
            #memory-dialog .dialog-box.rating { padding-bottom: 108px; }
            #memory-dialog .dialog-title { font-size: 20px; }
            #memory-dialog .dialog-content { font-size: 14px; max-height: 52dvh; }
            #memory-dialog .dialog-hint { left: 22px; right: 112px; text-align: left; bottom: 20px; }
            #memory-dialog .dialog-box.rating .dialog-hint { left: 22px; right: 22px; text-align: center; bottom: 18px; }
            #memory-dialog .dialog-next { right: 22px; bottom: 14px; padding: 9px 14px; }
          }
        `;
        document.head.appendChild(style);
      }
      const dialog = document.createElement('div');
      dialog.id = 'memory-dialog';
      dialog.innerHTML = `
        <div class="dialog-box">
          <button class="dialog-close" type="button" aria-label="关闭">×</button>
          <div class="dialog-title"></div>
          <div class="dialog-location"></div>
          <div class="dialog-rule"></div>
          <div class="dialog-section"></div>
          <div class="dialog-content"></div>
          <div class="dialog-rate">
            <button class="dialog-rate-yes" type="button">✓ 记住了，点亮</button>
            <button class="dialog-rate-no" type="button">还模糊</button>
          </div>
          <div class="dialog-hint"></div>
          <button class="dialog-next" type="button">继续</button>
        </div>
      `;
      document.body.appendChild(dialog);
      this.domDialog = dialog;
      this.domDialogBox = dialog.querySelector('.dialog-box');
      this.domDialogTitle = dialog.querySelector('.dialog-title');
      this.domDialogLocation = dialog.querySelector('.dialog-location');
      this.domDialogSection = dialog.querySelector('.dialog-section');
      this.domDialogContent = dialog.querySelector('.dialog-content');
      this.domDialogHint = dialog.querySelector('.dialog-hint');
      this.domDialogNext = dialog.querySelector('.dialog-next');
      this.domDialogRate = dialog.querySelector('.dialog-rate');
      dialog.querySelector('.dialog-close').addEventListener('click', () => this._closeDialog());
      this.domDialogNext.addEventListener('click', () => this._advanceDialog());
      dialog.querySelector('.dialog-rate-yes').addEventListener('click', () => this._rateConcept(true));
      dialog.querySelector('.dialog-rate-no').addEventListener('click', () => this._rateConcept(false));
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) this._closeDialog();
      });
      this._layoutDialogBox();
    }

    _showInfo(objData) {
      const data = this._cfg.conceptData[objData.id];
      if (!data) return;

      this.dialogData = data;
      this.dialogConceptId = objData.id;
      this.dialogPage = 0;
      this.isDialogOpen = true;
      this.player.setVelocity(0);

      this._ensureDomDialog();
      this._layoutDialogBox();
      this.domDialog.classList.add('visible');

      this._updateDialogPage();
    }

    _updateDialogPage() {
      const data = this.dialogData;
      const pages = [
        { label: '先回忆', content: data.recallPrompt },
        { label: '概念解析', content: data.explanation },
        { label: '记忆转图', content: data.memoryTransform },
        { label: '原文/要点', content: data.quote },
        { label: '空间关联', content: (data.relation || '').replace(/<strong>/g, '').replace(/<\/strong>/g, '') },
        { label: '自测任务', content: data.selfCheck }
      ].filter(page => page.content);
      const page = pages[this.dialogPage];
      const isFirst = this.dialogPage === 0;
      const isLast = this.dialogPage >= pages.length - 1;
      const gameOn = this.gameplayEnabled && this.dialogConceptId;
      this.domDialogTitle.textContent = data.title;
      this.domDialogLocation.textContent = data.location;
      this.domDialogSection.textContent = `— ${page.label} (${this.dialogPage + 1}/${pages.length}) —`;
      this.domDialogContent.textContent = page.content;
      this.domDialogContent.scrollTop = 0;

      // 最后一页显示"记住了/还模糊"自评，其余页正常翻页
      const showRate = isLast && gameOn;
      if (this.domDialogRate) this.domDialogRate.classList.toggle('visible', showRate);
      if (this.domDialogBox) this.domDialogBox.classList.toggle('rating', showRate);
      this.domDialogNext.style.display = showRate ? 'none' : '';
      if (showRate) {
        const already = this.mastered && this.mastered.has(this.dialogConceptId);
        this.domDialogHint.textContent = already ? '已点亮 · 复习一遍更牢固' : '先答出上面的自测，再选择';
      } else if (isFirst && gameOn) {
        this.domDialogHint.textContent = '🙈 先别看解析，试着自己说出来 →';
        this.domDialogNext.textContent = '我想好了';
      } else {
        this.domDialogHint.textContent = isLast ? '按空格键或点关闭' : '按空格键或点继续 →';
        this.domDialogNext.textContent = isLast ? '关闭' : '继续';
      }
    }

    _advanceDialog() {
      const data = this.dialogData || {};
      const pageCount = [
        data.recallPrompt,
        data.explanation,
        data.memoryTransform,
        data.quote,
        data.relation,
        data.selfCheck
      ].filter(Boolean).length || 3;
      // 已在最后一页：开启游戏化时默认"记住了"，否则关闭
      if (this.dialogPage >= pageCount - 1) {
        if (this.gameplayEnabled && this.dialogConceptId) { this._rateConcept(true); return; }
        this._closeDialog(); return;
      }
      this.dialogPage++;
      this._updateDialogPage();
    }

    _closeDialog() {
      this.isDialogOpen = false;
      if (this.domDialog) this.domDialog.classList.remove('visible');
    }
  }

  // ==================== PUBLIC API ====================
  /**
   * 启动记忆宫殿
   *
   * @param {Object} cfg - palaceConfig
   * @param {string} cfg.title - 页面标题
   * @param {string} cfg.parent - DOM 容器 ID (默认 'game-container')
   * @param {number} cfg.cameraZoom - 可选相机缩放，用于紧凑场景避免露出背景
   * @param {Object} cfg.map - 地图定义
   * @param {number} cfg.map.width - 地图宽度 (tile)
   * @param {number} cfg.map.height - 地图高度 (tile)
   * @param {Array}  cfg.map.zones - 区域定义 [{ floor, wall?, x:[min,max], y:[min,max] }]
   * @param {Array}  cfg.map.walls - 墙壁定义 [{ type:'border' } | { x, y } | { x, y:[min,max], key? } | { rect:{x,y}, filter? }]
   * @param {Array}  cfg.map.doorways - 门洞 [{ x, y }]
   * @param {Object} cfg.player - 玩家 { startX, startY, spriteKey }
   * @param {Array}  cfg.characters - 角色精灵 [{ key, path }]
   * @param {Array}  cfg.objects - 概念物品 [{ key, x, y, id, name }]
   * @param {Array}  cfg.decorations - 装饰 [{ key, x, y }]
   * @param {Array}  cfg.npcs - NPC [{ spriteKey, x, y, frame?, flipX?, name }]
   * @param {Object} cfg.conceptData - 概念数据 { id: { title, location, explanation, quote, relation } }
   */
  function launch(cfg) {
    document.title = cfg.title || '记忆宫殿';

    const config = {
      type: Phaser.CANVAS,
      width: window.innerWidth,
      height: window.innerHeight,
      parent: cfg.parent || 'game-container',
      backgroundColor: '#c8955f',
      physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
      scene: new PalaceScene(cfg),
      scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH }
    };

    const game = new Phaser.Game(config);
    window.MemoryPalaceGame = game;
    return game;
  }

  return { launch };
})();

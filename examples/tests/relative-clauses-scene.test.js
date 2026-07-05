const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, '定语从句-记忆宫殿.html');
const dataPath = path.join(root, 'data', 'relative-clauses.js');

assert.ok(fs.existsSync(htmlPath), 'entry HTML should exist');
assert.ok(fs.existsSync(dataPath), 'scene data should exist');

const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('memory-palace-engine.js'), 'entry should load shared engine');
assert.ok(html.includes('data/relative-clauses.js'), 'entry should load relative clauses data');
assert.ok(html.includes('MemoryPalaceEngine.launch(relativeClausesClassroom)'), 'entry should launch relativeClausesClassroom');

const code = `${fs.readFileSync(dataPath, 'utf8')}\nrelativeClausesClassroom;`;
const config = vm.runInNewContext(code, {});

assert.strictEqual(config.title, '定语从句 · 语法教室记忆宫殿');
assert.ok(config.map.width >= 24, 'map should be large enough to walk');
assert.ok(config.map.height >= 18, 'map should be large enough to walk');
assert.ok(config.map.width <= 28, 'classroom should be compact instead of hall-sized');
assert.ok(config.map.height <= 21, 'classroom should be compact instead of hall-sized');
assert.ok(config.player && Number.isFinite(config.player.startX), 'player start should be configured');

const concepts = Object.keys(config.conceptData);
assert.ok(concepts.length >= 9, 'should cover at least nine relative clause concepts');
assert.ok(concepts.includes('antecedent'), 'should include antecedent concept');
assert.ok(concepts.includes('relative-pronouns'), 'should include relative pronouns concept');
assert.ok(concepts.includes('relative-adverbs'), 'should include relative adverbs concept');
assert.ok(concepts.includes('restrictive-clause'), 'should include restrictive clause concept');
assert.ok(concepts.includes('nonrestrictive-clause'), 'should include nonrestrictive clause concept');
assert.ok(concepts.includes('that-which'), 'should include that/which concept');

for (const [id, concept] of Object.entries(config.conceptData)) {
  assert.ok(concept.title, `${id} should have title`);
  assert.ok(concept.location, `${id} should have location`);
  assert.ok(concept.explanation.length > 60, `${id} should have a meaningful explanation`);
  assert.ok(concept.quote, `${id} should have quote/example`);
  assert.ok(concept.quote.includes('\n'), `${id} quote should put examples on separate lines`);
  assert.ok((concept.quote.match(/例\d/g) || []).length >= 2, `${id} quote should include multiple examples`);
  assert.ok(concept.relation, `${id} should explain spatial relation`);
  assert.ok(concept.memoryTransform, `${id} should explain memory transform`);
  assert.ok(concept.recallPrompt, `${id} should include active recall prompt`);
  assert.ok(concept.selfCheck, `${id} should include self-check task`);
}

assert.ok(config.objects.length >= concepts.length, 'each concept should have an interactive object');
const objectIds = new Set(config.objects.map(obj => obj.id));
for (const id of concepts) {
  assert.ok(objectIds.has(id), `${id} should have an interactive object`);
}

const decorationKeys = new Set(config.decorations.map(item => item.key));
[
  'cn_front_blackboard',
  'cn_podium',
  'cn_student_rows',
  'cn_left_grammar_posters',
  'cn_right_grammar_posters',
  'cn_back_notice_board',
  'cn_homework_corner'
].forEach(key => {
  assert.ok(decorationKeys.has(key), `compact Chinese classroom should include ${key}`);
});

const classroomObjectKeys = new Set(config.objects.map(item => item.key));
[
  'cn_sentence_basket',
  'cn_antecedent_desk',
  'cn_clause_label',
  'cn_comma_card',
  'cn_prep_track',
  'rc_main_clause_podium',
  'rc_pronoun_rack',
  'rc_adverb_signs',
  'rc_that_which_quiz',
  'rc_eraser_tray'
].forEach(key => {
  assert.ok(classroomObjectKeys.has(key), `interactive classroom anchor should include ${key}`);
});

const weakKeys = new Set(['memo_board', 'mirror']);
for (const obj of config.objects) {
  assert.ok(!weakKeys.has(obj.key), `${obj.id} should not use weak generic anchor ${obj.key}`);
}

const objectKeyCounts = config.objects.reduce((acc, obj) => {
  acc[obj.key] = (acc[obj.key] || 0) + 1;
  return acc;
}, {});
for (const [key, count] of Object.entries(objectKeyCounts)) {
  assert.ok(count === 1, `core anchor key ${key} should not be reused (${count} times)`);
}

const byId = Object.fromEntries(config.objects.map(obj => [obj.id, obj]));
assert.ok(byId['relative-pronouns'].x < byId['antecedent'].x, 'pronoun rack should sit left of antecedent desk');
assert.ok(byId['relative-adverbs'].x > byId['antecedent'].x, 'adverb signs should sit right of antecedent desk');
assert.ok(byId['restrictive-clause'].x < byId['nonrestrictive-clause'].x, 'restrictive and nonrestrictive anchors should contrast on left/right');

console.log(`relative clauses classroom scene: ${concepts.length} concepts, ${config.objects.length} objects`);

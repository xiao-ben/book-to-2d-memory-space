const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, '现在进行时-记忆宫殿.html');
const dataPath = path.join(root, 'data', 'present-continuous.js');

assert.ok(fs.existsSync(htmlPath), 'entry HTML should exist');
assert.ok(fs.existsSync(dataPath), 'scene data should exist');

const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('memory-palace-engine.js'), 'entry should load shared engine');
assert.ok(html.includes('data/present-continuous.js'), 'entry should load present continuous data');
assert.ok(html.includes('MemoryPalaceEngine.launch(presentContinuousClassroom)'), 'entry should launch presentContinuousClassroom');

const code = `${fs.readFileSync(dataPath, 'utf8')}\npresentContinuousClassroom;`;
const config = vm.runInNewContext(code, {});

assert.strictEqual(config.title, '现在进行时 · 语法教室记忆宫殿');
assert.ok(config.map.width >= 24, 'map should be large enough to walk');
assert.ok(config.map.height >= 18, 'map should be large enough to walk');
assert.ok(config.map.width <= 28, 'classroom should remain compact');
assert.ok(config.map.height <= 21, 'classroom should remain compact');
assert.ok(config.player && Number.isFinite(config.player.startX), 'player start should be configured');

const concepts = Object.keys(config.conceptData);
[
  'core-structure',
  'be-verbs',
  'ing-rules',
  'signal-words',
  'sentence-types',
  'tense-compare',
  'non-action-verbs',
  'practice-examples'
].forEach(id => {
  assert.ok(concepts.includes(id), `should include ${id}`);
});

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

const objectIds = new Set(config.objects.map(obj => obj.id));
for (const id of concepts) {
  assert.ok(objectIds.has(id), `${id} should have an interactive object`);
}

const objectKeys = new Set(config.objects.map(obj => obj.key));
[
  'pc_core_structure',
  'pc_be_verbs',
  'pc_ing_rules',
  'pc_signal_words',
  'pc_sentence_types',
  'pc_tense_compare',
  'pc_non_action',
  'pc_practice_basket'
].forEach(key => {
  assert.ok(objectKeys.has(key), `action classroom anchor should include ${key}`);
});

const relationText = Object.values(config.conceptData).map(item => item.relation).join('\n');
assert.ok(relationText.includes('讲台'), 'spatial relations should keep the podium route');
assert.ok(relationText.includes('加工台'), 'spatial relations should include the -ing processing station');
assert.ok(relationText.includes('练习篮'), 'spatial relations should include the practice basket loop');

console.log(`present continuous classroom scene: ${concepts.length} concepts, ${config.objects.length} objects`);

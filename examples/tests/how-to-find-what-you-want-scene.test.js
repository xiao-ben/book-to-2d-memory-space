const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, '如何找到想做的事-记忆宫殿.html');
const dataPath = path.join(root, 'data', 'how-to-find-what-you-want.js');

assert.ok(fs.existsSync(htmlPath), 'entry HTML should exist');
assert.ok(fs.existsSync(dataPath), 'scene data should exist');

const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('memory-palace-engine.js'), 'entry should load shared engine');
assert.ok(html.includes('data/how-to-find-what-you-want.js'), 'entry should load scene data');
assert.ok(
  html.includes('MemoryPalaceEngine.launch(howToFindWhatYouWantStudio)'),
  'entry should launch howToFindWhatYouWantStudio'
);

const code = `${fs.readFileSync(dataPath, 'utf8')}\nhowToFindWhatYouWantStudio;`;
const config = vm.runInNewContext(code, {});

assert.strictEqual(config.title, '如何找到想做的事 · 职业探索工作室');
assert.ok(config.map.width >= 22 && config.map.width <= 26, 'studio map should be a compact real room');
assert.ok(config.map.height >= 17 && config.map.height <= 20, 'studio map should be a compact real room');
assert.ok(config.player && Number.isFinite(config.player.startX), 'player start should be configured');

const expectedConcepts = [
  'confusion-start',
  'self-understanding',
  'important-values',
  'strength-patterns',
  'interest-fields',
  'three-circles',
  'work-purpose',
  'career-filter',
  'wrong-choice-traps',
  'action-validation'
];

const concepts = Object.keys(config.conceptData);
expectedConcepts.forEach(id => {
  assert.ok(concepts.includes(id), `should include ${id}`);
});
assert.strictEqual(concepts.length, expectedConcepts.length, 'should keep one object per core concept');

for (const [id, concept] of Object.entries(config.conceptData)) {
  assert.ok(concept.title, `${id} should have title`);
  assert.ok(concept.location, `${id} should have location`);
  assert.ok(concept.explanation.length > 80, `${id} should have a meaningful explanation`);
  assert.ok(concept.quote && concept.quote.includes('\n'), `${id} should include separated recall notes`);
  assert.ok(concept.relation, `${id} should explain spatial relation`);
  assert.ok(concept.memoryTransform, `${id} should explain memory transform`);
  assert.ok(concept.recallPrompt, `${id} should include active recall prompt`);
  assert.ok(concept.selfCheck, `${id} should include self-check task`);
}

const objectIds = new Set(config.objects.map(obj => obj.id));
for (const id of concepts) {
  assert.ok(objectIds.has(id), `${id} should have an interactive object`);
}
assert.strictEqual(config.objects.length, expectedConcepts.length, 'each core concept should have exactly one anchor object');

const xs = config.objects.map(obj => obj.x);
const ys = config.objects.map(obj => obj.y);
const objectClusterWidth = Math.max(...xs) - Math.min(...xs);
const objectClusterHeight = Math.max(...ys) - Math.min(...ys);
assert.ok(objectClusterWidth <= 10, `anchors should cluster around the consulting table, got width ${objectClusterWidth}`);
assert.ok(objectClusterHeight <= 10, `anchors should cluster around the consulting table, got height ${objectClusterHeight}`);

const byId = Object.fromEntries(config.objects.map(obj => [obj.id, obj]));
assert.ok(byId['three-circles'].x >= 11 && byId['three-circles'].x <= 13, 'core mixer should sit near the center of the U table');
assert.ok(byId['three-circles'].y >= 9 && byId['three-circles'].y <= 11, 'core mixer should sit near the center of the U table');
assert.ok(byId['important-values'].x < byId['three-circles'].x, 'values anchor should sit on the left arm of the U table');
assert.ok(byId['strength-patterns'].x > byId['three-circles'].x, 'strength anchor should sit on the right arm of the U table');
assert.ok(byId['interest-fields'].y < byId['three-circles'].y, 'interest anchor should sit on the top arm of the U table');

const objectKeys = new Set(config.objects.map(obj => obj.key));
[
  'obj_confusion_map',
  'obj_three_keys',
  'obj_heart_compass',
  'obj_glowing_tools',
  'obj_curiosity_cabinet',
  'obj_three_circle_mixer',
  'obj_work_purpose_stamp',
  'obj_career_filter',
  'obj_warning_traps',
  'obj_action_board'
].forEach(key => {
  assert.ok(objectKeys.has(key), `studio anchor should include ${key}`);
});

const routeText = Object.values(config.conceptData)
  .map(item => `${item.title}\n${item.relation}\n${item.memoryTransform}\n${item.recallPrompt}`)
  .join('\n');
['迷茫', '重要', '擅长', '喜欢', '交汇', '筛选', '验证'].forEach(word => {
  assert.ok(routeText.includes(word), `route should include ${word}`);
});

const decorationKeys = new Set(config.decorations.map(item => item.key));
[
  'career_u_table',
  'career_whiteboard_wall',
  'career_file_wall',
  'career_entry_rug'
].forEach(key => {
  assert.ok(decorationKeys.has(key), `realistic consulting studio should include ${key}`);
});

const locationText = Object.values(config.conceptData)
  .map(item => item.location)
  .join('\n');
['U形咨询桌', '白板墙', '档案柜', '桌面'].forEach(word => {
  assert.ok(locationText.includes(word), `locations should reinforce the compact real studio: ${word}`);
});

console.log(`how-to-find-what-you-want studio: ${concepts.length} concepts, ${config.objects.length} objects`);

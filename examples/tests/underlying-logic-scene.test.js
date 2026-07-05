const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, '底层逻辑-记忆宫殿.html');
const dataPath = path.join(root, 'data', 'underlying-logic.js');

assert.ok(fs.existsSync(htmlPath), 'entry HTML should exist');
assert.ok(fs.existsSync(dataPath), 'scene data should exist');

const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('memory-palace-engine.js'), 'entry should load shared engine');
assert.ok(html.includes('data/underlying-logic.js'), 'entry should load scene data');
assert.ok(
  html.includes('MemoryPalaceEngine.launch(underlyingLogicStudio)'),
  'entry should launch underlyingLogicStudio'
);

const code = `${fs.readFileSync(dataPath, 'utf8')}\nunderlyingLogicStudio;`;
const config = vm.runInNewContext(code, {});

assert.strictEqual(config.title, '底层逻辑 · 商业思维咨询厅');
assert.ok(config.map.width >= 28 && config.map.width <= 32, 'consulting hall should be spacious');
assert.ok(config.map.height >= 20 && config.map.height <= 24, 'consulting hall should be spacious');
assert.ok(config.player && Number.isFinite(config.player.startX), 'player start should be configured');
assert.notStrictEqual(config.map.mode, 'background', 'scene should be a real 2D sprite scene, not a background image');
assert.ok(!config.backgroundImage, 'scene should not use a background image');

const expectedConcepts = [
  'formula-fish',
  'three-scales',
  'wisdom-layers',
  'fact-filter',
  'compound-interest',
  'probability-think',
  'ability-formula',
  'value-exchange',
  'what-why-how',
  'three-laws',
  'profit-monopoly',
  'credit-vault'
];

const concepts = Object.keys(config.conceptData);
expectedConcepts.forEach(id => {
  assert.ok(concepts.includes(id), `should include ${id}`);
});
assert.strictEqual(concepts.length, expectedConcepts.length, 'one anchor per core concept');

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
assert.strictEqual(config.objects.length, expectedConcepts.length, 'each concept should have exactly one anchor');

for (const obj of config.objects) {
  assert.ok(obj.key && obj.key.startsWith('ul_'), `${obj.id} should use a dedicated ul_ model texture`);
  assert.ok(Number.isFinite(obj.x) && Number.isFinite(obj.y), `${obj.id} should use tile x/y coords`);
}

const objectKeys = new Set(config.objects.map(obj => obj.key));
[
  'ul_fish_big', 'ul_three_scales_wide', 'ul_wisdom_stairs_tall', 'ul_funnel_big',
  'ul_snowball_big', 'ul_dice_big', 'ul_gears_big', 'ul_value_big',
  'ul_rings_big', 'ul_three_laws_wide', 'ul_fountain_big', 'ul_vault_big'
].forEach(key => {
  assert.ok(objectKeys.has(key), `layout should use ${key}`);
});

const byId = Object.fromEntries(config.objects.map(obj => [obj.id, obj]));
// preview layout checks
assert.ok(byId['three-scales'].x < byId['compound-interest'].x, '② scales on left of center');
assert.ok(byId['fact-filter'].y < byId['three-scales'].y, '④ funnel above ② scales on left wall');
assert.ok(byId['compound-interest'].x < byId['ability-formula'].x, '⑤ snowball left of ⑦ gears');
assert.ok(byId['ability-formula'].x < byId['value-exchange'].x, '⑦ gears left of ⑧ value scale');
assert.ok(byId['what-why-how'].x > byId['ability-formula'].x, '⑨ rings on right wall');
assert.ok(byId['three-laws'].y < byId['compound-interest'].y, '⑩ pillars on back wall');
assert.ok(byId['credit-vault'].x > byId['profit-monopoly'].x, '⑫ vault right of ⑪ fountain');

const xs = config.objects.map(o => o.x);
const ys = config.objects.map(o => o.y);
assert.ok(Math.max(...xs) - Math.min(...xs) >= 18, 'anchors should spread across the hall horizontally');
assert.ok(Math.max(...ys) - Math.min(...ys) >= 12, 'anchors should spread across the hall vertically');

const decorationKeys = new Set(config.decorations.map(d => d.key));
['career_u_table', 'career_whiteboard_wall', 'living_bookshelf_wall', 'career_entry_rug'].forEach(key => {
  assert.ok(decorationKeys.has(key), `consulting hall should include ${key}`);
});
assert.ok(config.decorations.length >= 12, 'scene should be visually full');

console.log(`underlying-logic 2D scene: ${concepts.length} concepts, ${config.objects.length} objects, ${config.decorations.length} decorations`);

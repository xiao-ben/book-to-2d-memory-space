const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'Agent-Loop-记忆宫殿.html');
const dataPath = path.join(root, 'data', 'agent-loop.js');

assert.ok(fs.existsSync(htmlPath), 'entry HTML should exist');
assert.ok(fs.existsSync(dataPath), 'scene data should exist');

const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('memory-palace-engine.js'), 'entry should load shared engine');
assert.ok(html.includes('data/agent-loop.js'), 'entry should load agent loop data');
assert.ok(html.includes('MemoryPalaceEngine.launch(agentLoopWorkshop)'), 'entry should launch agentLoopWorkshop');

const code = `${fs.readFileSync(dataPath, 'utf8')}\nagentLoopWorkshop;`;
const config = vm.runInNewContext(code, {});

assert.strictEqual(config.title, 'Agent Loop · 循环工坊记忆宫殿');
assert.ok(config.map.width >= 24, 'map should be large enough to walk');
assert.ok(config.map.height >= 18, 'map should be large enough to walk');
assert.ok(config.map.width <= 28, 'workshop should remain compact');
assert.ok(config.map.height <= 21, 'workshop should remain compact');
assert.ok(config.player && Number.isFinite(config.player.startX), 'player start should be configured');

const expectedConcepts = [
  'loop-essence',
  'react-loop',
  'plan-execute',
  'enterprise-loop',
  'four-mechanisms',
  'anti-patterns'
];
const concepts = Object.keys(config.conceptData);
expectedConcepts.forEach(id => {
  assert.ok(concepts.includes(id), `should include ${id}`);
});

for (const [id, concept] of Object.entries(config.conceptData)) {
  assert.ok(concept.title, `${id} should have title`);
  assert.ok(concept.location, `${id} should have location`);
  assert.ok(concept.explanation.length > 60, `${id} should have a meaningful explanation`);
  assert.ok(concept.quote, `${id} should have quote/example`);
  assert.ok(concept.quote.includes('\n'), `${id} quote should put examples on separate lines`);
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
  'obj_loop_steering',
  'obj_loop_react_belt',
  'obj_loop_plan_desk',
  'obj_loop_cycle_wheel',
  'obj_loop_dashboard',
  'obj_loop_warning_wall'
].forEach(key => {
  assert.ok(objectKeys.has(key), `workshop should include ${key}`);
});

// 空间语义断言
const relationText = Object.values(config.conceptData).map(item => item.relation).join('\n');
assert.ok(relationText.includes('左侧'), 'spatial relations should mention left side');
assert.ok(relationText.includes('右侧'), 'spatial relations should mention right side');
assert.ok(relationText.includes('中央'), 'spatial relations should mention center');
assert.ok(relationText.includes('后墙'), 'spatial relations should mention back wall');
assert.ok(relationText.includes('出口'), 'spatial relations should mention exit');

// 回忆三字段断言
const memoryTransforms = Object.values(config.conceptData).map(item => item.memoryTransform).join('\n');
assert.ok(memoryTransforms.includes('方向盘'), 'memory transforms should include steering wheel metaphor');
assert.ok(memoryTransforms.includes('传送带'), 'memory transforms should include conveyor belt metaphor');
assert.ok(memoryTransforms.includes('转盘'), 'memory transforms should include wheel metaphor');

console.log('✅ agent-loop-scene tests passed');

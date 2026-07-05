#!/usr/bin/env node
/**
 * Validate a memory palace scene's HTML entry and data file.
 *
 * Usage:
 *   node scripts/validate-scene.js --html 如何找到想做的事-记忆宫殿.html --data data/how-to-find-what-you-want.js
 *   node scripts/validate-scene.js --html 定语从句-记忆宫殿.html --data data/relative-clauses.js --legacy
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function parseArgs(argv) {
  const args = { legacy: false };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--html') args.html = argv[++i];
    else if (argv[i] === '--data') args.data = argv[++i];
    else if (argv[i] === '--legacy') args.legacy = true;
    else if (argv[i] === '--root') args.root = argv[++i];
  }
  return args;
}

function inferConfigName(dataCode) {
  const match = dataCode.match(/const\s+([A-Za-z0-9_]+)\s*=\s*\{/);
  if (match) return match[1];
  throw new Error('Could not infer config constant name from data file (expected const foo = { ... })');
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.html || !args.data) {
    console.error('Usage: node scripts/validate-scene.js --html <entry.html> --data <data.js> [--legacy] [--root <repo-root>]');
    process.exit(1);
  }

  const root = path.resolve(args.root || process.cwd());
  const htmlPath = path.join(root, args.html);
  const dataPath = path.join(root, args.data);

  assert.ok(fs.existsSync(htmlPath), `HTML not found: ${htmlPath}`);
  assert.ok(fs.existsSync(dataPath), `Data not found: ${dataPath}`);

  const html = fs.readFileSync(htmlPath, 'utf8');
  const dataCode = fs.readFileSync(dataPath, 'utf8');
  const configName = inferConfigName(dataCode);

  assert.ok(html.includes('memory-palace-engine.js'), 'HTML should load memory-palace-engine.js');
  assert.ok(
    html.includes(`MemoryPalaceEngine.launch(${configName})`),
    `HTML should launch ${configName}`
  );
  assert.ok(html.includes('100dvh'), 'HTML should use 100dvh for mobile viewport');

  const config = vm.runInNewContext(`${dataCode}\n${configName};`, {});
  assert.ok(config.title, 'config.title is required');
  assert.ok(config.map && Number.isFinite(config.map.width) && Number.isFinite(config.map.height), 'config.map dimensions required');
  assert.ok(config.player && (Number.isFinite(config.player.startX) || Number.isFinite(config.player.startPx)), 'config.player start position required');
  assert.ok(config.conceptData && typeof config.conceptData === 'object', 'config.conceptData required');
  assert.ok(Array.isArray(config.objects), 'config.objects must be an array');

  const concepts = Object.keys(config.conceptData);
  assert.ok(concepts.length >= 1, 'conceptData should not be empty');

  const decorations = Array.isArray(config.decorations) ? config.decorations : [];
  const isBackgroundMode = config.map?.mode === 'background' && config.backgroundImage;
  const compositeKeys = new Set([
    'cn_student_rows', 'career_u_table', 'cn_front_blackboard',
    'career_whiteboard_wall', 'career_file_wall', 'living_sofa_set', 'living_tv_wall',
    'living_bookshelf_wall'
  ]);
  if (!isBackgroundMode) {
    assert.ok(
      decorations.length >= 8,
      `scene should be visually full: need >= 8 decorations, got ${decorations.length}`
    );
    const hasComposite = decorations.some(d => compositeKeys.has(d.key));
    assert.ok(
      hasComposite,
      'scene should include at least one composite furniture decoration (e.g. cn_student_rows, career_u_table)'
    );
  } else {
    assert.ok(config.backgroundImage.path, 'background mode requires backgroundImage.path');
  }

  for (const [id, concept] of Object.entries(config.conceptData)) {
    assert.ok(concept.title, `${id}: title required`);
    assert.ok(concept.location, `${id}: location required`);
    assert.ok(concept.explanation && concept.explanation.length > 40, `${id}: explanation too short`);
    assert.ok(concept.quote, `${id}: quote required`);
    assert.ok(concept.relation, `${id}: relation required`);
    if (!args.legacy) {
      assert.ok(concept.memoryTransform, `${id}: memoryTransform required (use --legacy to skip)`);
      assert.ok(concept.recallPrompt, `${id}: recallPrompt required (use --legacy to skip)`);
      assert.ok(concept.selfCheck, `${id}: selfCheck required (use --legacy to skip)`);
    }
  }

  const objectIds = new Set(config.objects.map(obj => obj.id));
  for (const id of concepts) {
    assert.ok(objectIds.has(id), `${id}: missing interactive object`);
  }
  assert.ok(config.objects.length >= concepts.length, 'objects count should cover all concepts');

  for (const obj of config.objects) {
    const isHotspot = config.map?.mode === 'background' && obj.hidden;
    if (!isHotspot) {
      assert.ok(obj.key, `object ${obj.id || '?'}: key required`);
      assert.ok(Number.isFinite(obj.x) && Number.isFinite(obj.y), `object ${obj.id}: x/y required`);
    } else {
      assert.ok(Number.isFinite(obj.px) && Number.isFinite(obj.py), `object ${obj.id}: px/py required in background mode`);
    }
    assert.ok(obj.id, 'each object needs id matching conceptData key');
  }

  console.log(`OK: ${configName} — ${concepts.length} concepts, ${config.objects.length} objects, ${decorations.length} decorations`);
}

main();

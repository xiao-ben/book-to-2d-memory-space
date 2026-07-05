const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const engine = fs.readFileSync(path.join(root, 'memory-palace-engine.js'), 'utf8');
const html = fs.readFileSync(path.join(root, '定语从句-记忆宫殿.html'), 'utf8');

assert.ok(engine.includes('Phaser.Scale.RESIZE'), 'engine should resize game canvas to the browser viewport');
assert.ok(engine.includes('_applyResponsiveCamera'), 'engine should apply responsive camera zoom and bounds');
assert.ok(engine.includes("this.scale.on('resize'"), 'engine should update camera when viewport size changes');
assert.ok(engine.includes('minScrollableTiles'), 'camera zoom should keep compact maps scrollable');
assert.ok(engine.includes('_shouldCenterMapOnStart'), 'large screens should default to a centered map view');
assert.ok(engine.includes('_centerCameraOnMap'), 'camera should be able to center on the map before player movement');
assert.ok(engine.includes('_startCameraFollow'), 'camera should begin following after player movement');
assert.ok(engine.includes('fillViewportZoom'), 'camera zoom should fill the viewport without showing background edges');
assert.ok(engine.includes('initialPlayerBottomPadding'), 'centered start should keep the bottom player visible');
assert.ok(engine.includes('_getDialogLayout'), 'dialog should be laid out from the current viewport');
assert.ok(engine.includes('_layoutDialogBox'), 'dialog should be repositioned after viewport changes');
assert.ok(engine.includes('_ensureDomDialog'), 'dialog should be rendered in DOM outside the game camera');
assert.ok(engine.includes('_worldToScreen'), 'DOM prompts should use camera-aware world-to-screen projection');
assert.ok(engine.includes('_ensureMobileControls'), 'engine should create touch controls for mobile movement');
assert.ok(engine.includes('mobileInput'), 'mobile controls should feed movement state');
assert.ok(engine.includes('mobile-action'), 'mobile controls should include a visible interact button');
assert.ok(engine.includes('mobile-joystick'), 'mobile controls should use a joystick-style touch pad');
assert.ok(engine.includes('mobile-joystick-knob'), 'mobile joystick should include a draggable knob');
assert.ok(engine.includes('_setMobileJoystickVector'), 'mobile joystick should convert drag vectors into movement state');
assert.ok(engine.includes('Math.abs(dx) > Math.abs(dy)'), 'mobile joystick should lock movement to horizontal or vertical directions');
assert.ok(engine.includes('touch-action: none'), 'mobile controls should prevent browser gesture interference');
assert.ok(engine.includes('dialog-next'), 'dialog should expose a tappable next/close button');
assert.ok(engine.includes('-webkit-overflow-scrolling: touch'), 'dialog content should scroll naturally on mobile');
assert.ok(engine.includes('window.MemoryPalaceGame'), 'launch should expose the Phaser game for browser-based interaction checks');
assert.ok(engine.includes('return game'), 'launch should return the Phaser game instance');
assert.ok(engine.includes('Phaser.CANVAS'), 'renderer should avoid WebGL buffer artifacts in the bundled file');
assert.ok(!engine.includes('const W = 960, H = 720'), 'dialog should not use fixed 960x720 coordinates');
assert.ok(html.includes('100dvh'), 'entry HTML should use dynamic viewport height on mobile browsers');

console.log('responsive camera checks passed');

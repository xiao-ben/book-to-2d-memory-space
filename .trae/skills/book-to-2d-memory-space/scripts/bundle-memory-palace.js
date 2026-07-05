#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const PNG_ASSET_RE = /path\s*:\s*(['"])(assets\/[^'"]+\.png)\1/g;
const CSS_PNG_URL_RE = /url\(\s*(['"]?)(assets\/[^'")]+\.png)\1\s*\)/g;

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    if (!key.startsWith('--')) throw new Error(`Unexpected argument: ${key}`);
    const name = key.slice(2);
    const value = argv[i + 1];
    if (!value || value.startsWith('--')) throw new Error(`Missing value for --${name}`);
    args[name] = value;
    i++;
  }
  if (!args.entry) throw new Error('Missing required --entry <path>');
  if (!args.out) throw new Error('Missing required --out <path>');
  return args;
}

function stripUrlSuffix(resourcePath) {
  return resourcePath.split(/[?#]/)[0];
}

function toPosixPath(filePath) {
  return filePath.split(path.sep).join('/');
}

function resolveLocalResource(rootDir, resourcePath) {
  const cleanPath = stripUrlSuffix(resourcePath);
  const resolved = path.resolve(rootDir, cleanPath);
  const relative = path.relative(rootDir, resolved);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`Resource escapes root: ${resourcePath}`);
  }
  return resolved;
}

function readLocalFile(rootDir, resourcePath) {
  const fullPath = resolveLocalResource(rootDir, resourcePath);
  if (!fs.existsSync(fullPath)) throw new Error(`Local resource not found: ${resourcePath}`);
  return fs.readFileSync(fullPath);
}

async function readScriptSource(rootDir, src) {
  if (/^https?:\/\//i.test(src)) {
    const response = await fetch(src);
    if (!response.ok) throw new Error(`Failed to fetch remote script: ${src} (${response.status})`);
    return { source: await response.text(), remote: true };
  }
  return { source: readLocalFile(rootDir, src).toString('utf8'), remote: false };
}

function collectJsAssets(rootDir, source, assets) {
  return source.replace(PNG_ASSET_RE, (match, quote, assetPath) => {
    if (!assets.has(assetPath)) {
      const buffer = readLocalFile(rootDir, assetPath);
      assets.set(assetPath, buffer.toString('base64'));
    }
    return `path: __singleFileAssetUrl(${JSON.stringify(assetPath)})`;
  });
}

function inlineCssAssetUrls(rootDir, html) {
  let cssAssetCount = 0;
  const output = html.replace(CSS_PNG_URL_RE, (match, quote, assetPath) => {
    const buffer = readLocalFile(rootDir, assetPath);
    cssAssetCount++;
    return `url('data:image/png;base64,${buffer.toString('base64')}')`;
  });
  return { html: output, cssAssetCount };
}

function buildAssetResolver(assets) {
  const assetObject = {};
  for (const [assetPath, base64] of assets.entries()) assetObject[assetPath] = base64;
  return `
const __SINGLE_FILE_ASSETS__ = ${JSON.stringify(assetObject)};
const __SINGLE_FILE_ASSET_URLS__ = Object.create(null);
function __singleFileAssetUrl(assetPath) {
  if (__SINGLE_FILE_ASSET_URLS__[assetPath]) return __SINGLE_FILE_ASSET_URLS__[assetPath];
  const base64 = __SINGLE_FILE_ASSETS__[assetPath];
  if (!base64) throw new Error('Missing inlined asset: ' + assetPath);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
  __SINGLE_FILE_ASSET_URLS__[assetPath] = url;
  return url;
}
`;
}

function escapeInlineScript(source) {
  return source.replace(/<\/script/gi, '<\\/script');
}

async function bundle({ entry, out, root }) {
  const entryPath = path.resolve(entry);
  if (!fs.existsSync(entryPath)) throw new Error(`Entry file not found: ${entry}`);
  const rootDir = path.resolve(root || path.dirname(entryPath));
  const outPath = path.resolve(out);

  let html = fs.readFileSync(entryPath, 'utf8');
  const cssResult = inlineCssAssetUrls(rootDir, html);
  html = cssResult.html;

  const assets = new Map();
  let scriptCount = 0;
  const scriptTagRe = /<script\b([^>]*)\bsrc=(['"])([^'"]+)\2([^>]*)>\s*<\/script>/gi;

  const segments = [];
  let lastIndex = 0;
  let match;
  while ((match = scriptTagRe.exec(html))) {
    segments.push(html.slice(lastIndex, match.index));
    const src = match[3];
    const { source, remote } = await readScriptSource(rootDir, src);
    let transformed = source;
    if (!remote) transformed = collectJsAssets(rootDir, transformed, assets);
    segments.push({ type: 'script', source: transformed, usesAssets: !remote && transformed.includes('__singleFileAssetUrl(') });
    scriptCount++;
    lastIndex = scriptTagRe.lastIndex;
  }
  segments.push(html.slice(lastIndex));

  let resolverInjected = false;
  const resolver = assets.size > 0 ? buildAssetResolver(assets) : '';
  let output = segments.map((segment) => {
    if (typeof segment === 'string') return segment;
    let source = segment.source;
    if (segment.usesAssets && !resolverInjected) {
      source = `${resolver}\n${source}`;
      resolverInjected = true;
    }
    return `<script>\n${escapeInlineScript(source)}\n</script>`;
  }).join('');
  if (!resolverInjected && assets.size > 0) {
    output = output.replace('</body>', `<script>\n${buildAssetResolver(assets)}\n</script>\n</body>`);
  }
  if (assets.size === 0) {
    console.warn('Warning: no JS PNG assets were found. This is expected only for scenes without local PNG tileAssets.');
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, output, 'utf8');

  const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`Bundled ${toPosixPath(path.relative(process.cwd(), outPath)) || outPath}`);
  console.log(`Inlined scripts: ${scriptCount}`);
  console.log(`Inlined JS PNG assets: ${assets.size}`);
  console.log(`Inlined CSS PNG assets: ${cssResult.cssAssetCount}`);
  console.log(`Output size: ${sizeKb} KB`);
}

async function main() {
  try {
    await bundle(parseArgs(process.argv));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

main();

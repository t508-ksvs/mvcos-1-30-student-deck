import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve('.');
const indexPath = path.join(root, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');

test('all inline scripts in index.html parse cleanly', () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.ok(scripts.length >= 3, 'Expected inline scripts in index.html');
  scripts.forEach((code, idx) => {
    assert.doesNotThrow(() => new vm.Script(code), `Script #${idx + 1} failed to parse`);
  });
});

test('all 30 core _v2.webp images exist on disk', () => {
  const coreMatches = [...html.matchAll(/src="(images\/\d+_CG[a-zA-Z0-9_]+_v2\.webp)"/g)].map((m) => m[1]);
  const uniqueCore = Array.from(new Set(coreMatches));
  assert.equal(uniqueCore.length, 30, `Expected 30 unique core _v2.webp images, got ${uniqueCore.length}`);
  for (const rel of uniqueCore) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing core image: ${rel}`);
  }
});

test('all extension images in content (including 7 new WebPs) exist and have imageWords', () => {
  const contentMatch = html.match(/const content = (\{[\s\S]*?\n  \});/);
  assert.ok(contentMatch, 'Could not find content dictionary in index.html');
  const content = vm.runInNewContext(`(${contentMatch[1]})`);
  assert.equal(Object.keys(content).length, 30, 'Expected 30 units in content');

  const expectedNewWebps = [
    '5_CG_medi.webp',
    '6_CG_dict.webp',
    '8_CG_stat.webp',
    '14_CG_circum_circ_cycl.webp',
    '18_CG_psych.webp',
    '29_CG_bene.webp',
    '30_CGify.webp'
  ];

  const seenExts = new Set();
  for (let n = 1; n <= 30; n++) {
    const unit = content[n];
    assert.ok(unit && Array.isArray(unit.images) && unit.images.length >= 1, `Unit ${n} missing images`);
    assert.ok(Array.isArray(unit.imageLabels) && unit.imageLabels.length === unit.images.length, `Unit ${n} imageLabels count mismatch`);
    if (unit.images.length > 1) {
      assert.ok(Array.isArray(unit.imageWords) && unit.imageWords.length === unit.images.length, `Multi-image unit ${n} must define matching imageWords`);
    }
    for (const imgName of unit.images) {
      const webpName = imgName.replace(/\.png$/i, '.webp');
      seenExts.add(webpName);
      assert.ok(fs.existsSync(path.join(root, 'extensions', webpName)), `Missing extension image: extensions/${webpName}`);
    }
  }

  for (const name of expectedNewWebps) {
    assert.ok(seenExts.has(name), `Expected new extension image ${name} to be wired in content`);
  }
});

test('preserves localStorage progress key and includes upgraded UI controls', () => {
  assert.ok(html.includes("const STORAGE_KEY = 'root-deck-student-progress-v1'"));
  assert.ok(html.includes('id="btn-speed"'));
  assert.ok(html.includes('id="overview-search"'));
  assert.ok(html.includes('id="btn-play-all"'));
  assert.ok(html.includes('https://t508-ksvs.github.io/mvcos-student-deck/'));
  assert.ok(!html.includes('Microsoft David') || html.includes('!/David/i.test'));
});

import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { PNG } from 'pngjs';

const { expo } = JSON.parse(readFileSync('app.json', 'utf8'));

function symbol(file) {
  const { width, height, data, alpha } = PNG.sync.read(readFileSync(file));
  assert.equal(width, 1024);
  assert.equal(height, width);
  let left = width,
    right = 0,
    radius = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128 || data[i] >= 128 || data[i + 2] < 200) continue;
    const x = (i / 4) % width;
    const y = Math.floor(i / 4 / width);
    left = Math.min(left, x);
    right = Math.max(right, x);
    radius = Math.max(radius, Math.hypot(x - width / 2, y - height / 2));
  }
  return { left, right, radius, alpha };
}

test('ícone do iPhone tem fundo opaco e margem ao redor do símbolo', () => {
  const { left, right, alpha } = symbol(expo.ios.icon ?? expo.icon);
  assert.equal(alpha, false);
  assert.ok(left >= 135 && right <= 889);
  assert.ok(right - left >= 585 && right - left <= 715);
});

test('a marca do ícone adaptativo cabe no círculo seguro do Android', () => {
  const { left, right, radius, alpha } = symbol(
    expo.android.adaptiveIcon.foregroundImage,
  );
  assert.equal(alpha, true);
  assert.ok(radius <= (1024 * 33) / 108);
  assert.ok(right - left >= 410);
});

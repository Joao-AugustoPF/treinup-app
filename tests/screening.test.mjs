import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bodySide, highlighted } from '../src/features/screening/regions.ts';
import {
  gesture,
  initialZoom,
  mapViewport,
} from '../src/features/screening/zoom.ts';

test('os lados são os do aluno, vistos de frente e de costas', () => {
  assert.equal(bodySide('left', 'Frente'), 'direito');
  assert.equal(bodySide('left', 'Costas'), 'esquerdo');
  assert.equal(bodySide('right', 'Frente'), 'esquerdo');
  assert.equal(bodySide('right', 'Costas'), 'direito');
  assert.equal(bodySide('common', 'Frente'), 'centro');
});

test('a pinça mantém o ponto entre os dedos e respeita a origem do SVG de costas', () => {
  const viewport = mapViewport('724 0 724 1448', { width: 362, height: 362 });
  const from = gesture([
    { pageX: 80, pageY: 240 },
    { pageX: 120, pageY: 240 },
  ]);
  const to = gesture([
    { pageX: 60, pageY: 240 },
    { pageX: 140, pageY: 240 },
  ]);
  const zoom = viewport.move(initialZoom, to.distance / from.distance, 0, 0, {
    x: 0,
    y: 60,
  });
  const [left, top, width, height] = viewport
    .viewBox(zoom)
    .split(' ')
    .map(Number);
  assert.equal(left + width / 2, 1086);
  assert.equal(top + height / 2 + (60 * height) / 362, 724 + 60 * 4);
  assert.equal(height, 724);
});

test('o arraste para nas bordas e reduzir devolve a figura inteira', () => {
  const box = '-50 -40 734 1538';
  const viewport = mapViewport(box, { width: 350, height: 314 });
  const zoom = viewport.move(initialZoom, 9, 5000, -5000);
  assert.equal(zoom.scale, 4);
  const [, top, , height] = viewport.viewBox(zoom).split(' ').map(Number);
  assert.equal(top + height, 1498);
  assert.equal(viewport.move(zoom, 4, -10000, 10000).x, -zoom.x);
  assert.equal(viewport.viewBox(viewport.move(zoom, 0.5)), box);
  assert.equal(viewport.move(initialZoom, 2, 100, 0).x, 0);
});

test('a marcação destaca somente a região e o lado escolhidos', () => {
  const mark = { region: 'knees', side: 'esquerdo' };
  assert.equal(highlighted('knees', 'esquerdo', mark), true);
  assert.equal(highlighted('knees', 'direito', mark), false);
  assert.equal(highlighted('biceps', 'esquerdo', mark), false);
  for (const side of ['esquerdo', 'direito']) {
    assert.equal(highlighted('knees', side, { ...mark, side: 'ambos' }), true);
  }
});

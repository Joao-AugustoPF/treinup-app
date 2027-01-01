import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import {
  imageUri,
  badgeCaption,
  dimensions,
  workoutStats,
} from '../src/features/community/art.ts';
import { unreadLabel, loadInboxPage } from '../src/services/inboxPage.ts';

const treino = {
  alunoId: 14,
  concluidoEm: '2026-12-31T01:00:00Z',
  nome: 'Orientação privada',
  orientacoes: 'Não divulgar',
  seriesRealizadas: [
    { exercicioId: 1, repeticoes: 8, pesoGramas: 5000 },
    { exercicioId: 1, repeticoes: 9, pesoGramas: 8000 },
    { exercicioId: 4, repeticoes: 12, pesoGramas: 10000 },
  ],
};
test('arte usa o dia da academia e somente o que foi feito, sem identificação nem dados privados', () => {
  const stats = workoutStats(treino, 14, 'America/Sao_Paulo');
  assert.deepEqual(stats, {
    date: '30 de dezembro',
    exercises: 2,
    sets: 3,
    reps: 29,
  });
  assert.equal(
    badgeCaption(stats),
    '30 de dezembro · 2 exercícios · 3 séries · 29 repetições',
  );
});
test('arte não abre treino alheio, pendente ou com data inválida', () => {
  assert.throws(() => workoutStats(treino, 15, 'America/Sao_Paulo'));
  for (const concluidoEm of [null, 'inválida'])
    assert.throws(() =>
      workoutStats({ ...treino, concluidoEm }, 14, 'America/Sao_Paulo'),
    );
});
test('exportação de feed e story preserva as proporções em telas de densidades diferentes', () => {
  for (const scale of [1, 2, 3]) {
    const feed = dimensions('Feed', scale),
      story = dimensions('Story', scale);
    assert.equal(feed.width * scale, 1080);
    assert.equal(story.width * scale, 1080);
    assert.equal(feed.height * scale, 1350);
    assert.equal(story.height * scale, 1920);
  }
});
test('indicadores refletem o total do servidor, incluindo avisos fora da página', async () => {
  for (const [count, label] of [
    [3, '3'],
    [2, '2'],
    [0, undefined],
    [100, '99+'],
  ]) {
    const page = await loadInboxPage(0, async () => ({
      items: [],
      total: 105,
      naoLidas: count,
    }));
    assert.equal(unreadLabel(page.unreadCount), label);
  }
});

test('a imagem compartilhada é um arquivo local em ambas as plataformas', () => {
  assert.equal(
    imageUri('/tmp/ReactNative/arte.jpg'),
    'file:///tmp/ReactNative/arte.jpg',
  );
  assert.equal(imageUri('file:///cache/arte.jpg'), 'file:///cache/arte.jpg');
  assert.throws(() => imageUri('https://example.invalid/midia/1'));
  assert.throws(() => imageUri('//example.invalid/caminho'));
});
test('o JPEG gerado no Android mantém bytes e tipo no upload, sem alterar outros envios', async () => {
  const files = readFileSync(
    new URL('../src/services/files.ts', import.meta.url),
    'utf8',
  );
  const { outputText } = ts.transpileModule(files, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const sent = [];
  const client = {
    academyPath: (id, path) => '/academias/' + id + path,
    request: async (path, { body }) => {
      sent.push({ path, body });
      return { id: 7 };
    },
  };
  const api = {};
  const original = new Blob([Uint8Array.of(0xff, 0xd8, 0xff, 0xd9)]);
  runInNewContext(outputText, {
    exports: api,
    require: (name) => (name === '../api/client' ? client : {}),
    fetch: async () => new Response(original),
  });
  const uri = 'file:///cache/arte.jpg';
  assert.equal(await api.uploadImage(14, uri, 'image/jpeg'), 7);
  assert.equal(sent[0].path, '/academias/14/arquivos');
  assert.equal(sent[0].body.type, 'image/jpeg');
  assert.deepEqual(
    await sent[0].body.arrayBuffer(),
    await original.arrayBuffer(),
  );
  await api.uploadImage(14, uri);
  assert.equal(sent[1].body.type, '');
});

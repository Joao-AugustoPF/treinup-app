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
import {
  unreadLabel,
  loadInboxPage,
  unreadInteractions,
} from '../src/services/inboxPage.ts';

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

test('Comunidade conta somente interações não lidas e mantém a caixa geral', async () => {
  const page = await loadInboxPage(0, async () => ({
    items: [
      { id: 1, publicacaoId: 70, lida: false },
      { id: 2, publicacaoId: 70, lida: false },
      { id: 3, publicacaoId: 80, lida: true },
      { id: 4, titulo: 'Nova curtida', lida: false },
      { id: 5, publicacaoId: -1, lida: false },
    ],
    total: 5,
    naoLidas: 4,
  }));
  const activity = await unreadInteractions(page, () =>
    assert.fail('Página completa'),
  );
  assert.deepEqual(
    activity.map((item) => item.id),
    ['1', '2'],
  );
  assert.equal(page.unreadCount, 4);
  assert.equal(page.notifications.length, 5);
});

test('interações em outra página contam uma vez e o último aviso lido apaga o indicador', async () => {
  const page = await loadInboxPage(1, async () => ({
    items: [{ id: 21, lida: false }],
    total: 21,
    naoLidas: 2,
  }));
  const interaction = { id: 7, publicacaoId: 4, lida: false };
  const activity = await unreadInteractions(page, async () => [
    interaction,
    interaction,
    { id: 21, lida: false },
  ]);
  assert.deepEqual(
    activity.map((item) => item.postId),
    [4],
  );
  const afterRead = await unreadInteractions({ ...page, unreadCount: 1 }, () =>
    assert.fail('Sem outras pendências'),
  );
  assert.equal(unreadLabel(afterRead.length), undefined);
  await assert.rejects(
    unreadInteractions(page, async () => {
      throw new Error('Sem conexão');
    }),
    /Sem conexão/,
  );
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

test('avisos levam à publicação mesmo lidos, sem redirecionar avisos comuns', async () => {
  const page = await loadInboxPage(0, async () => ({
    items: [15, undefined, 0, -5, 1.25].map((publicacaoId, id) => ({
      id,
      publicacaoId,
      lida: true,
      criadoEm: '2027-01-01T00:00:00Z',
    })),
    total: 5,
    naoLidas: 0,
  }));
  assert.deepEqual(
    page.notifications.map((item) => item.postId),
    [15, undefined, undefined, undefined, undefined],
  );
});

test('comentários mantêm a academia, a página e a chave de reenvio', async () => {
  const { outputText } = ts.transpileModule(
    readFileSync(
      new URL('../src/services/community.ts', import.meta.url),
      'utf8',
    ),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  );
  const api = {},
    sent = [];
  const client = {
    academyPath: (academy, path) => '/' + academy + path,
    request: async (path, options) => {
      sent.push([
        options.method ?? 'GET',
        path,
        options.body?.conteudo,
        options.idempotencyKey,
      ]);
      if (sent.length === 3) throw Error('timeout');
    },
  };
  runInNewContext(outputText, {
    exports: api,
    require: (name) => (name === '../api/client' ? client : {}),
  });
  const post = '/21/comunidade/publicacoes/39';
  assert.throws(() => api.getPost('21', NaN));
  await api.getPost('21', 39);
  await api.comments('21', 39, 2);
  const send = () => api.commentOnPost('21', 39, '  Bom treino! ', 'teste');
  await assert.rejects(send, /timeout/);
  await send();
  await api.reportComment('21', 39, 7);
  await api.removeComment('21', 39, 8);
  assert.deepEqual(
    sent.map(([method, path]) => [method, path]),
    [
      ['GET', post],
      ['GET', post + '/comentarios?pageSize=20&page=2'],
      ['POST', post + '/comentarios'],
      ['POST', post + '/comentarios'],
      ['PUT', post + '/comentarios/7/denuncia'],
      ['DELETE', post + '/comentarios/8'],
    ],
  );
  assert.deepEqual(sent[2], sent[3]);
  assert.deepEqual(sent[2].slice(2), ['Bom treino!', 'teste']);
});

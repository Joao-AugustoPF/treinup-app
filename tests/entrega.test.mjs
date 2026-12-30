import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import configure from '../app.config.js';

const build = () => configure({ config: { android: {}, plugins: [] } });

test('o perfil de produção exige servidores HTTPS sem dados de acesso na URL', (t) => {
  const original = { ...process.env };
  t.after(() => {
    process.env = original;
  });
  process.env.EAS_BUILD_PROFILE = 'production';
  process.env.TREINOPP_LOCAL = '1';
  assert.throws(build, /API local/);
  delete process.env.TREINOPP_LOCAL;
  process.env.EXPO_PUBLIC_TREINOPP_ISSUER =
    'https://login.example.org/realms/treinopp';
  for (const invalid of [
    '',
    'http://127.0.0.1',
    'https://localhost',
    'https://a@api.example.org',
    'https://api.example.org?x=1',
    'URL',
  ]) {
    process.env.EXPO_PUBLIC_TREINOPP_API = invalid;
    assert.throws(build, /EXPO_PUBLIC_TREINOPP_API/);
  }
  process.env.EXPO_PUBLIC_TREINOPP_API = 'https://api.example.org';
  delete process.env.EXPO_PUBLIC_TREINOPP_ISSUER;
  assert.throws(build, /EXPO_PUBLIC_TREINOPP_ISSUER/);
  process.env.EXPO_PUBLIC_TREINOPP_ISSUER =
    'https://login.example.org/realms/treinopp';
  const props = build().plugins.find(
    ([nome]) => nome === 'expo-build-properties',
  );
  assert.equal(props[1].android.usesCleartextTraffic, false);
});

test('aplicativo e dependências sem o SDK anterior', () => {
  for (const dir of ['src', 'app', 'components', 'constants', 'hooks']) {
    for (const file of readdirSync(dir, { recursive: true })) {
      if (!/\.[jt]sx?$/.test(file)) continue;
      const path = dir + '/' + file;
      assert.doesNotMatch(readFileSync(path, 'utf8'), /appwrite|\$id\b/i, path);
    }
  }
  for (const file of ['package.json', 'yarn.lock', 'app.config.js', 'app.json'])
    assert.doesNotMatch(readFileSync(file, 'utf8'), /appwrite/i, file);
});

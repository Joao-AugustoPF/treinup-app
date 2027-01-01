import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import configure from '../app.config.js';

const build = () => configure({ config: { android: {}, plugins: [] } });

test('o pacote de produção aponta para a API e o realm públicos do piloto', () => {
  const { production, preview } = JSON.parse(
    readFileSync('eas.json', 'utf8'),
  ).build;
  assert.deepEqual(production.env, {
    EXPO_PUBLIC_TREINOPP_API: 'https://api.treinopp.com',
    EXPO_PUBLIC_TREINOPP_ISSUER: 'https://login.treinopp.com/realms/treinopp',
  });
  assert.equal(preview.environment, 'preview');
});

test('o piloto é interno e não permite omitir ou abrir o cadastro na compilação', (t) => {
  const { piloto, preview, production } = JSON.parse(
    readFileSync('eas.json', 'utf8'),
  ).build;
  assert.equal(piloto.extends, 'preview');
  assert.equal(preview.distribution, 'internal');
  assert.deepEqual(piloto.env, {
    ...production.env,
    EXPO_PUBLIC_TREINOPP_CADASTRO: 'fechado',
  });
  const original = process.env;
  t.after(() => {
    process.env = original;
  });
  process.env = { ...piloto.env, EAS_BUILD_PROFILE: 'piloto' };
  assert.doesNotThrow(build);
  process.env.TREINOPP_LOCAL = '1';
  assert.throws(build, /API local/);
  delete process.env.TREINOPP_LOCAL;
  for (const value of ['', 'aberto', 'fehchado', undefined]) {
    if (value === undefined) delete process.env.EXPO_PUBLIC_TREINOPP_CADASTRO;
    else process.env.EXPO_PUBLIC_TREINOPP_CADASTRO = value;
    assert.throws(build, /EXPO_PUBLIC_TREINOPP_CADASTRO/);
  }
});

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
    'https://127.0.0.2',
    'https://api.treinopp.test',
    'https://api.example.org/v1',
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
  process.env.EAS_BUILD_PROFILE = 'preview';
  process.env.EXPO_PUBLIC_TREINOPP_ISSUER = 'https://login.example.org';
  assert.throws(build, /EXPO_PUBLIC_TREINOPP_ISSUER/);
  delete process.env.EXPO_PUBLIC_TREINOPP_API;
  assert.throws(build, /EXPO_PUBLIC_TREINOPP_API/);
});

test('a distribuição dispensa sobreposição e preserva as restrições do app', (t) => {
  const original = { ...process.env };
  t.after(() => {
    process.env = original;
  });
  delete process.env.TREINOPP_LOCAL;
  process.env.EXPO_PUBLIC_TREINOPP_API = 'https://api.example.org';
  process.env.EXPO_PUBLIC_TREINOPP_ISSUER =
    'https://login.example.org/realms/treinopp';
  const config = JSON.parse(readFileSync('app.json', 'utf8')).expo;
  for (const profile of ['preview', 'production']) {
    process.env.EAS_BUILD_PROFILE = profile;
    const android = configure({ config }).android;
    for (const name of [
      'SYSTEM_ALERT_WINDOW',
      'RECORD_AUDIO',
      'WRITE_EXTERNAL_STORAGE',
    ]) {
      assert.ok(
        android.blockedPermissions.includes('android.permission.' + name),
      );
    }
    assert.ok(android.permissions.includes('android.permission.CAMERA'));
  }
  process.env.EAS_BUILD_PROFILE = 'development';
  assert.deepEqual(
    configure({ config }).android.blockedPermissions,
    config.android.blockedPermissions,
  );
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

test('TestFlight mantém o login do aluno no pacote da ficha Apple e o cadastro fechado', (t) => {
  const original = process.env;
  t.after(() => {
    process.env = original;
  });

  const { expo } = JSON.parse(readFileSync('app.json', 'utf8'));
  const { build, submit, cli } = JSON.parse(readFileSync('eas.json', 'utf8'));
  const profile = build.testflight;
  assert.equal(cli.appVersionSource, 'remote');
  assert.equal(profile.extends, 'production');
  assert.equal(build.production.autoIncrement, true);
  assert.equal(profile.distribution, 'store');
  assert.equal(profile.ios.buildConfiguration, 'Release');
  assert.equal(submit.testflight.ios.ascAppId, '6748577565');
  const env = {
    ...build.production.env,
    ...profile.env,
    EAS_BUILD_PROFILE: 'testflight',
    EAS_BUILD_PLATFORM: 'ios',
  };
  process.env = { ...env };
  const config = configure({ config: expo });
  assert.equal(config.ios.bundleIdentifier, 'com.treinopp.app');
  assert.equal(config.scheme, 'treinopp');
  assert.equal(
    config.ios.infoPlist.NSAppTransportSecurity.NSAllowsArbitraryLoads,
    false,
  );
  assert.equal(env.EXPO_PUBLIC_TREINOPP_CADASTRO, 'fechado');

  for (const invalid of [
    { TREINOPP_LOCAL: '1' },
    { EXPO_PUBLIC_TREINOPP_CADASTRO: 'aberto' },
    { EXPO_PUBLIC_TREINOPP_API: 'https://api.example.org' },
    { EXPO_PUBLIC_TREINOPP_ISSUER: 'https://login.treinopp.com/realms/outro' },
  ]) {
    process.env = { ...env, ...invalid };
    assert.throws(
      () => configure({ config: expo }),
      /API local|CADASTRO|TestFlight/,
    );
  }
  process.env = { ...env };
  delete process.env.EXPO_PUBLIC_TREINOPP_CADASTRO;
  assert.throws(() => configure({ config: expo }), /CADASTRO/);
  process.env = { ...env };
  for (const wrong of [
    { scheme: 'outro' },
    { ios: { ...expo.ios, bundleIdentifier: 'br.com.outro' } },
  ]) {
    assert.throws(
      () => configure({ config: { ...expo, ...wrong } }),
      /TestFlight/,
    );
  }
});

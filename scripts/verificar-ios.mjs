import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const { build, submit } = JSON.parse(readFileSync('eas.json', 'utf8'));
const { expo } = JSON.parse(readFileSync('app.json', 'utf8'));
const profile = build.testflight;
const env = {
  ...process.env,
  ...build[profile.extends].env,
  ...profile.env,
  EXPO_NO_DOTENV: '1',
  EXPO_NO_TELEMETRY: '1',
  EAS_BUILD_PLATFORM: 'ios',
  EAS_BUILD_PROFILE: 'testflight',
  NODE_ENV: 'production',
};
const cli = 'node_modules/expo/bin/cli';
function run(args, stdio = 'inherit') {
  return execFileSync(process.execPath, [cli, ...args], {
    env,
    stdio,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
}

const config = JSON.parse(
  run(
    ['config', '--type', 'introspect', '--json'],
    ['ignore', 'pipe', 'inherit'],
  ),
);
const { infoPlist, entitlements, expoPlist } = config._internal.modResults.ios;
assert.equal(config.version, expo.version);
assert.equal(profile.channel, 'piloto');
assert.equal(build.piloto.channel, profile.channel);
assert.notEqual(build.production.channel, profile.channel);
assert.equal(expoPlist.EXUpdatesEnabled, true);
assert.equal(expoPlist.EXUpdatesRuntimeVersion, config.version);
assert.equal(
  expoPlist.EXUpdatesURL,
  'https://u.expo.dev/' + expo.extra.eas.projectId,
);
assert.equal(config.ios.bundleIdentifier, 'com.treinopp.app');
assert.equal(submit.testflight.ios.ascAppId, '6748577565');
assert.equal(infoPlist.CFBundleDisplayName, 'TreinOPP');
assert.equal(infoPlist.UIViewControllerBasedStatusBarAppearance, true);
assert.equal(infoPlist.UIStatusBarStyle, 'UIStatusBarStyleDarkContent');
assert.ok(
  infoPlist.CFBundleURLTypes.some((type) =>
    type.CFBundleURLSchemes.includes('treinopp'),
  ),
);
assert.equal(infoPlist.NSAppTransportSecurity.NSAllowsArbitraryLoads, false);
assert.match(infoPlist.NSCameraUsageDescription, /perfil/);
assert.match(infoPlist.NSPhotoLibraryUsageDescription, /perfil/);
assert.ok(
  !infoPlist.NSFaceIDUsageDescription &&
    !infoPlist.NSMicrophoneUsageDescription,
);
assert.ok(entitlements['aps-environment']);
const icon = readFileSync(config.icon);
assert.equal(icon.readUInt32BE(16), 1024);
assert.equal(icon.readUInt32BE(20), 1024);
console.log(
  'Identidade iOS, barra de status, ícone de origem, permissões e retorno do login conferidos.',
);

const output = resolve(process.argv[2] || 'dist/testflight');
run([
  'export',
  '--platform',
  'ios',
  '--output-dir',
  output,
  '--max-workers',
  '2',
]);
const destination = join(output, '_expo', 'static', 'js', 'ios');
const bundles = readdirSync(destination).filter((file) =>
  /\.(hbc|js)$/.test(file),
);
assert.ok(bundles.length > 0, 'Pacote iOS ausente');
const bytes = Buffer.concat(
  bundles.map((file) => readFileSync(join(destination, file))),
);
for (const key of ['EXPO_PUBLIC_TREINOPP_API', 'EXPO_PUBLIC_TREINOPP_ISSUER']) {
  assert.ok(bytes.includes(env[key]), key + ' ausente do pacote iOS');
}
for (const text of [
  'Nova medida',
  'Salvar medida',
  'appwrite',
  'EXPO_PUBLIC_APPWRITE',
  'http://127.0.0.1:18980',
  'http://127.0.0.1:18981',
]) {
  assert.ok(
    !bytes.includes(text),
    'Referência indevida no pacote iOS: ' + text,
  );
}
console.log(
  'Exportação iOS validada. A assinatura e os testes no aparelho são etapas separadas.',
);

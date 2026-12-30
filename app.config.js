const { existsSync } = require('node:fs');
const { join } = require('node:path');

function productionServer(key) {
  const raw = process.env[key]?.trim();
  const url = raw && URL.canParse(raw) ? new URL(raw) : null;
  if (
    !url ||
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  ) {
    throw new Error('Configure ' + key + ' com um endereço HTTPS de produção.');
  }
}

module.exports = ({ config }) => {
  const google =
    process.env.GOOGLE_SERVICES_JSON ||
    join(process.cwd(), 'google-services.json');
  const local = process.env.TREINOPP_LOCAL === '1';
  if (local && process.env.EAS_BUILD_PROFILE === 'production') {
    throw new Error('O perfil de produção não permite a API local.');
  }
  if (process.env.EAS_BUILD_PROFILE === 'production') {
    productionServer('EXPO_PUBLIC_TREINOPP_API');
    productionServer('EXPO_PUBLIC_TREINOPP_ISSUER');
  }
  return {
    ...config,
    android: {
      ...config.android,
      ...(existsSync(google) && { googleServicesFile: google }),
    },
    plugins: [
      ...config.plugins,
      ['expo-build-properties', { android: { usesCleartextTraffic: local } }],
    ],
  };
};

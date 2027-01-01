const { existsSync, readFileSync } = require('node:fs');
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
    ['localhost', '0.0.0.0', '[::1]', '[::]'].includes(url.hostname) ||
    url.hostname.startsWith('127.') ||
    /\.(localhost|local|test|invalid)$/i.test(url.hostname) ||
    (key === 'EXPO_PUBLIC_TREINOPP_API' && url.pathname !== '/') ||
    (key === 'EXPO_PUBLIC_TREINOPP_ISSUER' && url.pathname === '/')
  ) {
    throw new Error('Configure ' + key + ' com um endereço HTTPS de produção.');
  }
}

module.exports = ({ config }) => {
  const google =
    process.env.GOOGLE_SERVICES_JSON ||
    join(process.cwd(), 'google-services.json');
  const local = process.env.TREINOPP_LOCAL === '1';
  const profile = process.env.EAS_BUILD_PROFILE;
  const release = ['preview', 'piloto', 'production', 'testflight'].includes(
    profile,
  );
  const registration = process.env.EXPO_PUBLIC_TREINOPP_CADASTRO ?? 'aberto';
  if (!['aberto', 'fechado'].includes(registration)) {
    throw new Error(
      'EXPO_PUBLIC_TREINOPP_CADASTRO deve ser aberto ou fechado.',
    );
  }
  if (
    ['piloto', 'testflight'].includes(profile) &&
    registration !== 'fechado'
  ) {
    throw new Error(
      `O perfil ${profile} exige EXPO_PUBLIC_TREINOPP_CADASTRO=fechado.`,
    );
  }
  if (release && local) {
    throw new Error('A distribuição do app não permite a API local.');
  }
  if (release) {
    productionServer('EXPO_PUBLIC_TREINOPP_API');
    productionServer('EXPO_PUBLIC_TREINOPP_ISSUER');
    if (
      profile === 'testflight' &&
      (process.env.EXPO_PUBLIC_TREINOPP_API !== 'https://api.treinopp.com' ||
        process.env.EXPO_PUBLIC_TREINOPP_ISSUER !==
          'https://login.treinopp.com/realms/treinopp' ||
        config.ios?.bundleIdentifier !== 'com.treinopp.app' ||
        config.scheme !== 'treinopp')
    ) {
      throw new Error(
        'Confira os domínios e a identidade do TreinOPP para o TestFlight.',
      );
    }
    if (existsSync(google) && process.env.EAS_BUILD_PLATFORM !== 'ios') {
      const clients = JSON.parse(readFileSync(google, 'utf8')).client;
      if (
        !clients?.some(
          (item) =>
            item.client_info?.android_client_info?.package_name ===
            config.android.package,
        )
      ) {
        throw new Error(
          'O arquivo do Firebase não corresponde ao identificador Android do TreinOPP.',
        );
      }
    }
  }
  return {
    ...config,
    ios: {
      ...config.ios,
      infoPlist: {
        ...config.ios?.infoPlist,
        ...(release && {
          NSAppTransportSecurity: { NSAllowsArbitraryLoads: false },
        }),
      },
    },
    android: {
      ...config.android,
      ...(release && {
        blockedPermissions: [
          ...new Set([
            ...(config.android.blockedPermissions ?? []),
            'android.permission.SYSTEM_ALERT_WINDOW',
          ]),
        ],
      }),
      ...(existsSync(google) && { googleServicesFile: google }),
    },
    plugins: [
      ...config.plugins,
      ['expo-build-properties', { android: { usesCleartextTraffic: local } }],
    ],
  };
};

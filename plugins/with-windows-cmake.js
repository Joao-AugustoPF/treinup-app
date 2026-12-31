const { withAppBuildGradle } = require('expo/config-plugins');

// O Ninja do Android no Windows não consegue criar os caminhos completos do codegen do RN.
module.exports = function withWindowsCMake(config) {
  if (process.platform !== 'win32') return config;
  return withAppBuildGradle(config, (project) => {
    const file = project.modResults;
    const anchor = 'defaultConfig {';
    if (file.contents.includes('CMAKE_OBJECT_PATH_MAX=')) return project;
    if (file.language !== 'groovy' || !file.contents.includes(anchor))
      throw new Error(
        'Revise o bloco defaultConfig do Android para o CMake no Windows.',
      );
    file.contents = file.contents.replace(
      anchor,
      `defaultConfig {
        externalNativeBuild {
            cmake {
                arguments "-DCMAKE_OBJECT_PATH_MAX=220", "-DCMAKE_JOB_POOLS=local=2", "-DCMAKE_JOB_POOL_COMPILE=local", "-DCMAKE_JOB_POOL_LINK=local"
            }
        }`,
    );
    return project;
  });
};

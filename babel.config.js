module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@components': './src/components',
            '@screens': './src/screens',
            '@store': './src/store',
            '@types': './src/types',
            '@utils': './src/utils',
            '@navigation': './src/navigation',
            '@constants': './src/constants',
            '@hooks': './src/hooks',
            '@theme': './src/theme',
          },
        },
      ],
      [
        'module:react-native-dotenv',
        {
          moduleName: '@env',
          path: '.env',
          allowUndefined: false,
          safe: false,
          allowlist: ['BASE_API_URL', 'ENVIRONMENT'],
        },
      ],
    ],
  };
};

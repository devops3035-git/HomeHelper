module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {'@': './src'},
      },
    ],
    // Reanimated must stay last.
    'react-native-reanimated/plugin',
  ],
};

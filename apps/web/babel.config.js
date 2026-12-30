/* global module, process */
// Next's Turbopack loader and the StyleX PostCSS extractor both read this config.
module.exports = {
  parserOpts: { plugins: ['typescript', 'jsx'] },
  plugins: [
    [
      '@stylexjs/babel-plugin',
      {
        dev: process.env.NODE_ENV === 'development',
        runtimeInjection: false,
        unstable_moduleResolution: { type: 'commonJS' },
      },
    ],
  ],
};

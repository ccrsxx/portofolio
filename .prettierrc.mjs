// @ts-check

/** @typedef {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} PrettierConfig */

/** @satisfies {PrettierConfig} */
const config = {
  plugins: ['prettier-plugin-organize-imports', 'prettier-plugin-tailwindcss'],
  singleQuote: true,
  trailingComma: 'none',
  jsxSingleQuote: true,
  tailwindPreserveWhitespace: true
};

export default config;

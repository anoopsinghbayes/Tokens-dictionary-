import { WEB_PATH, TOKENS_PATH } from './tokens.config';

let selector = ':root,:host,.theme-light';
export const designSystemTokenConfig = (isTheme = false, theme = '', valueProp = '') => {
  const source = [TOKENS_PATH + '**/*.json'];
  const styleFormat = 'css';

  if (isTheme) {
    const themeSelector = `.theme-${theme}`;
    selector = `${themeSelector},:host(${themeSelector}),:root${themeSelector}`;
  }

  return {
    source: source,
    platforms: {
      css: {
        transformGroup: 'designSystem',
        buildPath: WEB_PATH,
        files: [
          {
            destination: 'default-variables.css',
            format: 'jds/css',
            options: {
              styleFormat: styleFormat,
              isTheme: isTheme,
              selector: selector,
              outputReferences: true,
              commentStyle: 'full',
            },
          },
          {
            destination: 'tailwind.js',
            format: 'jds/tailwind/esm',
          },
          {
            destination: 'tokens.json',
            format: 'jds/json',
          },
          {
            destination: 'flatTokens.json',
            format: 'jds/json/flat',
          },
        ],
      },
      [`css-theme-${theme}`]: {
        transformGroup: 'designSystem',
        buildPath: WEB_PATH,
        files: [
          {
            destination: `${theme}-variables.css`,
            format: 'jds/css',
            options: {
              styleFormat: styleFormat,
              valueProp,
              isTheme: isTheme,
              selector: selector,
              outputReferences: true,
              showFileHeader: false,
            },
          },
        ],
      },
      js: {
        transformGroup: 'js',
        buildPath: WEB_PATH,
        files: [
          {
            destination: 'tokens.js',
            format: 'javascript/module',
          },
        ],
      },
    },
  };
};

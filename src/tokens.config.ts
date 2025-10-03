export const defaultFormatValues: FileConfig = {
  prefix: '',
  commentStyle: 'long',
  indentation: '',
  separator: ' =',
  suffix: ';',
  lineSeparator: '\n',
  rgbColorSuffix: '-rgb',
};

export const replaceFormatValues = {
  '--color-': '--',
  '(error|warn|accent|success|info|primary|neutral)-(contrast)-(\\w*)': '$1-$3-$2',
  '(a)(\\d{1,3})': 'A$2'
}

export const WEB_PATH = 'dist/';
export const TOKENS_PATH = './src/tokens/';
export const allVariablesFileName = 'all-variables.css';

export const themeNames: ThemeNames = {
  dark: 'dark',
  highContrast: 'hc'
};

export const cssFileConfig: FileConfig = {
  prefix: '--',
  indentation: '  ',
  separator: ':'
}

export const sassFileConfig: FileConfig = {
  prefix: '$',
  commentStyle: 'short',
  indentation: '',
  separator: ':'
}

export const styleFileConfig: {[key: string]: FileConfig} = {
  css: cssFileConfig,
  sass: sassFileConfig
}

export interface FileConfig {
  prefix?: string;
  commentStyle?: string;
  indentation?: string;
  separator?: string;
  suffix?: string;
  lineSeparator?: string;
  rgbColorSuffix?: string,
}

export interface ThemeNames {
  light?: string;
  dark?: string;
  highContrast?: string;
}
import STYLE_DICTIONARY from 'style-dictionary-utils';
import { jdsCssFormat } from './jds-css-format';
import { jdsJsonFormat } from './jds-json-format';
import { jdsTailwindEsmFormat } from './jds-tailwind-esm-format';
import { jdsFlatJsonFormat } from './jds-flat-json-format';

export const jdsFormats: { [key: string]: STYLE_DICTIONARY.Formatter } = {
  'jds/css': jdsCssFormat,
  'jds/json': jdsJsonFormat,
  'jds/tailwind/esm': jdsTailwindEsmFormat,
  'jds/json/flat': jdsFlatJsonFormat,
};

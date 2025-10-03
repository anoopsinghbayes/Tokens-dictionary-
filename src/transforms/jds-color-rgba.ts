import STYLE_DICTIONARY from 'style-dictionary-utils';
import Color from 'tinycolor2';

export const jdsColorRgba: STYLE_DICTIONARY.Transform = {
  type: 'value',
  matcher: (token) => {
    return token.attributes.category === 'color';
  },
  transformer: (token) => {
    const color = Color(token.value);
    let rgbColor = `${color.toRgb().r},${color.toRgb().g},${color.toRgb().b}`;

    if (color.toRgb().a < 1) {
      rgbColor += ',' + color.toRgb().a;
    }

    return rgbColor;
  },
};

export const jdsTransformer: STYLE_DICTIONARY.Transform = {
  type: 'name',
  matcher: (token) => {
    return token.attributes.category === 'color';
  },
  transformer: (token) => {
    token.name = token.name
      .replace(/^color-/gi, '')
      .replace(/(a)(\d{1,3})/, 'A$2')
      .replace(
        /(error|warn|accent|success|info|primary|neutral)-(contrast)-(\w*)/g,
        '$1-$3-$2'
      );
    return token.name;
  },
};

import STYLE_DICTIONARY from 'style-dictionary-utils';
import Color from 'tinycolor2';
import {
  replaceFormatValues,
  defaultFormatValues,
  styleFileConfig,
} from '../tokens.config';

const { sortByReference, fileHeader } = STYLE_DICTIONARY.formatHelpers;

export const jdsCssFormat: STYLE_DICTIONARY.Formatter = ({ ...args }) => {
  return jdsThemeFormatWrapper({
    ...args,
  });
};

function jdsThemeFormatWrapper({ ...args }) {
  const dictionary = { ...args.dictionary };
  const styleFormat = args.options.styleFormat;

  if (args.options.isTheme) {
    const defaultToken = dictionary.allTokens.filter((token) => {
      // console.log(token.attribute.value)
      return !!token[args.options.valueProp];
    });

    dictionary.allTokens = defaultToken;
  }

  let jdsColors = jdsColorCss({ ...args, dictionary }, styleFormat);

  for (const key in replaceFormatValues) {
    if (Object.hasOwnProperty.call(replaceFormatValues, key)) {
      const replace = replaceFormatValues[key];
      const regex = new RegExp(`${key}`, 'g');
      jdsColors = allReplaceFormatValues(jdsColors, regex, replace);
    }
  }

  return jdsColors;
}

function jdsColorCss({ dictionary, ...args }, styleFormat) {
  const selector = args.options.selector ? args.options.selector : `:root`;
  const { outputReferences } = args.options;
  const file = args.file;

  return `${fileHeader({ file })}${selector} {\n${jdsFormattedValues({
    styleFormat,
    dictionary,
    outputReferences,
  })}\n}\n`;
}

function jdsFormattedValues({
  styleFormat,
  dictionary,
  outputReferences = false,
  formatting = {},
  themeable = false,
}) {
  let { allTokens } = dictionary;
  const { lineSeparator } = Object.assign({}, defaultFormatValues, formatting);

  if (outputReferences) {
    allTokens = [...allTokens].sort(sortByReference(dictionary));
  }

  return allTokens
    .map((prop) => {
      return jdsPropertyFormatter(
        { outputReferences, dictionary, styleFormat, formatting, themeable },
        prop
      );
    })
    .filter(function (strVal) {
      return !!strVal;
    })
    .join(lineSeparator);
}

function jdsPropertyFormatter(
  {
    outputReferences = false,
    outputReferenceFallbacks = false,
    dictionary,
    styleFormat,
    formatting = {},
    themeable = false,
  },
  prop
) {
  const {
    prefix,
    commentStyle,
    indentation,
    separator,
    suffix,
    lineSeparator,
    rgbColorSuffix,
  } = Object.assign(
    {},
    defaultFormatValues,
    formatting,
    styleFileConfig[styleFormat]
  );

  let to_ret_prop = `${indentation}${prefix}${prop.name}${separator} `;
  let value = prop.value;

  if (
    outputReferences &&
    dictionary.usesReference(prop.original.value) &&
    typeof value === 'string'
  ) {
    const refs = dictionary.getReferences(prop.original.value);
    refs.forEach((ref) => {
      if (ref.value && ref.name) {
        value = jdsSetPropValue(
          value,
          ref,
          styleFormat,
          outputReferenceFallbacks,
          prefix
        );
      }
    });
  }

  to_ret_prop += prop.attributes.category === 'asset' ? `"${value}"` : value;

  const themeable_prop =
    typeof prop.themeable === 'boolean' ? prop.themeable : themeable;

  if (styleFormat === 'sass' && themeable_prop) {
    to_ret_prop += ' !default';
  }

  to_ret_prop += suffix;

  if (prop.meta?.role && commentStyle !== 'none') {
    to_ret_prop = jdsSetPropComments(commentStyle, to_ret_prop, prop.meta.role);
  }
  to_ret_prop = replaceForRgbReferences(to_ret_prop);
  if (prop.name.indexOf('color') >= 0 || prop.attributes.category === 'color') {
    to_ret_prop += jdsSetRgbPropValue(
      lineSeparator,
      indentation,
      prefix,
      prop,
      rgbColorSuffix,
      separator,
      value,
      suffix
    );
  }

  return to_ret_prop;
}

const replaceForRgbReferences = (val: string) => {
  //following regex looks for var(--token-name),.[0-9] usage
  //meaning antyhing that follows alpha/opacity specified
  //which needs to be replaced by its -rgb counterpart so that it can we used as intended
  const reg = /var\(([^\)]+)\)\s*,(\s*[\d\.]+)/gim;
  const found = val.match(reg) || [];
  found.forEach((item) => {
    val = val.replace(item, item.replace(reg, `var($1-rgb),$2`));
  });
  return val;
};
function jdsSetPropValue(
  value,
  ref,
  styleFormat,
  outputReferenceFallbacks,
  prefix
) {
  return value.replace(ref.value, function () {
    if (styleFormat === 'css') {
      if (outputReferenceFallbacks) {
        return `var(${prefix}${ref.name}, ${ref.value})`;
      } else {
        return `var(${prefix}${ref.name})`;
      }
    } else {
      return `${prefix}${ref.name}`;
    }
  });
}

function jdsSetPropComments(commentStyle, to_ret_prop, comment) {
  if (commentStyle === 'short') {
    return to_ret_prop.concat(` // ${comment}`);
  } else {
    return to_ret_prop.concat(` /* ${comment} */`);
  }
}

function jdsSetRgbPropValue(
  lineSeparator,
  indentation,
  prefix,
  prop,
  rgbColorSuffix,
  separator,
  value,
  suffix
) {
  function getrgbFromValue(value) {
    // regex to capture all variables with or without .[0-9]
    //for example var(--primary-500) and var(--primary-500),.3
    const VAR_REG_EX = /var\(([^\)]+)\)\s*,?\s*([0-9]*.?[0-9]+)?/;
    if (value.includes('var(')) {
      return value.replace(VAR_REG_EX, `var($1-rgb)`);
    } else {
      let arr = value.split(',');
      arr = arr.length > 3 ? arr.slice(0, -1) : arr;
      return arr.join(',');
    }
  }
  const rgb = getrgbFromValue(value);
  let rgbProperty = `${lineSeparator}${indentation}${prefix}${prop.name}${rgbColorSuffix}${separator} `;
  rgbProperty += prop.attributes.category === 'asset' ? `"${value}"` : value;
  rgbProperty += suffix;
  let newrgbProperty = `${lineSeparator}${indentation}${prefix}${prop.name}${rgbColorSuffix}${separator} `;
  newrgbProperty += prop.attributes.category === 'asset' ? `"${rgb}"` : rgb;
  newrgbProperty += suffix;
  return newrgbProperty;
}

function allReplaceFormatValues(jdsColors, regex, replace) {
  return jdsColors.replace(regex, replace);
}

import STYLE_DICTIONARY from 'style-dictionary-utils';

export const jdsTailwindEsmFormat: STYLE_DICTIONARY.Formatter = ({
  dictionary
}) => {
  const tailwind = {
    colors: {},
    spacing: {},
  };

  dictionary.allTokens.reduce((acc, token) => {
    if (
      token.attributes.category === 'color' &&
      token.filePath.includes('abstract')
    ) {
      const tailwindPropName = token.name.replace('color-', '');
      acc.colors[tailwindPropName] = `var(--${token.name})`;
    }

    if (token.attributes.category === 'size') {
      const tailwindPropName = token.name.replace('size-', '');
      acc.spacing[tailwindPropName] = `var(--${token.name})`;
    }

    return acc;
  }, tailwind);

  return `module.exports= ${JSON.stringify(tailwind, null, 2)}`;
}

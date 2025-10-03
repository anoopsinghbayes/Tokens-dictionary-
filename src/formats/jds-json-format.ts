import STYLE_DICTIONARY from 'style-dictionary-utils';
import { replaceFormatValues } from '../tokens.config';

export const jdsJsonFormat: STYLE_DICTIONARY.Formatter = ({ dictionary }) => {
  const dict = dictionary.allTokens.map(function (token) {
    //todo Remove this when we bring back color-prefix
    token.name = token.name.replace(/^color-/gi, '');
    //make the id to be dot seprated
    const id = token.path.join('.').replace(/-/gi, '.');
    token = { id, ...token };
    return token;
  });

  let jdsColors = JSON.stringify(dict, null, 2) + '\n';

  for (const key in replaceFormatValues) {
    if (Object.hasOwnProperty.call(replaceFormatValues, key)) {
      const replace = replaceFormatValues[key];
      const regex = new RegExp(`${key}`, 'g');
      jdsColors = jdsColors.replace(regex, replace);
    }
  } 

  return jdsColors;
}
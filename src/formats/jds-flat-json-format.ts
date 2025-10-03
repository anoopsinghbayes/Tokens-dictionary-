import STYLE_DICTIONARY from 'style-dictionary-utils';
export const jdsFlatJsonFormat: STYLE_DICTIONARY.Formatter = ({ dictionary, file }) => {
  return `{\n${dictionary.allTokens
    .map(function (token) {
      //make the id to be dot seprated
      const id = token.path.join('.').replace(/-/gi, '.');
      token = { id, ...token };
      return `  "${id}": ${JSON.stringify(token, null, 2)}`;
    }).join(',\n')}\n}`;
};

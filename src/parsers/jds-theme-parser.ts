import STYLE_DICTIONARY from 'style-dictionary-utils';
import traverse from 'traverse';
export const jdsThemeParser = (valueProp) => {
  STYLE_DICTIONARY.registerParser({
    pattern: /\.json$/,
    parse: ({ contents }) => {
      const themeProp = valueProp;
      try {
        const parseJson = JSON.parse(contents);
        if (valueProp) {
          traverse(parseJson).forEach(function (tokenEntry) {
            if (tokenEntry['value']) {
              tokenEntry['value'] = tokenEntry[themeProp] || tokenEntry['value'];
            }
          });
        }
        return parseJson;
      } catch (error) {
        console.log(error);
      }
      return contents;
    },
  });
};

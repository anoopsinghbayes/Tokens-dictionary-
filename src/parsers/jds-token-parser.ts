/* eslint-disable sonarjs/no-use-of-empty-return-value */
import traverse from 'traverse';

export const entryNames = ['value', 'lightValue', 'darkValue', 'hcValue'];
export const contrastGroups = ['primary', 'secondary', 'error', 'warn', 'accent', 'success', 'info'];

export function create_contrasts(contents) {
  try {
    const parseJson = JSON.parse(contents);

    if (parseJson['color']) {
      Object.entries(parseJson['color']).forEach(([groupName, colorGroup]) => {
        if (contrastGroups.indexOf(groupName) >= 0) {
          parseJson['color'][groupName] = { ...parseJson['color'][groupName], ...{ contrast: {} } };

          Object.entries(colorGroup).forEach(([colorName, colorValue]) => {
            parseJson['color'][groupName]['contrast'][colorName] = {};

            traverse(colorValue).forEach((token) => {
              entryNames.forEach((entryName) => {
                const tokenValue = token[entryName];
                const tokenIsString = typeof tokenValue;

                if (tokenIsString === 'string' && token[entryName]?.indexOf('{color.') >= 0) {
                  const colorValueSplit = token[entryName].split('.');
                  const colorValueReplace = `${colorValueSplit[0]}.${colorValueSplit[1]}`;
                  const newcolorValue = token[entryName].replace(colorValueReplace, colorValueReplace + '.contrast');

                  parseJson['color'][groupName]['contrast'][colorName][entryName] = newcolorValue;
                }
              });
            });
          });
        }
      });
    }

    return parseJson;
  } catch (error) {
    console.log(error);
  }

  return contents;
}

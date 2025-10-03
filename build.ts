import STYLE_DICTIONARY from 'style-dictionary-utils';
import { readFileSync, writeFileSync } from 'fs'
import { removeSync } from 'fs-extra';
import { glob } from 'glob';
import { WEB_PATH, allVariablesFileName, themeNames } from './src/tokens.config';
import { designSystemTokenConfig } from './src/tokens.build';
import { jdsThemeParser } from './src/parsers/jds-theme-parser';
import { jdsTransformGroups } from './src/transform-groups';
import { jdsFormats } from './src/formats';
import { jdsTransforms } from './src/transforms';

jdsThemeParser(undefined);

Object.entries(jdsFormats).forEach(([name, formatter]) => {
  console.log(`✨Resgistering custom format: ${name}✨`);

  STYLE_DICTIONARY.registerFormat({
    name,
    formatter
  });
});

Object.entries(jdsTransforms).forEach(([name, transform]) => {
  console.log(`✨Resgistering custom transform: ${name}✨`);

  STYLE_DICTIONARY.registerTransform({
    ...transform,
    name,
  });
});

Object.entries(jdsTransformGroups).forEach(([name, transformGroup]) => {
  console.log(`✨Resgistering transform group: ${name}✨`);

  STYLE_DICTIONARY.registerTransformGroup({
    name,
    transforms: transformGroup,
  });
});

console.log(`✨Cleaning✨ ${WEB_PATH}...`);

removeSync(WEB_PATH);

console.log('✨Building Default Variables, Tailwind.js and Tokens.js✨');

STYLE_DICTIONARY.extend(designSystemTokenConfig()).buildPlatform('css');

STYLE_DICTIONARY.extend(designSystemTokenConfig()).buildPlatform('js');

console.log('\n✨Building Theme Variables✨');

for (const [key, value] of Object.entries(themeNames)) {
  const theme = value;
  const valueProp = `${theme}Value`;
  jdsThemeParser(valueProp);
  
  console.log(`\n☀️ Building ${key} theme...`);

  STYLE_DICTIONARY.extend(designSystemTokenConfig(true, theme, valueProp)).buildPlatform(`css-theme-${theme}`);
}

console.log('\n✨Joining All Variables✨');

combineAllVariables(WEB_PATH);

function combineAllVariables(pathTotheFolder) {
  if (pathTotheFolder) {
    console.log(__dirname);
    glob(`${pathTotheFolder}**/*.css`).then((files) => {
      let content = '';

      if (files?.length) {
        files.map((file) => {
          const fileContent = readFileSync(file);
          content = `${content}\n ${fileContent}`;
        });
        writeFileSync(pathTotheFolder + allVariablesFileName, content);
      }
    });
  }
}

console.log('\n✨Done!✨');
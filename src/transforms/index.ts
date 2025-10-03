import STYLE_DICTIONARY from 'style-dictionary-utils';
import { jdsAttributeTw } from './jds-attribute-tw';
import { jdsColorRgba, jdsTransformer } from './jds-color-rgba';

const transformer = STYLE_DICTIONARY.transform['attribute/cti'].transformer;

const propertiesToCTI = {
  width: { category: 'size', type: 'dimension' },
  'min-width': { category: 'size', type: 'dimension' },
  'max-width': { category: 'size', type: 'dimension' },
  height: { category: 'size', type: 'dimension' },
  'min-height': { category: 'size', type: 'dimension' },
  'max-height': { category: 'size', type: 'dimension' },
  'border-width': { category: 'size', type: 'border', item: 'width' },
  'border-radius': { category: 'size', type: 'border', item: 'width' },
  'border-color': { category: 'color', type: 'border' },
  'background-color': { category: 'color', type: 'background' },
  background: { category: 'color', type: 'background' },
  color: { category: 'color', type: 'font' },
  'text-color': { category: 'color', type: 'font' },
  padding: { category: 'size', type: 'padding' },
  'padding-vertical': { category: 'size', type: 'padding' },
  'padding-horizontal': { category: 'size', type: 'padding' },
  icon: { category: 'content', type: 'icon' },
  'icon-color': { category: 'color', type: 'icon' },
  'font-size': { category: 'size', type: 'font' },
  'line-height': { category: 'size', type: 'line-height' },
  size: { category: 'size', type: 'icon' },
};

const ctiTransform: STYLE_DICTIONARY.Transform = {
  type: 'attribute',
  transformer: (prop) => {
    // Only do this custom functionality in the 'component' top-level namespace.
    if (prop.path[0] === 'component' || prop.path[0] === 'common') {
      // When defining component tokens, the key of the token is the relevant CSS property
      // The key of the token is the last element in the path array
      return propertiesToCTI[prop.path[prop.path.length - 1]];
    } else {
      // Fallback to the original 'attribute/cti' transformer
      return transformer(prop, {});
    }
  },
};

export const jdsTransforms: { [key: string]: STYLE_DICTIONARY.Transform } = {
  'attribute/cti': ctiTransform,
  'jds/color/rgba': jdsColorRgba,
  'jds/attribute/tw': jdsAttributeTw,
  jdsTransformer,
};

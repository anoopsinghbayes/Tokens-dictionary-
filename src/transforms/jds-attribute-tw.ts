import STYLE_DICTIONARY from 'style-dictionary-utils';

export const propsTotw = {
  color:['colors'],
  size:['spacing']
}

export const jdsAttributeTw: STYLE_DICTIONARY.Transform = {
  type: 'attribute',
  matcher: (token) => {
    return token.path.includes('color');
    /*
      return token.path.some(r=> Object.keys(propsTotw).includes(r));
    */
  },
  transformer: (token) => {
    const {attributes}=token;  
    const {attributes:{tw}}=token;  
    /* 
      Note the use of prop.original.value,
      before any transforms are performed, the build system
      clones the original token to the 'original' attribute.
    */
    token.attributes={attributes:{...attributes,tw:{...tw,colors:true}}}
    return token;
  }
};
